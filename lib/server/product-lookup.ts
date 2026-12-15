import "server-only"
import { unstable_cache } from "next/cache"
import { cache } from "react"
import type { Product } from "@/lib/api/products"

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://api.alphacomonline.com"
const PAGE_SIZE = 100
const MAX_PAGES = 100
const PAGE_BATCH_SIZE = 5
const INDEX_CACHE_TTL_SECONDS = 10 * 60
const LOCAL_INDEX_TTL_MS = 60 * 1000

export interface ProductSummary {
  id: string
  slug: string
  name: string
  description: string
  
  image: string | null
  inStock: boolean
}

interface ApiProduct {
  id: string
  slug: string
  name: string
  short_description?: string | null
  description?: string | null
  main_image?: string | null
  in_stock?: boolean
}

interface ProductIndex {
  bySlug: Map<string, ProductSummary>
  builtAt: number
}

let index: ProductIndex | null = null
let building: Promise<ProductIndex> | null = null

const stripHtml = (value: string) => value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()

function toSummary(product: ApiProduct): ProductSummary {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    description: stripHtml(product.short_description || product.description || "").slice(0, 300),
    image: product.main_image ?? null,
    inStock: product.in_stock ?? true,
  }
}

async function fetchJson(path: string) {
  const response = await fetch(`${API_BASE}${path}`, {
    next: { revalidate: 600 },
    headers: { Accept: "application/json" },
  })
  if (!response.ok) throw new Error(`Product API ${path} responded ${response.status}`)
  return response.json()
}

async function buildProductSummaries(): Promise<ProductSummary[]> {
  const firstPage = await fetchJson(`/api/v1/products/with-categories?page=1&per_page=${PAGE_SIZE}`)
  const totalPages = Math.min(Math.max(Number(firstPage.pagination?.total_pages) || 1, 1), MAX_PAGES)
  const products = ((firstPage.data ?? []) as ApiProduct[]).filter((product) => product.slug).map(toSummary)

  for (let startPage = 2; startPage <= totalPages; startPage += PAGE_BATCH_SIZE) {
    const pageNumbers = Array.from(
      { length: Math.min(PAGE_BATCH_SIZE, totalPages - startPage + 1) },
      (_, index) => startPage + index,
    )
    const pages = await Promise.all(
      pageNumbers.map((page) => fetchJson(`/api/v1/products/with-categories?page=${page}&per_page=${PAGE_SIZE}`)),
    )
    for (const page of pages) {
      products.push(...((page.data ?? []) as ApiProduct[]).filter((product) => product.slug).map(toSummary))
    }
  }

  return products
}

const getCachedProductSummaries = unstable_cache(buildProductSummaries, ["product-slug-index-v1"], {
  revalidate: INDEX_CACHE_TTL_SECONDS,
})

async function getIndex(): Promise<ProductIndex> {
  if (index && Date.now() - index.builtAt < LOCAL_INDEX_TTL_MS) return index

  if (!building) {
    building = getCachedProductSummaries()
      .then((products) => {
        const refreshed = {
          bySlug: new Map(products.map((product) => [product.slug, product])),
          builtAt: Date.now(),
        }
        index = refreshed
        return refreshed
      })
      .finally(() => {
        building = null
      })
  }

  if (index) return index
  try {
    return await building
  } catch (error) {
    if (index) return index
    throw error
  }
}

export async function findProductBySlug(slug: string): Promise<ProductSummary | null> {
  const current = await getIndex()
  return current.bySlug.get(slug) ?? null
}

function asProduct(raw: Record<string, unknown>): Product {
  const category = raw.category
  const categoryObject =
    category && typeof category === "object"
      ? (category as Product["category"])
      : { id: "", name: typeof category === "string" ? category : "", slug: "" }

  return {
    id: String(raw.id ?? ""),
    name: String(raw.name ?? ""),
    slug: String(raw.slug ?? ""),
    sku: String(raw.sku ?? ""),
    brand: typeof raw.brand === "string" ? raw.brand : null,
    price: Number(raw.price ?? 0),
    original_price: Number(raw.original_price ?? raw.price ?? 0),
    discount_percentage: Number(raw.discount_percentage ?? 0),
    currency: typeof raw.currency === "string" ? raw.currency : "NGN",
    main_image: typeof raw.main_image === "string" ? raw.main_image : null,
    images: Array.isArray(raw.images) ? raw.images.filter((image): image is string => typeof image === "string") : [],
    category: categoryObject,
    subcategory_id: typeof raw.subcategory_id === "string" ? raw.subcategory_id : null,
    in_stock: Boolean(raw.in_stock),
    stock_quantity: Number(raw.stock_quantity ?? 0),
    stock_status: typeof raw.stock_status === "string" ? raw.stock_status : raw.in_stock ? "In Stock" : "Out of Stock",
    description: typeof raw.description === "string" ? raw.description : "",
    short_description: typeof raw.short_description === "string" ? raw.short_description : null,
    promotion: asPromotion(raw.promotion),
  }
}

function asPromotion(value: unknown): Product["promotion"] {
  if (!value || typeof value !== "object") return null
  const raw = value as Record<string, unknown>
  const title = typeof raw.title === "string" ? raw.title : ""
  const html = typeof raw.html === "string" ? raw.html : ""
  const videoEmbedUrl = typeof raw.video_embed_url === "string" ? raw.video_embed_url : ""
  const videoUrl = typeof raw.video_url === "string" ? raw.video_url : ""
  const videoType = typeof raw.video_type === "string" ? raw.video_type : ""
  if (!title && !html && !videoEmbedUrl) return null
  return {
    id: String(raw.id ?? ""),
    title,
    html,
    video_url: videoUrl || null,
    video_embed_url: videoEmbedUrl || null,
    video_type: videoType || null,
  }
}

/** Full product for the public page. Deduped for metadata and the page render. */
export const fetchProductDetail = cache(async (id: string): Promise<Product | null> => {
  try {
    const json = await fetchJson(`/api/v1/products/${encodeURIComponent(id)}`)
    const raw = json?.data
    if (!raw?.id || !raw?.name) return null
    return asProduct(raw as Record<string, unknown>)
  } catch {
    return null
  }
})

export async function findProductById(id: string): Promise<ProductSummary | null> {
  try {
    const json = await fetchJson(`/api/v1/products/${encodeURIComponent(id)}`)
    return json?.data?.slug ? toSummary(json.data as ApiProduct) : null
  } catch {
    return null
  }
}

export async function getAllProductSummaries(): Promise<ProductSummary[]> {
  const current = await getIndex()
  return [...current.bySlug.values()]
}
