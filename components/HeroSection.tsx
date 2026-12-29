const HERO_BADGES = [
  {
    lines: ["End-to-End", "Residential &", "Commercial"],
  },
  {
    lines: ["Transparent Pricing", "& On-Time", "Delivery"],
  },
] as const;

export function HeroSection() {
  return (
    <section
      aria-label="Koncept Infratech Hero"
      className="relative w-full h-[calc(100svh-72px)] min-h-[540px] max-h-[880px] overflow-hidden bg-[#12151a]"
    >
      {/* Full-Bleed Looping Construction Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/hero-poster.jpg"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Atmospheric Dark Gradient Overlays for Moody Look & Crisp Readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#0d1117]/48"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent"
      />

      {/* Bottom-Left Headline & Laurel Badges */}
      <div className="relative z-10 flex h-full w-full items-end">
        <div className="mx-auto w-full max-w-[1440px] px-5 pb-9 sm:px-8 sm:pb-12 lg:px-10 lg:pb-14">
          <h1 className="animate-fade-up max-w-[1140px] text-[30px] sm:text-[42px] md:text-[48px] lg:text-[54px] font-semibold leading-[1.15] tracking-[-0.02em] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
            India&apos;s Trusted Tech Enabled Construction Company for Homes{" "}
            <span className="text-shimmer">and Commercial Spaces</span>
          </h1>

          {/* Laurel Badges */}
          <div
            className="animate-fade-up mt-6 sm:mt-7 flex flex-wrap items-center gap-5 sm:gap-7"
            style={{ animationDelay: "120ms" }}
          >
            {HERO_BADGES.map((badge) => (
              <LaurelBadge key={badge.lines[0]} lines={badge.lines} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function LaurelBadge({ lines }: { lines: readonly string[] }) {
  return (
    <div className="flex items-center gap-2 text-center select-none">
      <LaurelBranch className="h-[58px] w-[22px] text-[#E6AE14] shrink-0" />
      <div className="flex flex-col items-center justify-center leading-[1.3] text-[12px] sm:text-[13px] font-medium text-white/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.7)]">
        {lines.map((line) => (
          <span key={line} className="whitespace-nowrap">
            {line}
          </span>
        ))}
      </div>
      <LaurelBranch className="h-[58px] w-[22px] -scale-x-100 text-[#E6AE14] shrink-0" />
    </div>
  );
}

function LaurelBranch({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 28 76"
      fill="currentColor"
      aria-hidden="true"
    >
      {/* Curved stem */}
      <path
        d="M21 71C10 61 5 46 6 29C7 17 12 9 20 3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.9"
      />
      {/* Left-facing outer leaves */}
      <ellipse cx="14" cy="64" rx="5.2" ry="2.6" transform="rotate(-38 14 64)" />
      <ellipse cx="8" cy="54" rx="5.4" ry="2.6" transform="rotate(-24 8 54)" />
      <ellipse cx="5.5" cy="43" rx="5.4" ry="2.5" transform="rotate(-10 5.5 43)" />
      <ellipse cx="6.2" cy="31" rx="5.2" ry="2.5" transform="rotate(8 6.2 31)" />
      <ellipse cx="9.2" cy="20" rx="5" ry="2.4" transform="rotate(24 9.2 20)" />
      <ellipse cx="14.5" cy="10.5" rx="4.4" ry="2.1" transform="rotate(42 14.5 10.5)" />
      {/* Right-facing inner leaves */}
      <ellipse cx="17.5" cy="57" rx="4.8" ry="2.3" transform="rotate(24 17.5 57)" />
      <ellipse cx="12.5" cy="46.5" rx="5" ry="2.3" transform="rotate(34 12.5 46.5)" />
      <ellipse cx="11.5" cy="35" rx="4.9" ry="2.3" transform="rotate(42 11.5 35)" />
      <ellipse cx="13.5" cy="23.5" rx="4.6" ry="2.2" transform="rotate(48 13.5 23.5)" />
      <ellipse cx="18" cy="13.5" rx="4" ry="2" transform="rotate(56 18 13.5)" />
    </svg>
  );
}
