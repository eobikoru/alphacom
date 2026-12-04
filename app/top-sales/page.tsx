import type { Metadata } from "next"
import Link from "next/link"
import { TrendingUp, ArrowLeft } from "lucide-react"
import { SaleProductCard } from "@/components/sale-product-card"
import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { productHref } from "@/lib/product-url"
import { fetchHomeTopSales } from "@/lib/server/homepage"
import { breadcrumbJsonLd, collectionJsonLd } from "@/lib/seo"
import { SITE_URL } from "@/lib/site"

const PAGE_URL = `${SITE_URL}/top-sales`
const PAGE_TITLE = "Top sales in Lagos | AlphaCom Online"
const PAGE_DESCRIPTION =
  "The products customers buy most at AlphaCom Online, Computer Village, Ikeja. Photos, prices, and stock are on the page."

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: "AlphaCom Online",
    type: "website",
  },
  robots: { index: true, follow: true },
}

export default async function TopSalesPage() {
  const products = await fetchHomeTopSales()
  const jsonLd = [
    collectionJsonLd("Top sales", PAGE_URL, products),
    breadcrumbJsonLd([
      { name: "Home", url: SITE_URL },
      { name: "Top Sales", url: PAGE_URL },
    ]),
  ]

  return (
    <AppLayout>
      {jsonLd.map((entry) => (
        <script key={entry["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(entry) }} />
      ))}
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mb-4 -ml-2 gap-1.5 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </Link>
          <div className="mb-6 flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-rose-600 text-white">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Top Sales</h1>
              <p className="text-sm text-muted-foreground">
                {products.length ? `${products.length} top selling products` : "All top selling products"}
              </p>
            </div>
          </div>

          {!products.length ? (
            <p className="py-12 text-center text-muted-foreground">No top sale products at the moment.</p>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {products.map((product) => (
                <SaleProductCard key={product.id} product={product} href={productHref(product)} itemsLeft={null} />
              ))}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  )
}
