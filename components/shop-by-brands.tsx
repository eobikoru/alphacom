"use client"

import Link from "next/link"

export const FEATURED_BRANDS = [
  {
    name: "Logitech",
    slug: "Logitech",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/1/17/Logitech_logo.svg",
  },
  {
    name: "Anker",
    slug: "Anker",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/9/9c/Anker_logo.svg",
  },
  {
    name: "Aicon",
    slug: "Aicon",
    logoUrl: "/iacon.jpeg",
  },
  {
    name: "Micropack",
    slug: "Micropack",
    logoUrl: "/mag.jpeg",
  },
  {
    name: "SanDisk",
    slug: "SanDisk",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/5/5f/SanDisk_2024_logo.svg",
  },
]

export function ShopByBrands() {
  return (
    <section className="border-y border-stone-200/80 bg-[#f6f4f1] dark:border-white/10 dark:bg-stone-950">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#8E1B2C] dark:text-rose-300">
              The houses we carry
            </p>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-stone-950 dark:text-white sm:text-4xl">
              Shop by brand
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-stone-500 dark:text-stone-400">
            Genuine products from the brands stocked at our Computer Village store.
          </p>
        </div>

        <div className="mt-10 overflow-hidden border border-stone-200/90 bg-white dark:border-white/10 dark:bg-[#171717]">
          <ul className="grid grid-cols-2 divide-x divide-y divide-stone-200/80 dark:divide-white/[0.08] sm:grid-cols-3 lg:grid-cols-5">
            {FEATURED_BRANDS.map((brand) => (
              <li key={brand.slug}>
                <Link
                  href={`/brands/${encodeURIComponent(brand.slug)}`}
                  className="group flex h-full min-h-[156px] flex-col items-center justify-center gap-5 px-6 py-8 transition-colors duration-300 hover:bg-[#faf8f6] dark:hover:bg-white/[0.04]"
                >
                  <span className="flex h-14 w-full max-w-[9.5rem] items-center justify-center rounded-xl bg-[#f7f5f2] px-4 py-3 transition-colors duration-300 group-hover:bg-white dark:bg-white/[0.94] dark:group-hover:bg-white">
                    <img
                      src={brand.logoUrl}
                      alt=""
                      width="160"
                      height="48"
                      loading="lazy"
                      decoding="async"
                      className="h-8 w-auto max-w-full object-contain opacity-90 transition duration-500 ease-out group-hover:opacity-100"
                    />
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-stone-400 transition-colors duration-300 group-hover:text-stone-950 dark:text-stone-500 dark:group-hover:text-stone-100">
                    {brand.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
