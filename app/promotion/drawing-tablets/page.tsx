import type { Metadata } from "next"
import { TabletPromotionLanding } from "@/components/tablet-promotion-landing"
import { SITE_URL } from "@/lib/site"

const title = "12-inch LCD Mini Drawing Tablets from ₦3,000 | December Offer"
const description =
  "This December, get 12-inch LCD mini drawing tablets from Alphacom Online for ₦3,500 each, or ₦3,000 each when you buy 12 or more. Perfect for parties, schools, Christmas, and gifts."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/promotion/drawing-tablets` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/promotion/drawing-tablets`,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/promotion/tablets/product-colors.jpg`,
        width: 1200,
        height: 1200,
        alt: "Pink and blue 12-inch LCD mini drawing tablets",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${SITE_URL}/promotion/tablets/product-colors.jpg`],
  },
}

export default function DrawingTabletsPromotionPage() {
  return (
    <main>
      <TabletPromotionLanding thankYouPath="/promotion/drawing-tablets/thank-you" />
    </main>
  )
}
