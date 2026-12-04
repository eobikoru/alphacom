/** Homepage + SEO brand shelf. Logos stay local/static; product rows come from the API. */
export const FEATURED_BRANDS = [
  {
    name: "Logitech",
    slug: "logitech",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/1/17/Logitech_logo.svg",
    description:
      "Buy genuine Logitech products at AlphaCom Online – mice, keyboards, webcams, headsets & more. Authorized Logitech partner in Computer Village Lagos with 100% warranty.",
  },
  {
    name: "Anker",
    slug: "anker",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/9/9c/Anker_logo.svg",
    description:
      "Shop Anker chargers, power banks, cables & accessories at AlphaCom Online. Authorized Anker partner in Lagos with fast delivery across Nigeria.",
  },
  {
    name: "Aicon",
    slug: "aicon",
    logoUrl: "/iacon.jpeg",
    description:
      "Shop Aicon accessories at AlphaCom Online, Computer Village, Ikeja. Genuine products, warranty, and delivery across Nigeria.",
  },
  {
    name: "Micropack",
    slug: "micropack",
    logoUrl: "/mag.jpeg",
    description:
      "Shop Micropack at AlphaCom Online, the authorized partner and official importer of Micropack in Nigeria. Computer Village, Lagos. Genuine products, warranty, and fast delivery.",
  },
  {
    name: "SanDisk",
    slug: "sandisk",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/5/5f/SanDisk_2024_logo.svg",
    description:
      "Buy SanDisk memory cards, USB drives & storage at AlphaCom Online. Authorized SanDisk partner in Computer Village Lagos. Genuine products, warranty.",
  },
] as const

export type FeaturedBrand = (typeof FEATURED_BRANDS)[number]

export function findFeaturedBrand(slugOrName: string) {
  const key = decodeURIComponent(slugOrName).trim().toLowerCase()
  return FEATURED_BRANDS.find((brand) => brand.slug === key || brand.name.toLowerCase() === key) ?? null
}
