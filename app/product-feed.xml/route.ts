import { getProductsWithCategories, type Product } from "@/lib/api/products"
import { micropackGtin } from "@/lib/micropack-barcodes"
import { SITE_URL } from "@/lib/site"
import { productHref } from "@/lib/product-url"

const MAX_PRODUCTS = 5000
const PAGE_SIZE = 100
const PAGE_BATCH_SIZE = 5

export const revalidate = 3600

const xmlEscape = (value: string): string =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")

const stripHtml = (value: string): string => value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()

const toAbsoluteImage = (image: string | null): string => {
  if (!image) return `${SITE_URL}/placeholder.svg`
  if (image.startsWith("http://") || image.startsWith("https://")) return image
  return image.startsWith("/") ? `${SITE_URL}${image}` : `${SITE_URL}/${image}`
}

async function getAllProducts(): Promise<Product[]> {
  const firstPage = await getProductsWithCategories({ page: 1, per_page: PAGE_SIZE })
  const maxPages = Math.ceil(MAX_PRODUCTS / PAGE_SIZE)
  const totalPages = Math.min(Math.max(firstPage.pagination.total_pages, 1), maxPages)
  const allProducts = firstPage.data.slice(0, MAX_PRODUCTS)

  for (let startPage = 2; startPage <= totalPages; startPage += PAGE_BATCH_SIZE) {
    const pageNumbers = Array.from(
      { length: Math.min(PAGE_BATCH_SIZE, totalPages - startPage + 1) },
      (_, index) => startPage + index,
    )
    const pages = await Promise.all(
      pageNumbers.map((page) => getProductsWithCategories({ page, per_page: PAGE_SIZE })),
    )
    for (const page of pages) {
      allProducts.push(...page.data.slice(0, MAX_PRODUCTS - allProducts.length))
    }
  }

  return allProducts
}

function feedDescription(product: Product): string {
  const text = stripHtml(product.short_description || product.description || "")
  const place = `Buy ${product.name} at AlphaCom Online, Computer Village, Ikeja, Lagos.`
  if (!text || text.toLowerCase() === product.name.toLowerCase() || text.length < 40) return place
  return text
}

function productToItemXml(product: Product): string {
  const description = feedDescription(product)
  const productLink = `${SITE_URL}${productHref(product)}`
  const imageLink = toAbsoluteImage(product.main_image)
  const availability = product.in_stock ? "in stock" : "out of stock"
  const gtin = micropackGtin(product)
  const currency = product.currency || "NGN"
  const listPrice = product.original_price > product.price ? product.original_price : product.price
  const price = `${listPrice.toFixed(2)} ${currency}`
  const salePrice =
    product.original_price > product.price
      ? `\n      <g:sale_price>${xmlEscape(`${product.price.toFixed(2)} ${currency}`)}</g:sale_price>`
      : ""

  return `    <item>
      <g:id>${xmlEscape(product.id)}</g:id>
      <title>${xmlEscape(product.name)}</title>
      <description>${xmlEscape(description)}</description>
      <link>${xmlEscape(productLink)}</link>
      <g:image_link>${xmlEscape(imageLink)}</g:image_link>
      <g:availability>${availability}</g:availability>
      <g:condition>new</g:condition>
      <g:price>${xmlEscape(price)}</g:price>${salePrice}
      <g:brand>${xmlEscape(product.brand || "AlphaCom")}</g:brand>
      <g:product_type>${xmlEscape(product.category?.name || "General")}</g:product_type>
      <g:identifier_exists>${product.sku || gtin ? "yes" : "no"}</g:identifier_exists>
      ${product.sku ? `<g:mpn>${xmlEscape(product.sku)}</g:mpn>` : ""}
      ${gtin ? `<g:gtin>${xmlEscape(gtin)}</g:gtin>` : ""}
    </item>`
}

export async function GET(): Promise<Response> {
  try {
    const products = await getAllProducts()

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>AlphaCom Product Feed</title>
    <link>${SITE_URL}</link>
    <description>Google Merchant Center feed for AlphaCom products</description>
${products.map(productToItemXml).join("\n")}
  </channel>
</rss>`

    return new Response(xml, {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
      },
    })
  } catch {
    const fallbackXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>AlphaCom Product Feed</title>
    <link>${SITE_URL}</link>
    <description>Google Merchant Center feed for AlphaCom products</description>
  </channel>
</rss>`

    return new Response(fallbackXml, {
      status: 200,
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=300, s-maxage=300",
      },
    })
  }
}
