const EQUIPMENT = [
  "Leak Tester",
  "Radiography Camera",
  "Visual Detectors",
  "Ultrasonic Flaw Detector",
  "Digital Hardness Tester",
  "Ultrasonic Thickness Gauge",
  "Magnetic Particle Tester",
  "Temperature Recorder",
  "Temperature Control Panel",
] as const;

export function QualityTechSection() {
  return (
    <section
      id="quality-checks"
      aria-labelledby="quality-heading"
      className="relative flex min-h-[500px] w-full flex-col justify-between overflow-hidden bg-[#0d0a0f] py-7 sm:min-h-[560px] sm:py-10 lg:min-h-[640px]"
    >
      {/* Full-Bleed Section Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/quality-poster.jpg"
        aria-label="Quality control and industrial audit background video"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
      >
        <source src="/quality-checks.mp4" type="video/mp4" />
      </video>

      {/* Overlays for Readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-black/80 via-black/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/85 via-black/40 to-transparent"
      />

      {/* Section Heading at Top-Left */}
      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-10">
        <h2
          id="quality-heading"
          data-reveal
          className="max-w-[760px] text-[26px] font-semibold leading-[1.2] tracking-[-0.02em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)] sm:text-[34px] lg:text-[36px]"
        >
          Quality Control &amp; Audit, Powered by Expertise
        </h2>
        <p
          data-reveal
          className="mt-3 max-w-[640px] text-[14px] leading-[1.6] text-white/85 drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)] sm:text-[15.5px]"
        >
          Our primary focus remains on infrastructure projects and industrial
          safety, including audits — backed by a dedicated in-house equipment
          suite.
        </p>
      </div>

      {/* Equipment Chips at Bottom-Left */}
      <div className="relative z-10 mt-12 w-full px-4 pb-1 sm:mt-16 sm:px-8 lg:px-10">
        <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white/70">
          Our Equipment
        </p>
        <div className="flex flex-wrap gap-2">
          {EQUIPMENT.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-[11.5px] font-medium text-white/90 backdrop-blur-sm sm:text-[12.5px]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
