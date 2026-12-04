import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { AlphacomLogo } from "@/components/alphacom-logo"
import { SITE_URL } from "@/lib/site"

const title = "Thank you. Your tablet reservation has been received."
const description =
  "Alphacom Online has your reservation for 12-inch LCD mini drawing tablets. Our sales team will contact you shortly to confirm your December order."

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE_URL}/promotion/drawing-tablets/thank-you` },
  openGraph: { title, description, url: `${SITE_URL}/promotion/drawing-tablets/thank-you` },
}

export default function DrawingTabletsThankYouPage() {
  return (
    <main className="min-h-screen bg-[#F0F4F8] text-stone-950">
      <header className="border-b border-stone-200/70 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center px-5 py-3.5 sm:px-8">
          <Link href="/" aria-label="Alphacom Online home" className="pt-2">
            <AlphacomLogo src="/alpw1.png" width={180} height={48} className="h-10 w-auto" priority />
          </Link>
        </div>
      </header>

      <section className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
        <div className="overflow-hidden rounded-[1.75rem] bg-white shadow-[0_24px_60px_rgba(28,25,22,0.08)]">
          <Image
            src="/promotion/tablets/product-colors.jpg"
            alt="12-inch LCD mini drawing tablets in pink and blue"
            width={1000}
            height={1000}
            priority
            className="aspect-square w-full object-cover"
          />
        </div>

        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.28em] text-[#8E1B2C]">Alphacom Online</p>
          <h1 className="mt-4 max-w-lg text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
            Thank you. Your tablet reservation has been received.
          </h1>
          <p className="mt-5 max-w-md text-lg font-medium leading-7 text-stone-600">
            Thank you for choosing Alphacom Online. You&apos;re one step closer to keeping the little ones creating this
            December.
          </p>

          <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-stone-200 bg-white">
            <div className="flex items-end justify-between gap-4 border-b border-stone-200 px-6 py-5">
              <div>
                <p className="text-sm text-stone-500">Your reservation</p>
                <p className="mt-1 text-base font-bold">December drawing tablets</p>
              </div>
              <p className="text-2xl font-bold tracking-tight text-[#8E1B2C]">From ₦3,000</p>
            </div>
            <ul>
              {[
                ["Product", "12-inch LCD mini drawing tablet"],
                ["Regular", "₦3,500 each"],
                ["Bulk", "₦3,000 each from 12 pieces"],
              ].map(([label, value]) => (
                <li
                  key={label}
                  className="flex items-baseline justify-between gap-6 border-b border-stone-100 px-6 py-4 last:border-b-0"
                >
                  <span className="text-sm text-stone-500">{label}</span>
                  <span className="text-right text-sm font-bold text-stone-950">{value}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <h2 className="text-lg font-bold">What happens next?</h2>
            <p className="mt-3 max-w-md text-[15px] leading-7 text-stone-600">
              Our sales representative will contact you shortly to confirm your reservation and delivery details.
            </p>
            <p className="mt-3 text-[15px] font-bold text-stone-950">Please keep your phone available so we can reach you.</p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="https://wa.me/2347026384967"
              className="inline-flex items-center justify-center rounded-full bg-[#8E1B2C] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#741625]"
            >
              Chat on WhatsApp · 0702 638 4967
            </a>
            <p className="text-sm text-stone-500">Need immediate assistance?</p>
          </div>
        </div>
      </section>
    </main>
  )
}
