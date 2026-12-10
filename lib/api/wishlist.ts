import apiClient from "../api-client"

export type WishlistProduct = {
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
  stock_status: string
  category: string | null
  short_description: string | null
}

type Raw = Record<string, unknown>

function text(value: unknown) {
  return typeof value === "string" ? value : value == null ? "" : String(value)
}

function number(value: unknown) {
  const parsed = typeof value === "number" ? value : Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

function asList(body: unknown): Raw[] {
  if (Array.isArray(body)) return body as Raw[]
  if (!body || typeof body !== "object") return []
  const record = body as Raw
  for (const key of ["data", "items", "products", "wishlist", "results"]) {
    const value = record[key]
    if (Array.isArray(value)) return value as Raw[]
    if (value && typeof value === "object" && !Array.isArray(value)) {
      const nested = value as Raw
      for (const inner of ["items", "products", "data", "results"]) {
        if (Array.isArray(nested[inner])) return nested[inner] as Raw[]
      }
    }
  }
  return []
}

function asProduct(raw: Raw): WishlistProduct | null {
  const source =
    raw.product && typeof raw.product === "object" && !Array.isArray(raw.product) ? (raw.product as Raw) : raw
  const id = text(source.id || source.product_id || raw.product_id)
  const name = text(source.name)
  if (!id || !name) return null

  const images = Array.isArray(source.images)
    ? source.images.map((image) => text(image)).filter(Boolean)
    : []
  const mainImage = text(source.main_image || source.image_url || source.image) || images[0] || null
  const category =
    typeof source.category === "string"
      ? source.category
      : source.category && typeof source.category === "object"
        ? text((source.category as Raw).name)
        : text(raw.category) || null

  return {
    id,
    name,
    slug: text(source.slug),
    brand: text(source.brand) || null,
    price: number(source.price),
    original_price:
      source.original_price == null && source.originalPrice == null
        ? null
        : number(source.original_price ?? source.originalPrice),
    discount_percentage:
      source.discount_percentage == null && source.discount == null
        ? null
        : number(source.discount_percentage ?? source.discount),
    currency: text(source.currency) || "NGN",
    main_image: mainImage,
    images: images.length ? images : mainImage ? [mainImage] : [],
    in_stock: Boolean(source.in_stock ?? source.inStock ?? true),
    stock_status: text(source.stock_status || source.stockStatus) || (source.in_stock === false ? "out_of_stock" : "in_stock"),
    category,
    short_description: text(source.short_description || source.shortDescription) || null,
  }
}

function asWishlisted(body: unknown): boolean {
  if (typeof body === "boolean") return body
  if (!body || typeof body !== "object") return false
  const record = body as Raw
  const data = record.data && typeof record.data === "object" && !Array.isArray(record.data) ? (record.data as Raw) : record
  for (const key of ["in_wishlist", "is_wishlisted", "wishlisted", "exists", "status", "is_in_wishlist"]) {
    const value = data[key]
    if (typeof value === "boolean") return value
    if (value === 1 || value === "1" || value === "true") return true
    if (value === 0 || value === "0" || value === "false") return false
  }
  return Boolean(data.in_wishlist ?? data.is_wishlisted ?? data.wishlisted)
}

export async function listWishlist(): Promise<WishlistProduct[]> {
  const response = await apiClient.get("/api/v1/wishlist")
  return asList(response.data)
    .map((item) => asProduct(item))
    .filter((item): item is WishlistProduct => Boolean(item))
}

export async function addToWishlist(productId: string): Promise<void> {
  await apiClient.post("/api/v1/wishlist", { product_id: productId })
}

export async function removeFromWishlist(productId: string): Promise<void> {
  await apiClient.delete(`/api/v1/wishlist/${productId}`)
}

export async function getWishlistStatus(productId: string): Promise<boolean> {
  const response = await apiClient.get(`/api/v1/wishlist/${productId}/status`)
  return asWishlisted(response.data)
}
