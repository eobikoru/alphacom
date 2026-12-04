"use client"

import Link from "next/link"
import { TrendingUp } from "lucide-react"
import { SaleProductCard } from "@/components/sale-product-card"
import { productHref } from "@/lib/product-url"
import type { HomeProduct } from "@/lib/server/homepage"

export function TopSales({ products }: { products: HomeProduct[] }) {
  if (!products.length) return null

  return (
    <section className="container mx-auto px-4 py-4">
      <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-orange-400/20 via-transparent to-purple-500/20">
        <div className="bg-gradient-to-br from-orange-500 via-red-500 to-rose-600 px-4 py-3">
          <div className="flex items-center justify-between text-white font-semibold">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Top Sales
            </div>
            <Link href="/top-sales" className="text-sm text-white/90 hover:underline flex items-center gap-0.5">
              See All <span>&gt;</span>
            </Link>
          </div>
        </div>
        <div className="bg-white dark:bg-card/95 px-4 py-4">
          <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            {products.map((product) => (
              <SaleProductCard key={product.id} product={product} href={productHref(product)} itemsLeft={null} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
