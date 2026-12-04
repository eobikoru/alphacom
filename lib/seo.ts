import type { CategoryProduct } from "@/lib/api/categories"
import { productHref } from "@/lib/product-url"
import { SITE_URL } from "@/lib/site"

type SeoProduct = {
  id?: string
  name: string
  slug?: string | null
  price?: number | null
  currency?: string | null
  main_image?: string | null
}

export function buyInLagosTitle(name: string) {
  return `Buy ${name} in Lagos`
}

export function buyInLagosDescription(name: string, count?: number) {
  const stock = count && count > 0 ? `${count} products in stock. ` : ""
  return `Buy ${name} at AlphaCom Online, Computer Village, Ikeja, Lagos. ${stock}Genuine products, warranty, and delivery across Nigeria.`
}

export function collectionJsonLd(name: string, url: string, products: Array<CategoryProduct | SeoProduct>) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: buyInLagosTitle(name),
    url,
    isPartOf: { "@type": "WebSite", name: "AlphaCom Online", url: SITE_URL },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: products.length,
      itemListElement: products.slice(0, 24).map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_URL}${productHref(product as { id: string; slug?: string | null })}`,
        name: product.name,
      })),
    },
  }
}

export function itemListJsonLd(name: string, url: string, products: SeoProduct[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    url,
    numberOfItems: products.length,
    itemListElement: products.slice(0, 24).map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: product.id || product.slug ? `${SITE_URL}${productHref({ id: product.id || product.slug || "", slug: product.slug })}` : undefined,
      name: product.name,
      ...(product.main_image ? { image: product.main_image } : {}),
      ...(product.price != null
        ? {
            item: {
              "@type": "Product",
              name: product.name,
              image: product.main_image || undefined,
              offers: {
                "@type": "Offer",
                priceCurrency: product.currency || "NGN",
                price: product.price,
                availability: "https://schema.org/InStock",
                url: product.id || product.slug ? `${SITE_URL}${productHref({ id: product.id || product.slug || "", slug: product.slug })}` : url,
              },
            },
          }
        : {}),
    })),
  }
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function homepageSectionsJsonLd(input: {
  flash: SeoProduct[]
  top: SeoProduct[]
  brands: { name: string; slug: string }[]
  categories: { name: string; slug: string }[]
}) {
  return [
    itemListJsonLd("Flash sales at AlphaCom Online", `${SITE_URL}/flash-sales`, input.flash),
    itemListJsonLd("Top sales at AlphaCom Online", `${SITE_URL}/top-sales`, input.top),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Shop by brand at AlphaCom Online",
      url: SITE_URL,
      numberOfItems: input.brands.length,
      itemListElement: input.brands.map((brand, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: brand.name,
        url: `${SITE_URL}/brands/${encodeURIComponent(brand.slug)}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Shop by category at AlphaCom Online",
      url: `${SITE_URL}/categories`,
      numberOfItems: input.categories.length,
      itemListElement: input.categories.map((category, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: category.name,
        url: `${SITE_URL}/categories/${encodeURIComponent(category.slug)}`,
      })),
    },
  ]
}
