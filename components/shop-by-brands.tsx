"use client"

import Link from "next/link"
import { SaleProductCard } from "@/components/sale-product-card"
import { FEATURED_BRANDS } from "@/lib/brands"
import { productHref } from "@/lib/product-url"
import type { HomeBrand, HomeProduct } from "@/lib/server/homepage"

function shelves(brands: HomeBrand[]) {
  return FEATURED_BRANDS.map((brand) => {
    const match =
      brands.find((item) => item.slug.toLowerCase() === brand.slug.toLowerCase()) ||
      brands.find((item) => item.name.toLowerCase() === brand.name.toLowerCase())
    return {
      name: brand.name,
      slug: match?.slug || brand.slug,
      logoUrl: brand.logoUrl,
      product_count: match?.product_count ?? 0,
      products: match?.products ?? [],
    }
  })
}

export function ShopByBrands({ brands = [] }: { brands?: HomeBrand[] }) {
  const houses = shelves(brands)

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
            {houses.map((brand) => (
              <li key={brand.slug}>
                <Link
                  href={`/brands/${encodeURIComponent(brand.slug)}`}
                  className="group flex h-full min-h-[156px] flex-col items-center justify-center gap-5 px-6 py-8 transition-colors duration-300 hover:bg-[#faf8f6] dark:hover:bg-white/[0.04]"
                >
                  <span className="flex h-14 w-full max-w-[9.5rem] items-center justify-center rounded-xl bg-[#f7f5f2] px-4 py-3 transition-colors duration-300 group-hover:bg-white dark:bg-white/[0.94] dark:group-hover:bg-white">
                    <img
                      src={brand.logoUrl}
                      alt={`${brand.name} logo`}
                      width="160"
                      height="48"
                      loading="lazy"
                      decoding="async"
                      className="h-8 w-auto max-w-full object-contain opacity-90 transition duration-500 ease-out group-hover:opacity-100"
                    />
                  </span>
                  <span className="text-center">
                    <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-stone-400 transition-colors duration-300 group-hover:text-stone-950 dark:text-stone-500 dark:group-hover:text-stone-100">
                      {brand.name}
                    </span>
                    <span className="mt-1 block text-[11px] text-stone-400 dark:text-stone-500">
                      {brand.product_count} product{brand.product_count === 1 ? "" : "s"}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 space-y-8">
          {houses.map((brand) => (
            <BrandProducts key={brand.slug} name={brand.name} slug={brand.slug} products={brand.products} />
          ))}
        </div>
      </div>
    </section>
  )
}

function BrandProducts({ name, slug, products }: { name: string; slug: string; products: HomeProduct[] }) {
  if (!products.length) return null
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-lg font-medium text-stone-950 dark:text-white">{name}</h3>
        <Link href={`/brands/${encodeURIComponent(slug)}`} className="text-sm text-stone-500 hover:underline">
          See all
        </Link>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
        {products.map((product) => (
          <SaleProductCard key={product.id} product={product} href={productHref(product)} itemsLeft={null} />
        ))}
      </div>
    </div>
  )
}
