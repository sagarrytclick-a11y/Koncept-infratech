"use client";

import { useState } from "react";

interface TrustedSectionProps {
  onOpenInquiry: (projectType?: string) => void;
}

const HEADLINES = [
  {
    bold: "Koncept Infratech expands turnkey capabilities",
    rest: "across residential villas and commercial spaces in India",
  },
  {
    bold: "Tech-driven site monitoring & stage checks",
    rest: "bring full cost transparency to every homeowner",
  },
  {
    bold: "Dedicated engineering teams on every plot",
    rest: "ensuring structural strength and timely handovers",
  },
] as const;

const RECOGNITION_BADGES = [
  { title: "ISO-Grade", sub: "Quality Focus" },
  { title: "On-Time", sub: "Delivery" },
  { title: "Transparent", sub: "Pricing" },
] as const;

const PARTNER_LABELS = ["NBFC", "Home Loan", "Escrow", "Bank", "Structuring", "Finance"] as const;

export function TrustedSection({ onOpenInquiry }: TrustedSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeHeadline = HEADLINES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HEADLINES.length) % HEADLINES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HEADLINES.length);
  };

  return (
    <section
      id="trusted"
      aria-labelledby="trusted-heading"
      className="w-full bg-white py-4 sm:py-5"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <h2
          id="trusted-heading"
          data-reveal
          className="text-[28px] sm:text-[34px] lg:text-[36px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#152849] mb-5 sm:mb-6"
        >
          Trusted &amp; Recognized
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* Left: Making Headlines Carousel Card */}
          <div
            data-reveal
            className="lg:col-span-7 flex flex-col justify-between rounded-[20px] border border-[#E7DCD2] bg-white p-7 sm:p-9 min-h-[220px]"
          >
            <div>
              <p className="text-[13.5px] font-medium text-[#5B5550]">
                Making Headlines
              </p>
              <h3 className="mt-4 text-[21px] sm:text-[24px] font-medium leading-[1.35] tracking-[-0.015em] text-[#6B645E]">
                <span className="font-semibold text-[#152849]">
                  {activeHeadline.bold}
                </span>{" "}
                {activeHeadline.rest}
              </h3>
            </div>

            <div className="mt-8 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onOpenInquiry("Residential Construction")}
                className="inline-flex items-center gap-1 text-[14px] font-semibold text-brand-orange link-underline cursor-pointer"
              >
                <span>Read More</span>
                <svg
                  className="h-3.5 w-3.5 stroke-[2.4]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous headline"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2D6CB] bg-white text-brand-orange transition-colors hover:border-brand-orange hover:bg-[#FFF5EE] cursor-pointer"
                >
                  <svg
                    className="h-4 w-4 stroke-[2.2]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next headline"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2D6CB] bg-white text-brand-orange transition-colors hover:border-brand-orange hover:bg-[#FFF5EE] cursor-pointer"
                >
                  <svg
                    className="h-4 w-4 stroke-[2.2]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Standards Wreaths + Finance Partners */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div className="rounded-[20px] border border-[#E7DCD2] bg-white p-6 sm:p-7">
              <p className="text-[15.5px] font-medium text-[#152849] mb-5">
                Built for Excellence
              </p>

              <div className="grid grid-cols-3 gap-3 items-center text-center">
                {RECOGNITION_BADGES.map((badge) => (
                  <div
                    key={badge.title}
                    className="flex flex-col items-center justify-center"
                  >
                    <div className="flex items-center justify-center gap-1">
                      <MiniLaurel className="h-9 w-3.5 text-[#E5B319] shrink-0" />
                      <div className="leading-[1.15]">
                        <p className="text-[10px] sm:text-[11px] font-bold text-[#152849]">
                          {badge.title}
                        </p>
                      </div>
                      <MiniLaurel className="h-9 w-3.5 -scale-x-100 text-[#E5B319] shrink-0" />
                    </div>
                    <p className="mt-2 text-[11px] font-medium text-[#5B5550]">
                      {badge.sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 px-1">
              <span className="text-[13px] font-medium text-[#5B5550] whitespace-nowrap">
                Our Finance Partners
              </span>
              <span className="hidden sm:block h-px flex-1 bg-[#E7DCD2]" />
              <div className="flex items-center gap-2">
                {PARTNER_LABELS.map((label, idx) => {
                  const bgColors = [
                    "bg-[#152849]",
                    "bg-[#FC6503]",
                    "bg-[#2563EB]",
                    "bg-[#0F766E]",
                    "bg-[#B91C1C]",
                    "bg-[#7C3AED]",
                  ];
                  return (
                    <span
                      key={label}
                      title={`${label} Partner`}
                      className={`flex h-6 w-6 items-center justify-center rounded-md text-[8px] font-bold text-white ${bgColors[idx]}`}
                    >
                      {label.slice(0, 2).toUpperCase()}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MiniLaurel({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 22 60"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        d="M17 55C8 46 4 34 5 22C6 13 10 7 16 3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <ellipse cx="11" cy="48" rx="4.2" ry="2" transform="rotate(-38 11 48)" />
      <ellipse cx="6.5" cy="39" rx="4.4" ry="2" transform="rotate(-18 6.5 39)" />
      <ellipse cx="5" cy="29" rx="4.4" ry="2" transform="rotate(2 5 29)" />
      <ellipse cx="7" cy="19" rx="4" ry="1.9" transform="rotate(24 7 19)" />
      <ellipse cx="11.5" cy="10" rx="3.6" ry="1.8" transform="rotate(42 11.5 10)" />
    </svg>
  );
}
