"use client";

interface WhySectionProps {
  onOpenInquiry: (projectType?: string) => void;
}

const PROMISES = [
  {
    eyebrow: "ZERO DELAY POLICY",
    highlight: "3,000+ projects handed over",
    rest: "on the date we promised",
    linkLabel: "Zero delay policy",
    projectType: "Residential Construction",
    icon: "calendar",
  },
  {
    eyebrow: "QUALITY ASSURANCE",
    highlight: "470+ quality checks per floor,",
    rest: "verified before payment",
    linkLabel: "Quality process",
    projectType: "Residential Construction",
    icon: "checks",
  },
  {
    eyebrow: "MONEY SAFETY",
    highlight: "100% of every payment protected",
    rest: "until the milestone clears",
    linkLabel: "Payment safety",
    projectType: "Residential Construction",
    icon: "lock",
  },
  {
    eyebrow: "TRANSPARENCY",
    highlight: "Zero Cost Overruns.",
    rest: "See Every Cost Transparently.",
    linkLabel: "Cost tracking",
    projectType: "Cost Estimate",
    icon: "rupee",
  },
] as const;

export function WhySection({ onOpenInquiry }: WhySectionProps) {
  return (
    <section
      id="why-koncept"
      aria-labelledby="why-heading"
      className="w-full bg-white pt-8 pb-4 sm:pt-9 sm:pb-5"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="mb-5 sm:mb-6">
          <h2
            id="why-heading"
            data-reveal
            className="text-[28px] sm:text-[34px] lg:text-[38px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#152849]"
          >
            Why Koncept Infratech
          </h2>
          <p className="mt-2.5 text-[14.5px] sm:text-[15.5px] text-[#5B5550]">
            Clear promises that protect a ₹80 lakh home and a ₹26 Cr commercial
            complex alike.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {PROMISES.map((item) => (
            <article
              key={item.eyebrow}
              data-reveal
              className="group flex flex-col justify-between rounded-[20px] border border-[#EDE1D5] bg-[#FFF9F4] p-7 sm:p-9 min-h-[225px] transition-all duration-300 hover:border-[#E2BFA2] hover:shadow-[0_12px_32px_rgba(21,40,73,0.06)]"
            >
              <div>
                <div className="text-brand-orange mb-5">
                  <PromiseIcon type={item.icon} />
                </div>

                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#3B3530]">
                  {item.eyebrow}
                </p>

                <h3 className="mt-2.5 text-[20px] sm:text-[22px] font-medium leading-[1.35] tracking-[-0.015em] text-[#6B645E]">
                  <span className="font-semibold text-[#152849]">
                    {item.highlight}
                  </span>{" "}
                  {item.rest}
                </h3>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onOpenInquiry(item.projectType)}
                  className="inline-flex items-center gap-1 text-[14px] font-semibold text-brand-orange link-underline cursor-pointer"
                >
                  <span>{item.linkLabel}</span>
                  <svg
                    className="h-3.5 w-3.5 stroke-[2.4] transition-transform duration-200 group-hover:translate-x-0.5"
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
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PromiseIcon({
  type,
}: {
  type: (typeof PROMISES)[number]["icon"];
}) {
  switch (type) {
    case "calendar":
      return (
        <svg
          className="h-7 w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="17" rx="2.5" />
          <path d="M16 2v4M8 2v4M3 10h18" />
          <path d="m14 16 2 2 4-4" />
        </svg>
      );
    case "checks":
      return (
        <svg
          className="h-7 w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 7h7M3 15h7" />
          <path d="m14 7 2 2 5-5" />
          <path d="m14 15 2 2 5-5" />
        </svg>
      );
    case "lock":
      return (
        <svg
          className="h-7 w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="4" y="10" width="16" height="11" rx="2.5" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3" />
          <circle cx="12" cy="15.5" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case "rupee":
      return (
        <svg
          className="h-7 w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 4h12M6 9h12M6 13l8 7M9 4a5 5 0 0 1 0 9H6" />
        </svg>
      );
  }
}
