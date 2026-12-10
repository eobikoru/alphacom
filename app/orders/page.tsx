"use client"

import Link from "next/link"
import { AppLayout } from "@/components/app-layout"
import { useAuthModal } from "@/components/auth-modal"
import { useAuth } from "@/hooks/use-auth"
import { useMyOrders } from "@/hooks/use-orders"
import type { CustomerOrder } from "@/lib/api/orders"

function formatMoney(amount: number, currency = "NGN") {
  if (currency === "NGN") {
    return new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(amount)
  }
  return `${currency} ${amount.toLocaleString()}`
}

function formatWhen(value: string | null | undefined) {
  if (!value) return null
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" })
}

function titleCase(value: string) {
  return value.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase())
}

export default function OrdersPage() {
  const { isAuthenticated } = useAuth()
  const { openAuth } = useAuthModal()
  const orders = useMyOrders()
  const rows = orders.data?.pages.flatMap((page) => page.orders) ?? []

  return (
    <AppLayout>
      <div className="bg-[#f6f3f0] text-stone-950 dark:bg-stone-950 dark:text-white">
        <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#8E1B2C] dark:text-rose-300">Account</p>
          <h1 className="mt-4 text-4xl font-light tracking-tight sm:text-5xl">My orders</h1>
          <div className="mt-6 h-px w-12 bg-[#8E1B2C] dark:bg-rose-300" />
          <p className="mt-6 max-w-xl text-sm leading-7 text-stone-600 sm:text-base dark:text-stone-300">
            {isAuthenticated
              ? "Orders on your account, including guest checkouts made with the same email."
              : "Sign in to see orders tied to your account and guest checkouts with your email."}
          </p>
        </section>

        <section className="border-t border-stone-200/80 bg-white dark:border-white/10 dark:bg-stone-900">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-16">
            {!isAuthenticated ? (
              <div className="max-w-md">
                <p className="text-sm leading-7 text-stone-600 dark:text-stone-300">
                  A guest can still track with an order number and email.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openAuth("signin")}
                    className="inline-flex items-center rounded-full bg-[#8E1B2C] px-5 py-2.5 text-sm text-white transition-colors hover:bg-[#741625] dark:bg-rose-300 dark:text-stone-950 dark:hover:bg-rose-200"
                  >
                    Sign in
                  </button>
                  <Link
                    href="/track"
                    className="inline-flex items-center rounded-full border border-stone-300 px-5 py-2.5 text-sm transition-colors hover:border-[#8E1B2C] dark:border-white/15"
                  >
                    Track an order
                  </Link>
                </div>
              </div>
            ) : null}

            {isAuthenticated && orders.isPending ? (
              <p className="text-sm text-stone-500 dark:text-stone-400">Loading your orders…</p>
            ) : null}

            {isAuthenticated && orders.isError ? (
              <div className="max-w-md">
                <p className="text-sm leading-7 text-stone-600 dark:text-stone-300">Your orders did not load.</p>
                <button
                  type="button"
                  onClick={() => void orders.refetch()}
                  className="mt-6 inline-flex items-center rounded-full border border-stone-300 px-5 py-2.5 text-sm transition-colors hover:border-[#8E1B2C] dark:border-white/15"
                >
                  Try again
                </button>
              </div>
            ) : null}

            {isAuthenticated && !orders.isPending && !orders.isError && rows.length === 0 ? (
              <div className="max-w-md">
                <p className="text-sm leading-7 text-stone-600 dark:text-stone-300">
                  No orders yet. When you place one, or when a guest checkout used this email, it will show here.
                </p>
                <Link
                  href="/categories"
                  className="mt-8 inline-flex items-center rounded-full bg-[#8E1B2C] px-5 py-2.5 text-sm text-white transition-colors hover:bg-[#741625] dark:bg-rose-300 dark:text-stone-950 dark:hover:bg-rose-200"
                >
                  Browse the shop
                </Link>
              </div>
            ) : null}

            {rows.length > 0 ? (
              <div className="overflow-hidden rounded-2xl border border-stone-200 dark:border-white/10">
                {rows.map((order, index) => (
                  <OrderRow key={order.id} order={order} last={index === rows.length - 1} />
                ))}
              </div>
            ) : null}

            {isAuthenticated && orders.hasNextPage ? (
              <button
                type="button"
                disabled={orders.isFetchingNextPage}
                onClick={() => void orders.fetchNextPage()}
                className="mt-8 inline-flex items-center rounded-full border border-stone-300 px-5 py-2.5 text-sm transition-colors hover:border-[#8E1B2C] disabled:opacity-60 dark:border-white/15"
              >
                {orders.isFetchingNextPage ? "Loading…" : "Load more"}
              </button>
            ) : null}

            {isAuthenticated ? (
              <p className="mt-10 text-sm text-stone-500 dark:text-stone-400">
                Looking for a guest order with a different email?{" "}
                <Link href="/track" className="text-[#8E1B2C] hover:underline dark:text-rose-300">
                  Track with order number
                </Link>
              </p>
            ) : null}
          </div>
        </section>
      </div>
    </AppLayout>
  )
}

function OrderRow({ order, last }: { order: CustomerOrder; last: boolean }) {
  const when = formatWhen(order.created_at)
  return (
    <Link
      href={`/orders/${encodeURIComponent(order.id)}`}
      className={`flex items-start justify-between gap-6 px-5 py-4 transition-colors hover:bg-stone-50 dark:hover:bg-white/5 ${
        last ? "" : "border-b border-stone-200 dark:border-white/10"
      }`}
    >
      <div className="min-w-0">
        <p className="truncate text-sm font-medium">{order.order_number}</p>
        <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
          {[when, titleCase(order.status || "Placed")].filter(Boolean).join(" · ")}
        </p>
        {order.payment_status ? (
          <p className="mt-1 text-xs text-stone-400 dark:text-stone-500">{titleCase(order.payment_status)}</p>
        ) : null}
      </div>
      <p className="shrink-0 text-sm font-medium">{formatMoney(order.total_amount, order.currency)}</p>
    </Link>
  )
}
