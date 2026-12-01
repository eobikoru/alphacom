"use client"

import { useEffect, useState, type FormEvent, type ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import {
  Building2,
  Cake,
  Church,
  Gift,
  PartyPopper,
  School,
  Sparkles,
} from "lucide-react"
import { AlphacomLogo } from "@/components/alphacom-logo"

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://api.alphacomonline.com"
const PROMOTION_ID = "67fd6706-ce0b-4b18-aa1f-449d72906c7e"
const UNIT_PRICE = "₦3,500"
const BULK_PRICE = "₦3,000"

type TimeLeft = { days: string; hours: string; minutes: string; seconds: string }

const shots = [
  {
    src: "/promotion/tablets/product-colors.jpg",
    alt: "Pink and blue 12-inch LCD mini drawing tablets",
    label: "Colours",
  },
  {
    src: "/promotion/tablets/birthday-party.jpg",
    alt: "Children at a birthday party showing LCD tablet drawings",
    label: "Party",
  },
  {
    src: "/promotion/tablets/classroom.jpg",
    alt: "Children drawing on LCD tablets in class",
    label: "In use",
  },
  {
    src: "/promotion/tablets/christmas.jpg",
    alt: "Child drawing Christmas designs on an LCD tablet",
    label: "Christmas",
  },
] as const

const activities = [
  {
    title: "Mini Sip & Draw",
    body: "Organise a mini Sip & Draw competition and let every child create their own masterpiece.",
    image: "/promotion/tablets/sip-and-draw.jpg",
    alt: "Child drawing on an LCD tablet at a birthday Sip and Draw table",
  },
  {
    title: "Draw & Guess Challenge",
    body: "One child draws while the others guess. Let the fun begin!",
    image: "/promotion/tablets/party-fun.jpg",
    alt: "Children laughing and guessing while one draws on an LCD tablet",
  },
  {
    title: "Little Artist Competition",
    body: "Give children a drawing theme and reward the most creative artwork.",
    image: "/promotion/tablets/little-artist.jpg",
    alt: "Children proudly showing their LCD tablet drawings at a party",
  },
  {
    title: "Christmas Drawing Challenge",
    body: "Let the children draw their favourite Christmas designs.",
    image: "/promotion/tablets/christmas.jpg",
    alt: "A child drawing Christmas designs on an LCD tablet by the tree",
  },
  {
    title: "Writing & Learning",
    body: "Make writing practice and learning more enjoyable.",
    image: "/promotion/tablets/letters.jpg",
    alt: "A child practising letters and numbers on an LCD tablet",
  },
  {
    title: "Birthday Party Activity",
    body: "Create a special drawing corner where children can enjoy their own creative activities.",
    image: "/promotion/tablets/birthday-party.jpg",
    alt: "Children laughing and drawing together on an LCD tablet at a birthday party",
  },
] as const

const audiences = [
  { label: "Schools and End-of-Year Parties", Icon: School },
  { label: "Birthday Celebrations", Icon: Cake },
  { label: "Christmas Events", Icon: PartyPopper },
  { label: "Churches and Children's Programmes", Icon: Church },
  { label: "Event Planners", Icon: Building2 },
  { label: "Parents and Gift Buyers", Icon: Gift },
] as const

const BUYING_FOR = [
  "Birthday Party",
  "School / End-of-Year Party",
  "Christmas Party",
  "Church / Children's Event",
  "Event Planning Business",
  "Personal Use / Gifts",
  "Other",
] as const

const QUANTITIES = [
  "1–5 pieces",
  "6–11 pieces",
  "12–24 pieces",
  "25–49 pieces",
  "50–99 pieces",
  "100+ pieces",
  "Not sure yet",
] as const

function pad(value: number) {
  return String(Math.max(0, value)).padStart(2, "0")
}

function timeUntilMidnightLagos(now = Date.now()): TimeLeft {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(new Date(now))
  const get = (type: string) => Number(parts.find((part) => part.type === type)?.value ?? 0)
  return {
    days: "00",
    hours: pad(23 - get("hour")),
    minutes: pad(59 - get("minute")),
    seconds: pad(59 - get("second")),
  }
}

function useOfferCountdown() {
  const [time, setTime] = useState<TimeLeft>({ days: "00", hours: "00", minutes: "00", seconds: "00" })

  useEffect(() => {
    setTime(timeUntilMidnightLagos())
    const id = window.setInterval(() => setTime(timeUntilMidnightLagos()), 1000)
    return () => window.clearInterval(id)
  }, [])

  return time
}

function CountdownDigit({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative h-[5rem] w-[5.25rem] overflow-hidden rounded-2xl bg-[#8E1B2C] shadow-[0_16px_32px_rgba(142,27,44,0.22)] sm:h-[5.75rem] sm:w-[6.25rem]">
        <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-white/15" />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="absolute inset-0 flex items-center justify-center text-5xl font-bold tracking-tight text-white tabular-nums sm:text-6xl"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#8E1B2C]">{label}</span>
    </div>
  )
}

function FadeIn({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function OfferUrgency({ onReserve }: { onReserve: () => void }) {
  const time = useOfferCountdown()

  return (
    <section className="relative overflow-hidden border-b border-[#E8DDE0] bg-gradient-to-b from-[#FFF8F9] via-white to-[#F7F4F5]">
      <div className="pointer-events-none absolute -left-20 top-0 h-56 w-56 rounded-full bg-[#8E1B2C]/[0.06] blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-48 w-48 rounded-full bg-[#F5C518]/[0.18] blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-5 pb-10 pt-8 text-center sm:px-8">
        <motion.div
          animate={{ boxShadow: ["0 0 0 0 rgba(142,27,44,0.18)", "0 0 0 10px rgba(142,27,44,0)", "0 0 0 0 rgba(142,27,44,0.18)"] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto inline-flex max-w-full items-center justify-center rounded-full bg-[#8E1B2C] px-5 py-3.5 text-sm font-bold uppercase tracking-[0.16em] text-white sm:text-base"
        >
          Special December bulk offer
        </motion.div>

        <h1 className="mx-auto mt-7 max-w-3xl text-5xl font-bold leading-[1.08] tracking-tight text-stone-950 sm:text-7xl">
          This December, let the little ones create
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-xl font-bold leading-8 text-stone-700 sm:text-2xl">
          Big fun. Little price. Endless creativity.
        </p>

        <div className="mt-6 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1">
          <span className="text-6xl font-bold tracking-tight text-[#8E1B2C] sm:text-7xl">{BULK_PRICE}</span>
          <span className="text-lg font-bold uppercase tracking-[0.14em] text-stone-500">each from 12+</span>
        </div>
        <p className="mt-3 text-lg font-semibold text-stone-600 sm:text-xl">
          Get 12-inch LCD mini drawing tablets for as low as {BULK_PRICE} each
        </p>

        <p className="mt-6 text-lg font-bold uppercase tracking-[0.2em] text-stone-950 sm:text-xl">Offer closes in</p>
        <div className="mt-6 flex items-start justify-center gap-2.5 sm:gap-3.5">
          <CountdownDigit value={time.days} label="Days" />
          <CountdownDigit value={time.hours} label="Hours" />
          <CountdownDigit value={time.minutes} label="Minutes" />
          <CountdownDigit value={time.seconds} label="Seconds" />
        </div>

        <button type="button" onClick={onReserve} className={`${buttonClass} mt-8 px-10 py-5 text-xl`}>
          Reserve your tablets now
        </button>
      </div>
    </section>
  )
}

export function TabletPromotionLanding() {
  const router = useRouter()
  const [shot, setShot] = useState(0)
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [buyingFor, setBuyingFor] = useState("")
  const [quantity, setQuantity] = useState("")
  const [neededBy, setNeededBy] = useState("")
  const [location, setLocation] = useState("")
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  const scrollToOrder = () => {
    document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const submitLead = async (event: FormEvent) => {
    event.preventDefault()
    const trimmedName = name.trim()
    const trimmedPhone = phone.trim()
    const trimmedLocation = location.trim()

    if (!trimmedName || !trimmedPhone) {
      setError("Enter your full name and WhatsApp phone number.")
      return
    }
    if (trimmedPhone.replace(/\D/g, "").length < 10) {
      setError("Enter a Nigerian phone number, such as 0803…")
      return
    }
    if (!buyingFor || !quantity || !neededBy || !trimmedLocation) {
      setError("Complete every field so our team can confirm your reservation.")
      return
    }

    const isBulk = ["12–24 pieces", "25–49 pieces", "50–99 pieces", "100+ pieces"].includes(quantity)
    const offer = isBulk
      ? "LCD DRAWING TABLET BULK 12+ = 3,000 EACH"
      : "LCD DRAWING TABLET 12 INCH = 3,500"

    setSubmitting(true)
    setError("")
    try {
      const response = await fetch(`${API_BASE}/api/v1/promotions/leads`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          phone: trimmedPhone,
          address: trimmedLocation,
          offer,
          note: `Buying for: ${buyingFor}. Quantity: ${quantity}. Needed by: ${neededBy}.`,
          promotion_id: PROMOTION_ID,
        }),
      })
      const json = await response.json().catch(() => null)
      if (!response.ok || json?.success === false) {
        setError(leadError(json))
        return
      }
      router.push("/promotion/tablets/thank-you")
    } catch {
      setError("We couldn't send your request. Check your connection and try again.")
    } finally {
      setSubmitting(false)
    }
  }

  const selected = shots[shot]

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-stone-950">
      <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-3 sm:px-8">
          <Link href="/" aria-label="Alphacom Online home" className="pt-2">
            <AlphacomLogo src="/alpw1.png" width={180} height={48} className="h-9 w-auto" priority />
          </Link>
          <button type="button" onClick={scrollToOrder} className={buttonClass}>
            Reserve now
          </button>
        </div>
      </header>

      <OfferUrgency onReserve={scrollToOrder} />

      <FadeIn className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#8E1B2C] sm:text-base">December drawing tablets</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
            12-inch LCD mini drawing tablets
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-xl font-semibold leading-8 text-stone-600 sm:text-2xl">
            Planning a children&apos;s party, school end-of-year celebration, Christmas gathering or buying gifts for
            children? Make it more exciting with a fun drawing activity.
          </p>
        </div>

        <div className="mx-auto mt-10 w-full max-w-lg overflow-hidden rounded-[1.75rem] bg-white shadow-[0_30px_80px_rgba(28,25,22,0.1)]">
          <Image
            src={selected.src}
            alt={selected.alt}
            width={800}
            height={800}
            priority
            className="aspect-square w-full object-cover"
          />
        </div>

        <div className="mx-auto mt-5 grid max-w-lg grid-cols-4 gap-3">
          {shots.map((item, index) => (
            <button
              key={`${item.src}-${item.label}`}
              type="button"
              onClick={() => setShot(index)}
              className={`overflow-hidden rounded-2xl border-2 transition ${
                shot === index ? "border-[#8E1B2C] shadow-sm" : "border-transparent opacity-70 hover:opacity-100"
              }`}
              aria-label={`Show ${item.label}`}
            >
              <Image src={item.src} alt="" width={120} height={120} className="aspect-square w-full object-cover" />
            </button>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-md overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white px-6 py-8 text-center shadow-[0_20px_50px_rgba(142,27,44,0.08)] sm:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#8E1B2C] sm:text-base">Price highlight</p>
          <p className="mt-4 text-3xl font-semibold text-stone-400 line-through">{UNIT_PRICE}</p>
          <p className="mt-2 text-6xl font-bold tracking-tight text-[#8E1B2C] sm:text-7xl">{BULK_PRICE}</p>
          <p className="mt-3 text-lg font-bold text-stone-700 sm:text-xl">each when you buy 12 or more</p>
          <button type="button" onClick={scrollToOrder} className={`${buttonClass} mt-8 px-8 py-4 text-lg`}>
            Reserve your tablets now
          </button>
        </div>
      </FadeIn>

      <section className="bg-white">
        <FadeIn className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#8E1B2C] sm:text-base">Special December bulk offer</p>
            <h2 className="mt-3 text-5xl font-bold tracking-tight sm:text-6xl">Why buy one when you can get more for less?</h2>
          </div>

          <div className="mt-10 overflow-hidden rounded-[1.75rem] border border-stone-200 bg-[#F7F8FA] p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-6 text-center">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-stone-500">Regular price</p>
                <p className="mt-3 text-4xl font-bold text-stone-400 line-through">{UNIT_PRICE}</p>
                <p className="mt-2 text-base font-semibold text-stone-500">per tablet</p>
              </div>
              <div className="rounded-2xl bg-white p-6 text-center ring-4 ring-[#F5C518]">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#8E1B2C]">Bulk price</p>
                <p className="mt-3 text-5xl font-bold tracking-tight text-[#8E1B2C] sm:text-6xl">{BULK_PRICE}</p>
                <p className="mt-2 text-base font-bold text-stone-700">per tablet when you buy 12 or more</p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-[#FFF7CC] px-5 py-6 text-center ring-4 ring-[#F5C518]">
              <p className="text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl">12 pieces = ₦36,000</p>
              <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#F5C518] px-5 py-2 text-lg font-bold text-stone-950">
                <Sparkles className="h-5 w-5" />
                You save ₦6,000
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      <FadeIn className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#8E1B2C] sm:text-base">Activities</p>
          <h2 className="mt-3 text-5xl font-bold tracking-tight sm:text-6xl">What can the children do with it?</h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {activities.map((item) => (
            <article key={item.title} className="overflow-hidden rounded-[1.5rem] border border-stone-200 bg-white shadow-[0_16px_40px_rgba(28,25,22,0.06)]">
              <Image src={item.image} alt={item.alt} width={640} height={480} className="aspect-[4/3] w-full object-cover" />
              <div className="p-5">
                <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{item.title}</h3>
                <p className="mt-2 text-base font-medium leading-7 text-stone-600 sm:text-lg">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </FadeIn>

      <section className="bg-white">
        <FadeIn className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#8E1B2C] sm:text-base">Who is it perfect for?</p>
            <h2 className="mt-3 text-5xl font-bold tracking-tight sm:text-6xl">Perfect for</h2>
          </div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {audiences.map(({ label, Icon }) => (
              <li
                key={label}
                className="flex items-center gap-4 rounded-2xl border border-stone-200 bg-[#F7F8FA] px-5 py-4"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#8E1B2C] text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-lg font-bold text-stone-950 sm:text-xl">{label}</span>
              </li>
            ))}
          </ul>
        </FadeIn>
      </section>

      <section id="reserve" className="scroll-mt-24 border-y border-stone-200 bg-gradient-to-b from-[#FFF8F9] to-white">
        <FadeIn className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#8E1B2C] sm:text-base">Reservation</p>
            <h2 className="mt-3 text-5xl font-bold tracking-tight sm:text-6xl">Reserve your tablets now</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg font-semibold leading-8 text-stone-600 sm:text-xl">
              The December offer is available for a limited time. Submit your details below and our sales team will
              contact you to confirm your order.
            </p>
          </div>

          <form
              onSubmit={submitLead}
              className="mx-auto mt-10 max-w-xl overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white shadow-[0_28px_70px_rgba(142,27,44,0.1)]"
            >
              <div className="border-b border-stone-200 bg-[#F7F4F5] px-6 py-5 sm:px-8">
                <p className="text-lg font-bold sm:text-xl">December tablet reservation</p>
                <p className="mt-1 text-base font-semibold text-stone-500">From {BULK_PRICE} each on bulk orders</p>
              </div>
              <div className="space-y-4 px-6 py-7 sm:px-8">
                <label className="block text-lg font-bold" htmlFor="tablet-name">
                  Full name
                  <input
                    id="tablet-name"
                    name="name"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your full name"
                    className={inputClass}
                  />
                </label>
                <label className="block text-lg font-bold" htmlFor="tablet-phone">
                  WhatsApp phone number
                  <input
                    id="tablet-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="0803 000 0000"
                    className={inputClass}
                  />
                </label>
                <label className="block text-lg font-bold" htmlFor="tablet-buying-for">
                  What are you buying for?
                  <select
                    id="tablet-buying-for"
                    name="buying_for"
                    required
                    value={buyingFor}
                    onChange={(event) => setBuyingFor(event.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select an option</option>
                    {BUYING_FOR.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block text-lg font-bold" htmlFor="tablet-quantity">
                  How many tablets do you need?
                  <select
                    id="tablet-quantity"
                    name="quantity"
                    required
                    value={quantity}
                    onChange={(event) => setQuantity(event.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select quantity</option>
                    {QUANTITIES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block text-lg font-bold" htmlFor="tablet-date">
                  When do you need them?
                  <input
                    id="tablet-date"
                    name="needed_by"
                    type="date"
                    required
                    value={neededBy}
                    onChange={(event) => setNeededBy(event.target.value)}
                    className={inputClass}
                  />
                </label>
                <label className="block text-lg font-bold" htmlFor="tablet-location">
                  Delivery location
                  <input
                    id="tablet-location"
                    name="location"
                    required
                    value={location}
                    onChange={(event) => setLocation(event.target.value)}
                    placeholder="Area, city, and state"
                    className={inputClass}
                  />
                </label>

                {error ? <p className="rounded-xl bg-[#F8ECEE] px-4 py-3 text-base font-semibold text-[#8E1B2C]">{error}</p> : null}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-2xl bg-[#8E1B2C] py-5 text-xl font-bold text-white transition hover:bg-[#741625] disabled:opacity-60"
                >
                  {submitting ? "Sending…" : "Reserve my tablets now"}
                </button>
              </div>
            </form>
        </FadeIn>
      </section>

      <section className="bg-[#8E1B2C] px-5 py-16 text-center text-white sm:px-8">
        <FadeIn className="mx-auto max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-white/80 sm:text-base">Special December offer</p>
          <h2 className="mt-4 text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
            Keep the little ones creating this December
          </h2>
          <p className="mt-5 text-6xl font-bold tracking-tight sm:text-7xl">From {BULK_PRICE}</p>
          <p className="mt-3 text-xl font-semibold text-white/90 sm:text-2xl">12-inch LCD mini drawing tablets</p>
          <button
            type="button"
            onClick={scrollToOrder}
            className="mt-8 rounded-full bg-white px-10 py-5 text-xl font-bold text-[#8E1B2C] transition hover:bg-stone-100"
          >
            Reserve your tablets now
          </button>
        </FadeIn>
      </section>

      <footer className="bg-white px-5 py-10 text-center sm:px-8">
        <p className="text-2xl font-bold sm:text-3xl">Alphacom Online</p>
        <p className="mt-2 text-lg font-semibold text-stone-500 sm:text-xl">
          Your destination for genuine tech products you can count on.
        </p>
        <p className="mt-1 text-lg font-semibold text-stone-400 sm:text-xl">Computer Village, Ikeja, Lagos.</p>
        <p className="mt-4 text-base font-medium text-stone-400">
          Looking for the power bank offer?{" "}
          <Link href="/promotion" className="font-bold text-[#8E1B2C] underline-offset-2 hover:underline">
            Open that promotion
          </Link>
        </p>
      </footer>
    </div>
  )
}

const buttonClass =
  "whitespace-nowrap rounded-full bg-[#8E1B2C] px-6 py-3.5 text-lg font-bold text-white transition hover:bg-[#741625]"

const inputClass =
  "mt-1.5 w-full rounded-xl border border-stone-300 bg-[#F7F8FA] px-4 py-4 text-xl font-medium text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-[#8E1B2C] focus:bg-white focus:ring-2 focus:ring-[#8E1B2C]/15"

function leadError(json: unknown): string {
  if (!json || typeof json !== "object") return "We couldn't send your request. Please try again."
  const record = json as { message?: unknown; detail?: unknown }
  if (typeof record.message === "string" && record.message.trim()) return record.message
  if (typeof record.detail === "string" && record.detail.trim()) return record.detail
  if (Array.isArray(record.detail)) {
    const text = record.detail
      .map((item) => (item && typeof item === "object" && "msg" in item && typeof item.msg === "string" ? item.msg : ""))
      .filter(Boolean)
      .join(" ")
    if (text) return text
  }
  return "We couldn't send your request. Please try again."
}
