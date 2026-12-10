"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { AppLayout } from "@/components/app-layout"
import { useAuthModal } from "@/components/auth-modal"
import { useAuth } from "@/hooks/use-auth"
import { useMyOrder } from "@/hooks/use-orders"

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
  return date.toLocaleString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

function titleCase(value: string) {
  return value.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase())
}

export default function OrderDetailPage() {
  const params = useParams<{ id: string }>()
  const orderId = String(params?.id ?? "")
  const { isAuthenticated } = useAuth()
  const { openAuth } = useAuthModal()
  const order = useMyOrder(orderId)
  const data = order.data

  return (
    <AppLayout>
      <div className="bg-[#f6f3f0] text-stone-950 dark:bg-stone-950 dark:text-white">
        <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-12">
          <Link href="/orders" className="text-sm text-stone-500 transition-colors hover:text-[#8E1B2C] dark:text-stone-400">
            ← All orders
          </Link>
          <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.32em] text-[#8E1B2C] dark:text-rose-300">Order</p>
          <h1 className="mt-4 text-4xl font-light tracking-tight sm:text-5xl">
            {data?.order_number || (order.isPending ? "Loading…" : "Order")}
          </h1>
          <div className="mt-6 h-px w-12 bg-[#8E1B2C] dark:bg-rose-300" />
          {data?.created_at ? (
            <p className="mt-6 text-sm text-stone-600 dark:text-stone-300">Placed {formatWhen(data.created_at)}</p>
          ) : null}
        </section>

        <section className="border-t border-stone-200/80 bg-white dark:border-white/10 dark:bg-stone-900">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-16">
            {!isAuthenticated ? (
              <div className="max-w-md">
                <p className="text-sm leading-7 text-stone-600 dark:text-stone-300">
                  Sign in with the account used at checkout to see this order.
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

            {isAuthenticated && order.isPending ? (
              <p className="text-sm text-stone-500 dark:text-stone-400">Loading this order…</p>
            ) : null}

            {isAuthenticated && order.isError ? (
              <div className="max-w-md">
                <p className="text-sm leading-7 text-stone-600 dark:text-stone-300">This order did not load.</p>
                <button
                  type="button"
                  onClick={() => void order.refetch()}
                  className="mt-6 inline-flex items-center rounded-full border border-stone-300 px-5 py-2.5 text-sm transition-colors hover:border-[#8E1B2C] dark:border-white/15"
                >
                  Try again
                </button>
              </div>
            ) : null}

            {data ? (
              <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                <dl className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-stone-500">Status</dt>
                    <dd className="mt-2 text-sm">{titleCase(data.status || "Placed")}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-stone-500">Payment</dt>
                    <dd className="mt-2 text-sm">{titleCase(data.payment_status || "Unpaid")}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-stone-500">Total</dt>
                    <dd className="mt-2 text-sm font-medium">{formatMoney(data.total_amount, data.currency)}</dd>
                  </div>
                  {data.tracking_number ? (
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.18em] text-stone-500">Tracking number</dt>
                      <dd className="mt-2 text-sm">{data.tracking_number}</dd>
                    </div>
                  ) : null}
                  {data.estimated_delivery ? (
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.18em] text-stone-500">Estimated delivery</dt>
                      <dd className="mt-2 text-sm">{formatWhen(data.estimated_delivery) ?? data.estimated_delivery}</dd>
                    </div>
                  ) : null}
                </dl>

                <div className="space-y-10">
                  {data.items.length > 0 ? (
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8E1B2C] dark:text-rose-300">
                        Items
                      </p>
                      <ul className="mt-4 divide-y divide-stone-200 dark:divide-white/10">
                        {data.items.map((item, index) => (
                          <li key={`${item.name}-${index}`} className="flex items-start justify-between gap-4 py-3">
                            <p className="text-sm">
                              {item.quantity} × {item.name}
                            </p>
                            {item.price != null ? (
                              <p className="shrink-0 text-sm text-stone-500">
                                {formatMoney(item.price * item.quantity, data.currency)}
                              </p>
                            ) : null}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {data.timeline.length > 0 ? (
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8E1B2C] dark:text-rose-300">
                        Timeline
                      </p>
                      <ol className="mt-4 border-t border-stone-200 pt-6 dark:border-white/10">
                        {data.timeline.map((event, index) => (
                          <li key={`${event.timestamp}-${index}`} className="relative pb-8 pl-6 last:pb-0">
                            {index < data.timeline.length - 1 ? (
                              <span className="absolute bottom-0 left-[3px] top-2 w-px bg-stone-200 dark:bg-white/10" />
                            ) : null}
                            <span className="absolute left-0 top-1.5 h-1.5 w-1.5 rounded-full bg-[#8E1B2C] dark:bg-rose-300" />
                            <p className="text-sm font-medium">{titleCase(event.status || event.description)}</p>
                            {event.description && event.status ? (
                              <p className="mt-1 text-sm leading-6 text-stone-600 dark:text-stone-300">{event.description}</p>
                            ) : null}
                            {event.timestamp ? (
                              <p className="mt-1 text-xs text-stone-500">{formatWhen(event.timestamp)}</p>
                            ) : null}
                          </li>
                        ))}
                      </ol>
                    </div>
                  ) : null}

                  <Link
                    href={`/track`}
                    className="inline-flex text-sm text-[#8E1B2C] hover:underline dark:text-rose-300"
                  >
                    Track with email
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </AppLayout>
  )
}
