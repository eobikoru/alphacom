import type { Metadata } from "next"
import { findFeaturedBrand } from "@/lib/brands"
import { SITE_URL } from "@/lib/site"

function getBrandMeta(brandSlug: string) {
  const known = findFeaturedBrand(brandSlug)
  const decoded = decodeURIComponent(brandSlug)
  const name = known?.name ?? decoded
  const slug = known?.slug ?? decoded.toLowerCase()
  const description =
    known?.description ??
    `Shop ${name} products at AlphaCom Online – premium technology store in Computer Village Lagos. Genuine products, warranty & fast delivery.`
  return { name, slug, description, logoUrl: known?.logoUrl }
}

type Props = { params: { brand: string }; children: React.ReactNode }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { brand } = params
  const { name, slug, description, logoUrl } = getBrandMeta(brand)
  const title = `Buy ${name} in Lagos | AlphaCom Online`
  const url = `${SITE_URL}/brands/${encodeURIComponent(slug)}`

  return {
    title: { absolute: title },
    description,
    keywords: [
      `${name} Nigeria`,
      `${name} Lagos`,
      `buy ${name} Lagos`,
      `${name} Computer Village`,
      `AlphaCom ${name}`,
      "authorized " + name,
    ],
    openGraph: {
      title,
      description,
      url,
      siteName: "AlphaCom Online",
      type: "website",
      images: [
        {
          url: logoUrl?.startsWith("http") ? logoUrl : `${SITE_URL}${logoUrl || "/og-image.jpg"}`,
          width: 1200,
          height: 630,
          alt: `${name} at AlphaCom Online`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    alternates: { canonical: url },
    robots: { index: true, follow: true },
  }
}

export default async function BrandLayout({ params, children }: Props) {
  const { brand } = params
  const { name, slug, description } = getBrandMeta(brand)
  const collectionUrl = `${SITE_URL}/brands/${encodeURIComponent(slug)}`
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${name} Products | AlphaCom Online`,
    description,
    url: collectionUrl,
    isPartOf: { "@id": `${SITE_URL}/#organization` },
    about: { "@type": "Brand", name },
  }
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Brands", item: `${SITE_URL}/categories` },
      { "@type": "ListItem", position: 3, name: name, item: collectionUrl },
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      {children}
    </>
  )
}
