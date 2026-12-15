import type { Metadata } from "next"
import { AppLayout } from "@/components/app-layout"
import { HeroSection } from "@/components/home-chrome"
import { TraceInvite } from "@/components/trace-invite"
import { ProductCategories } from "@/components/product-categories"
import { FlashSales } from "@/components/flash-sales"
import { TopSales } from "@/components/top-sales"
import { ShopByBrands } from "@/components/shop-by-brands"
import { FeaturedProducts } from "@/components/featured-products"
import { LandingScrollAnimations } from "@/components/landing-scroll-animations"
import { FEATURED_BRANDS } from "@/lib/brands"
import { fetchFeaturedProducts } from "@/lib/server/catalogue"
import { fetchHomeBrands, fetchHomeCategories, fetchHomeFlashSales, fetchHomeTopSales } from "@/lib/server/homepage"
import { homepageSectionsJsonLd } from "@/lib/seo"
import { SITE_URL } from "@/lib/site"

const HOME_TITLE = "AlphaCom Online | Computer Village, Lagos"
const HOME_DESCRIPTION =
  "Shop earbuds, printer cables, Anker chargers, and laptop bags at No 3 Adepele Street, Computer Village, Ikeja. Warranty and delivery across Nigeria."

export const revalidate = 1800

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
    languages: { "en-NG": SITE_URL, "x-default": SITE_URL },
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
  },
}

export default async function HomePage() {
  const [flash, top, brands, categories, featured] = await Promise.all([
    fetchHomeFlashSales(),
    fetchHomeTopSales(),
    fetchHomeBrands(),
    fetchHomeCategories(),
    fetchFeaturedProducts(8),
  ])

  const jsonLd = homepageSectionsJsonLd({
    flash,
    top,
    brands: FEATURED_BRANDS.map((brand) => ({ name: brand.name, slug: brand.slug })),
    categories: categories.map((category) => ({ name: category.name, slug: category.slug })),
  })

  return (
    <AppLayout>
      {jsonLd.map((entry, index) => (
        <script
          key={`${entry["@type"]}-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entry) }}
        />
      ))}
      <LandingScrollAnimations>
        <HeroSection />
        <TraceInvite />
        <FlashSales products={flash} />
        <TopSales products={top} />
        <ShopByBrands brands={brands} />
        <ProductCategories categories={categories} />
        <FeaturedProducts products={featured} />
      </LandingScrollAnimations>
    </AppLayout>
  )
}
