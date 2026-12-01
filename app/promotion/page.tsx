import type { Metadata } from "next"
import { PromotionLanding } from "@/components/promotion-landing"
import { SITE_URL } from "@/lib/site"

const title = "Power Bank Promotion | 20,000mAh Remax Bundle for ₦27,000"
const description =
  "Alphacom Online power bank promotion: get a 20,000mAh Remax power bank with free delivery offers from ₦25,000. Separate from our December LCD drawing tablet promotion."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/promotion` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/promotion`,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/promotion/bundle.jpg`,
        width: 768,
        height: 1024,
        alt: "Alphacom bundle: 20,000mAh power bank and free orange electric hand fan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${SITE_URL}/promotion/bundle.jpg`],
  },
}

export default function PromotionPage() {
  return (
    <main>
      <PromotionLanding />
    </main>
  )
}
