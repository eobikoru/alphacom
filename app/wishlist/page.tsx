"use client"

import Link from "next/link"
import { Heart, ShoppingBag } from "lucide-react"
import { AppLayout } from "@/components/app-layout"
import { useAuthModal } from "@/components/auth-modal"
import { useAuth } from "@/hooks/use-auth"
import { useWishlist } from "@/hooks/use-wishlist"
import { useCart } from "@/hooks/use-cart"
import { cdnImage } from "@/lib/image-url"
import { productHref } from "@/lib/product-url"
import { toast } from "sonner"

function formatMoney(amount: number, currency = "NGN") {
  if (currency === "NGN") {
    return new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(amount)
  }
  return `${currency} ${amount.toLocaleString()}`
}

export default function WishlistPage() {
  const { isAuthenticated } = useAuth()
  const { openAuth } = useAuthModal()
  const { items, itemCount, isLoading, isError, refetch, removeFromWishlist } = useWishlist()
  const { addItem } = useCart()

  return (
    <AppLayout>
      <div className="bg-[#f6f3f0] text-stone-950 dark:bg-stone-950 dark:text-white">
        <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#8E1B2C] dark:text-rose-300">Wishlist</p>
          <h1 className="mt-4 text-4xl font-light tracking-tight sm:text-5xl">Saved for later</h1>
          <div className="mt-6 h-px w-12 bg-[#8E1B2C] dark:bg-rose-300" />
          <p className="mt-6 max-w-xl text-sm leading-7 text-stone-600 sm:text-base dark:text-stone-300">
            {isAuthenticated
              ? itemCount
                ? `${itemCount} ${itemCount === 1 ? "product" : "products"} saved to your AlphaCom account.`
                : "Tap the heart on a product to keep it here."
              : "Sign in to save products and keep them with your AlphaCom account."}
          </p>
        </section>

        <section className="border-t border-stone-200/80 bg-white dark:border-white/10 dark:bg-stone-900">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-16">
            {!isAuthenticated ? (
              <div className="max-w-md">
                <p className="text-sm leading-7 text-stone-600 dark:text-stone-300">
                  Your wishlist lives on your account, so it follows you across devices.
                </p>
                <button
                  type="button"
                  onClick={() => openAuth("signin")}
                  className="mt-8 inline-flex items-center rounded-full bg-[#8E1B2C] px-5 py-2.5 text-sm text-white transition-colors hover:bg-[#741625] dark:bg-rose-300 dark:text-stone-950 dark:hover:bg-rose-200"
                >
                  Sign in
                </button>
              </div>
            ) : null}

            {isAuthenticated && isLoading ? (
              <p className="text-sm text-stone-500 dark:text-stone-400">Loading your wishlist…</p>
            ) : null}

            {isAuthenticated && isError ? (
              <div className="max-w-md">
                <p className="text-sm leading-7 text-stone-600 dark:text-stone-300">Your wishlist did not load.</p>
                <button
                  type="button"
                  onClick={() => void refetch()}
                  className="mt-6 inline-flex items-center rounded-full border border-stone-300 px-5 py-2.5 text-sm transition-colors hover:border-[#8E1B2C] dark:border-white/15"
                >
                  Try again
                </button>
              </div>
            ) : null}

            {isAuthenticated && !isLoading && !isError && items.length === 0 ? (
              <div className="max-w-md">
                <p className="text-sm leading-7 text-stone-600 dark:text-stone-300">
                  Nothing saved yet. Browse the shop and tap the heart on anything you want to keep.
                </p>
                <Link
                  href="/categories"
                  className="mt-8 inline-flex items-center rounded-full bg-[#8E1B2C] px-5 py-2.5 text-sm text-white transition-colors hover:bg-[#741625] dark:bg-rose-300 dark:text-stone-950 dark:hover:bg-rose-200"
                >
                  Browse the shop
                </Link>
              </div>
            ) : null}

            {isAuthenticated && items.length > 0 ? (
              <ul className="divide-y divide-stone-200 dark:divide-white/10">
                {items.map((product) => {
                  const image = cdnImage(product.main_image, 320)
                  return (
                    <li key={product.id} className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:gap-6">
                      <Link href={productHref(product)} className="shrink-0">
                        <div className="h-24 w-24 overflow-hidden rounded-xl bg-stone-100 dark:bg-stone-800">
                          {image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={image} alt={product.name} className="h-full w-full object-contain" />
                          ) : null}
                        </div>
                      </Link>

                      <div className="min-w-0 flex-1">
                        {product.brand ? (
                          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-stone-500">{product.brand}</p>
                        ) : null}
                        <Link href={productHref(product)} className="mt-1 block text-base font-medium hover:text-[#8E1B2C]">
                          {product.name}
                        </Link>
                        <p className="mt-2 text-sm text-[#8E1B2C] dark:text-rose-300">
                          {formatMoney(product.price, product.currency)}
                          {!product.in_stock ? (
                            <span className="ml-3 text-stone-500 dark:text-stone-400">Sold out</span>
                          ) : null}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        {product.in_stock ? (
                          <button
                            type="button"
                            onClick={() => {
                              addItem({
                                id: product.id,
                                name: product.name,
                                price: product.price,
                                image: product.main_image || "",
                                category: product.category || "",
                                brand: product.brand || "",
                              })
                              toast.success(`${product.name} added to cart`)
                            }}
                            className="inline-flex items-center gap-2 rounded-full bg-stone-950 px-4 py-2 text-sm text-white transition-colors hover:bg-stone-800 dark:bg-white dark:text-stone-950 dark:hover:bg-stone-200"
                          >
                            <ShoppingBag className="h-4 w-4" />
                            Add to cart
                          </button>
                        ) : null}
                        <button
                          type="button"
                          onClick={() => void removeFromWishlist(product.id, product.name)}
                          className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-4 py-2 text-sm transition-colors hover:border-[#8E1B2C] dark:border-white/15"
                        >
                          <Heart className="h-4 w-4 fill-[#8E1B2C] text-[#8E1B2C]" />
                          Remove
                        </button>
                      </div>
                    </li>
                  )
                })}
              </ul>
            ) : null}
          </div>
        </section>
      </div>
    </AppLayout>
  )
}
