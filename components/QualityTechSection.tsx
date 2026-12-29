export function QualityTechSection() {
  return (
    <section
      id="quality-checks"
      aria-labelledby="quality-heading"
      className="relative w-full aspect-video min-h-[420px] sm:min-h-[520px] max-h-[820px] overflow-hidden bg-[#0d0a0f]"
    >
      {/* Full-Bleed Section Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/quality-poster.jpg"
        aria-label="470+ Quality Checks powered by technology background video"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
      >
        <source src="/quality-checks.mp4" type="video/mp4" />
      </video>

      {/* Subtle Top Gradient So Title Reads Clearly Over Video */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/75 via-black/35 to-transparent"
      />

      {/* Section Heading at Top-Left With Minimal Side Padding */}
      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-10 pt-7 sm:pt-10">
        <h2
          id="quality-heading"
          data-reveal
          className="text-[26px] sm:text-[34px] lg:text-[36px] font-semibold leading-[1.2] tracking-[-0.02em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]"
        >
          470+ Quality Checks, Powered by Tech
        </h2>
      </div>
    </section>
  );
}

