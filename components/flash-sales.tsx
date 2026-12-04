"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Zap } from "lucide-react"
import { SaleProductCard } from "@/components/sale-product-card"
import { productHref } from "@/lib/product-url"
import type { HomeProduct } from "@/lib/server/homepage"

const TWENTY_FOUR_HR_MS = 24 * 60 * 60 * 1000

function formatTimeLeft(ms: number): string {
  if (ms <= 0) return "00h : 00m : 00s"
  const totalSeconds = Math.floor(ms / 1000)
  const h = Math.floor(totalSeconds / 3600)
  const m = Math.floor((totalSeconds % 3600) / 60)
  const s = totalSeconds % 60
  return `${String(h).padStart(2, "0")}h : ${String(m).padStart(2, "0")}m : ${String(s).padStart(2, "0")}s`
}

export function FlashSales({ products }: { products: HomeProduct[] }) {
  const [timeLeft, setTimeLeft] = useState<string>(() => formatTimeLeft(TWENTY_FOUR_HR_MS))
  const endTimeRef = useRef<number>(Date.now() + TWENTY_FOUR_HR_MS)

  useEffect(() => {
    const tick = () => {
      const now = Date.now()
      let end = endTimeRef.current
      if (now >= end) {
        end = now + TWENTY_FOUR_HR_MS
        endTimeRef.current = end
      }
      setTimeLeft(formatTimeLeft(end - now))
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  if (!products.length) return null

  return (
    <section className="container mx-auto px-4 py-4">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-400/20 via-transparent to-purple-500/20">
        <div className="bg-gradient-to-br from-orange-500 via-red-500 to-rose-600 px-4 py-3">
          <div className="container mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-white font-semibold">
              <Zap className="h-5 w-5" />
              Flash Sales
            </div>
            <p className="text-white text-sm tabular-nums">
              Time Left: <span className="font-semibold">{timeLeft}</span>
            </p>
            <Link href="/flash-sales" className="text-white font-medium text-sm hover:underline flex items-center gap-0.5">
              See All <span className="ml-0.5">&gt;</span>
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
