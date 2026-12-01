type AlphacomLogoProps = {
  src: string
  alt?: string
  width?: number
  height?: number
  className?: string
  priority?: boolean
}

/** Alphacom mark with a Christmas cap for the festive season. */
export function AlphacomLogo({
  src,
  alt = "Alphacom",
  width = 120,
  height = 48,
  className = "h-12 w-auto",
  priority = false,
}: AlphacomLogoProps) {
  return (
    <span className="relative inline-flex items-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        decoding="async"
        {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
      />
      <span className="pointer-events-none absolute -left-[4%] -top-[48%] z-10 w-[42%] drop-shadow-[0_3px_4px_rgba(0,0,0,0.28)]" aria-hidden>
        <ChristmasCap />
      </span>
    </span>
  )
}

function ChristmasCap() {
  return (
    <svg viewBox="0 0 80 72" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full -rotate-[12deg]">
      {/* Floppy Santa cone folding to the right */}
      <path
        d="M18 46
           C20 28 30 12 40 8
           C48 5 54 10 58 20
           C62 30 68 36 72 40
           C70 44 64 46 58 44
           C50 42 44 40 40 42
           C32 45 24 47 18 46Z"
        fill="#E11D2E"
      />
      <path
        d="M18 46
           C20 28 30 12 40 8
           C48 5 54 10 58 20
           C62 30 68 36 72 40
           C70 44 64 46 58 44
           C50 42 44 40 40 42
           C32 45 24 47 18 46Z"
        fill="url(#santaFold)"
        opacity="0.55"
      />
      {/* Soft crease on the fold */}
      <path
        d="M42 18C48 22 54 30 60 38"
        stroke="#9F1239"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.35"
      />
      {/* Fluffy white band */}
      <ellipse cx="16" cy="48" rx="6" ry="7" fill="#FFFFFF" />
      <ellipse cx="28" cy="51" rx="8" ry="7.5" fill="#FFFFFF" />
      <ellipse cx="42" cy="52" rx="9" ry="7" fill="#FFFFFF" />
      <ellipse cx="54" cy="49" rx="7.5" ry="7" fill="#FFFFFF" />
      <ellipse cx="22" cy="45" rx="5" ry="4.5" fill="#F8FAFC" />
      <ellipse cx="36" cy="46" rx="6" ry="5" fill="#F8FAFC" />
      <ellipse cx="48" cy="46" rx="5.5" ry="4.5" fill="#F8FAFC" />
      {/* Pom-pom at the tip */}
      <circle cx="72" cy="40" r="8" fill="#FFFFFF" />
      <circle cx="70" cy="38" r="3.2" fill="#F1F5F9" opacity="0.9" />
      <defs>
        <linearGradient id="santaFold" x1="24" y1="10" x2="68" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="0.45" stopColor="#E11D2E" stopOpacity="0.1" />
          <stop offset="1" stopColor="#9F1239" stopOpacity="0.45" />
        </linearGradient>
      </defs>
    </svg>
  )
}
