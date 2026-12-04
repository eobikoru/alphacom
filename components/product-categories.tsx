import Link from "next/link"
import { SaleProductCard } from "@/components/sale-product-card"
import { productHref } from "@/lib/product-url"
import type { HomeCategory } from "@/lib/server/homepage"

export function ProductCategories({ categories }: { categories: HomeCategory[] }) {
  const visible = categories.filter((category) => category.products.length > 0)
  if (!visible.length) return null

  return (
    <section className="py-12 lg:py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.05),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,119,198,0.05),transparent_50%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-2xl lg:text-3xl font-semibold mb-2 text-foreground">Shop by Category</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Browse accessories, storage, chargers, and more from our Computer Village store.
          </p>
        </div>

        <div className="space-y-6">
          {visible.map((category) => (
            <div key={category.id} className="rounded-2xl overflow-hidden bg-gradient-to-br from-orange-400/15 via-transparent to-purple-500/15">
              <div className="bg-gradient-to-br from-orange-500 via-red-500 to-rose-600 px-4 py-2.5">
                <div className="flex items-center justify-between text-white font-semibold">
                  <span>{category.name}</span>
                  <Link href={`/categories/${category.slug}`} className="text-sm text-white/90 hover:underline flex items-center gap-0.5">
                    See All <span>&gt;</span>
                  </Link>
                </div>
              </div>
              <div className="bg-white dark:bg-card/95 px-4 py-3">
                <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                  {category.products.map((product) => (
                    <SaleProductCard key={product.id} product={product} href={productHref(product)} itemsLeft={null} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
