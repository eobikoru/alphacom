const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://api.alphacomonline.com"

export interface HomePromotion {
  id?: string
  title?: string
  html?: string | null
  video_url?: string | null
  video_embed_url?: string | null
  video_type?: string | null
}

export interface HomeProduct {
  id: string
  name: string
  slug: string
  brand: string | null
  price: number
  original_price: number | null
  discount_percentage: number | null
  currency: string
  main_image: string | null
  images: string[]
  in_stock: boolean
  stock_status: string | null
  promotion: HomePromotion | null
}

export interface HomeBrand {
  name: string
  slug: string
  product_count: number
  products: HomeProduct[]
}

export interface HomeCategory {
  id: string
  name: string
  slug: string
  description: string | null
  image_url: string | null
  total_product_count: number
  products: HomeProduct[]
}

async function getJson<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(`${API_BASE}${path}`, {
      next: { revalidate: 1800 },
      headers: { Accept: "application/json" },
    })
    if (!response.ok) return null
    return (await response.json()) as T
  } catch {
    return null
  }
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : null
}

function numberOrNull(value: unknown) {
  if (value == null || value === "") return null
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : null
}

function stringOrNull(value: unknown) {
  return typeof value === "string" && value ? value : null
}

function stringList(value: unknown) {
  if (!Array.isArray(value)) return []
  return value.filter((item): item is string => typeof item === "string" && Boolean(item))
}

function promotionFrom(value: unknown): HomePromotion | null {
  const record = asRecord(value)
  if (!record) return null
  return {
    id: stringOrNull(record.id) ?? undefined,
    title: stringOrNull(record.title) ?? undefined,
    html: stringOrNull(record.html),
    video_url: stringOrNull(record.video_url),
    video_embed_url: stringOrNull(record.video_embed_url),
    video_type: stringOrNull(record.video_type),
  }
}

export function homeProductFrom(value: unknown): HomeProduct | null {
  const record = asRecord(value)
  if (!record) return null
  const source = asRecord(record.product) ?? record
  const id = source.id
  if (typeof id !== "string" || !id) return null
  const price = numberOrNull(source.price) ?? 0
  const images = stringList(source.images)
  const mainImage = stringOrNull(source.main_image) ?? images[0] ?? null
  return {
    id,
    name: typeof source.name === "string" ? source.name : "Product",
    slug: typeof source.slug === "string" ? source.slug : "",
    brand: stringOrNull(source.brand),
    price,
    original_price: numberOrNull(source.original_price),
    discount_percentage: numberOrNull(source.discount_percentage),
    currency: stringOrNull(source.currency) ?? "NGN",
    main_image: mainImage,
    images,
    in_stock: source.in_stock !== false,
    stock_status: stringOrNull(source.stock_status),
    promotion: promotionFrom(source.promotion),
  }
}

function productList(payload: unknown): HomeProduct[] {
  const root = asRecord(payload)
  const rows = Array.isArray(payload) ? payload : Array.isArray(root?.data) ? root.data : []
  return rows.map(homeProductFrom).filter((product): product is HomeProduct => product !== null)
}

export async function fetchHomeFlashSales(): Promise<HomeProduct[]> {
  return productList(await getJson("/api/v1/homepage/flash-sales"))
}

export async function fetchHomeTopSales(): Promise<HomeProduct[]> {
  return productList(await getJson("/api/v1/homepage/top-sales"))
}

export async function fetchHomeBrands(): Promise<HomeBrand[]> {
  const json = await getJson<{ data?: unknown[] }>("/api/v1/homepage/brands")
  const rows = Array.isArray(json?.data) ? json.data : []
  return rows.flatMap((row) => {
    const record = asRecord(row)
    if (!record || typeof record.name !== "string" || typeof record.slug !== "string") return []
    const products = Array.isArray(record.products)
      ? record.products.map(homeProductFrom).filter((product): product is HomeProduct => product !== null)
      : []
    return [
      {
        name: record.name,
        slug: record.slug,
        product_count: numberOrNull(record.product_count) ?? products.length,
        products,
      },
    ]
  })
}

export async function fetchHomeCategories(): Promise<HomeCategory[]> {
  const json = await getJson<{ data?: unknown[] }>("/api/v1/homepage/categories")
  const rows = Array.isArray(json?.data) ? json.data : []
  return rows.flatMap((row) => {
    const record = asRecord(row)
    if (!record || typeof record.id !== "string" || typeof record.name !== "string" || typeof record.slug !== "string") {
      return []
    }
    const products = Array.isArray(record.products)
      ? record.products.map(homeProductFrom).filter((product): product is HomeProduct => product !== null)
      : []
    return [
      {
        id: record.id,
        name: record.name,
        slug: record.slug,
        description: stringOrNull(record.description),
        image_url: stringOrNull(record.image_url),
        total_product_count: numberOrNull(record.total_product_count) ?? products.length,
        products,
      },
    ]
  })
}
