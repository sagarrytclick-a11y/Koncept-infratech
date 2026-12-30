const HERO_BADGES = [
  {
    lines: ["Safety Consulting", "Audits & Training"],
  },
  {
    lines: ["Electrical, Mechanical", "& Civil Works"],
  },
] as const;

const ORBIT_ICONS = [
  {
    label: "Water",
    angle: 0,
    circleClass:
      "bg-gradient-to-br from-[#38bdf8] via-[#0ea5e9] to-[#075985] shadow-[0_10px_30px_rgba(14,165,233,0.45)]",
  },
  {
    label: "Wind",
    angle: 120,
    circleClass:
      "bg-gradient-to-br from-[#5eead4] via-[#14b8a6] to-[#0f766e] shadow-[0_10px_30px_rgba(20,184,166,0.45)]",
  },
  {
    label: "Lightning",
    angle: 240,
    circleClass:
      "bg-gradient-to-br from-[#f7b918] via-[#f79009] to-[#fc6503] shadow-[0_10px_30px_rgba(252,101,3,0.45)]",
  },
] as const;

export function HeroSection() {
  return (
    <section
      aria-label="Koncept Infratech Hero"
      className="relative w-full h-[calc(100svh-106px)] min-h-[540px] max-h-[880px] overflow-hidden bg-[#12151a]"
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

      {/* Right-side Rotating Orbit Visual */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-4 z-10 h-[140px] w-[140px] select-none sm:right-8 sm:top-8 sm:h-[220px] sm:w-[220px] lg:right-10 lg:top-1/2 lg:h-[280px] lg:w-[280px] lg:-translate-y-1/2 xl:right-20 xl:h-[360px] xl:w-[360px]"
      >
        {/* Soft Ambient Glow */}
        <div className="absolute inset-[10%] rounded-full bg-[#3b82f6]/25 blur-3xl" />

        {/* Static Orbit Rings */}
        <div className="absolute inset-[2%] rounded-full border border-white/20" />
        <div className="absolute inset-[15%] rounded-full border border-dashed border-white/15" />

        {/* Rotating Orbit Track */}
        <div className="animate-orbit absolute inset-0">
          {ORBIT_ICONS.map((item) => (
            <div
              key={item.label}
              className="absolute inset-0"
              style={{ transform: `rotate(${item.angle}deg)` }}
            >
              <div className="absolute left-1/2 top-[2%] -translate-x-1/2 -translate-y-1/2">
                <div style={{ transform: `rotate(${-item.angle}deg)` }}>
                  <div className="animate-orbit-reverse">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full border border-white/35 text-white backdrop-blur-md sm:h-12 sm:w-12 lg:h-14 lg:w-14 xl:h-16 xl:w-16 ${item.circleClass}`}
                    >
                      <OrbitIcon label={item.label} />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Center Brand Circle */}
        <div className="absolute inset-[27%] flex flex-col items-center justify-center rounded-full border border-white/25 bg-[radial-gradient(circle_at_30%_25%,#2f66b3_0%,#17375f_48%,#0b1f3a_100%)] shadow-[0_18px_50px_rgba(0,0,0,0.45),inset_0_2px_18px_rgba(255,255,255,0.18)] backdrop-blur-sm">
          <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] sm:text-[17px] lg:text-[22px] xl:text-[28px]">
            Koncept
          </span>
          <span className="mt-0.5 text-[4.5px] font-semibold uppercase tracking-[0.2em] text-white/75 sm:mt-1 sm:text-[6.5px] sm:tracking-[0.24em] lg:text-[8px] xl:text-[9.5px]">
            Infra Solutions
          </span>
          <span className="mt-1 h-[2px] w-4 rounded-full bg-gradient-to-r from-brand-gold to-brand-orange sm:mt-1.5 sm:w-6 lg:mt-2 lg:w-8 xl:w-11" />
        </div>
      </div>

      {/* Left Headline & Laurel Badges — vertically centered */}
      <div className="relative z-10 flex h-full w-full items-center">
        <div className="mx-auto w-full max-w-[1440px] px-5 pb-6 pt-24 sm:px-8 sm:pb-8 sm:pt-28 lg:px-10 lg:py-10">
          <h1 className="animate-fade-up max-w-[820px] text-[30px] sm:text-[40px] md:text-[46px] lg:max-w-[560px] lg:text-[46px] xl:max-w-[760px] xl:text-[52px] font-semibold leading-[1.15] tracking-[-0.02em] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
            Safety, Electrical, Mechanical &amp; Civil Solutions for{" "}
            <span className="text-shimmer">India&apos;s Infrastructure</span>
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

function OrbitIcon({ label }: { label: (typeof ORBIT_ICONS)[number]["label"] }) {
  switch (label) {
    case "Water":
      return (
        <svg
          className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 xl:h-7 xl:w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2.7c3.2 4 5.8 7 5.8 10.4a5.8 5.8 0 0 1-11.6 0c0-3.4 2.6-6.4 5.8-10.4z" />
          <path d="M9.4 13.4a2.7 2.7 0 0 0 2.4 2.6" opacity="0.75" />
        </svg>
      );
    case "Wind":
      return (
        <svg
          className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 xl:h-7 xl:w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 8h10.5a2.5 2.5 0 1 0-2.5-2.5" />
          <path d="M3 12h15a2.5 2.5 0 1 1-2.5 2.5" />
          <path d="M3 16h7a2.2 2.2 0 1 1-2.2 2.2" />
        </svg>
      );
    case "Lightning":
      return (
        <svg
          className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 xl:h-7 xl:w-7"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M13.2 2 4.6 13.4a.6.6 0 0 0 .5 1h5.2l-1.1 7.2a.6.6 0 0 0 1.1.4l9-11.7a.6.6 0 0 0-.5-1h-5.3l1.2-6.9a.6.6 0 0 0-1.1-.4z" />
        </svg>
      );
  }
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
