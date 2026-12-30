"use client";

import Link from "next/link";

interface WhatWeBuildSectionProps {
  onOpenInquiry: (projectType?: string) => void;
}

const SERVICE_CARDS = [
  {
    title: "Safety Solutions",
    description:
      "Scientific and technical safety consulting for factories, mines, and infrastructure projects.",
    projectType: "Safety Solutions",
    slug: "safety-solutions",
    icon: "shield",
    items: [
      "Risk assessment & management",
      "Safety training & consultancy",
      "Safety equipment supply & installation",
      "Emergency response planning",
    ],
  },
  {
    title: "Electrical Works",
    description:
      "Design, installation, and maintenance of reliable electrical systems and power distribution.",
    projectType: "Electrical Works",
    slug: "electrical-works",
    icon: "bolt",
    items: [
      "Electrical design & engineering",
      "Installation & maintenance of electrical systems",
      "Power distribution solutions",
      "Energy efficiency solutions",
    ],
  },
  {
    title: "Mechanical Services",
    description:
      "Integrated mechanical systems for industrial, commercial, and infrastructure facilities.",
    projectType: "Mechanical Services",
    slug: "mechanical-services",
    icon: "gear",
    items: [
      "HVAC systems design & installation",
      "Plumbing & piping solutions",
      "Mechanical equipment installation & maintenance",
      "Fire protection systems",
    ],
  },
  {
    title: "Civil Works",
    description:
      "Structural design, construction management, and infrastructure development from concept to completion.",
    projectType: "Civil Works",
    slug: "civil-works",
    icon: "road",
    items: [
      "Structural design & engineering",
      "Construction management",
      "Infrastructure development — roads & hydro projects",
      "Building renovation & restoration",
    ],
  },
] as const;

export function WhatWeBuildSection({ onOpenInquiry }: WhatWeBuildSectionProps) {
  return (
    <section
      id="what-we-build"
      aria-labelledby="what-we-build-heading"
      className="w-full bg-white py-8 sm:py-10"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="mb-5 sm:mb-6">
          <h2
            id="what-we-build-heading"
            data-reveal
            className="text-[28px] sm:text-[34px] lg:text-[36px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#152849]"
          >
            What we do
          </h2>
          <p className="mt-2.5 max-w-[760px] text-[14.5px] sm:text-[15.5px] text-[#5B5550]">
            Koncept Infratech Private Limited is a dynamic and innovative firm
            specializing in Safety, Electrical, Mechanical, and Civil works —
            delivering comprehensive solutions with a commitment to excellence,
            safety, and sustainability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICE_CARDS.map((card) => (
            <article
              key={card.projectType}
              data-reveal
              className="group relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#EDE1D5] bg-[#FFF9F4] p-6 sm:p-8 transition-all duration-300 hover:border-[#E2BFA2] hover:shadow-[0_14px_36px_rgba(21,40,73,0.07)]"
            >
              <div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-brand-orange shadow-sm">
                    <ServiceIcon type={card.icon} />
                  </div>
                  <div>
                    <h3 className="text-[21px] sm:text-[23px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#152849]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-[#5B5550]">
                      {card.description}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2 border-t border-[#EDE1D5] pt-4">
                  {card.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[13.5px] leading-[1.5] text-[#3B3530]"
                    >
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenInquiry(card.projectType)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E5B89B] bg-white px-5 py-2 text-[14px] font-semibold text-brand-orange transition-all duration-200 hover:border-brand-orange hover:bg-brand-orange hover:text-white active:scale-[0.98] cursor-pointer"
                >
                  <span>Discuss Requirement</span>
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
                <Link
                  href={`/services/${card.slug}`}
                  className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#152849] underline-offset-4 transition-colors hover:text-brand-orange hover:underline"
                >
                  View service details
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceIcon({ type }: { type: (typeof SERVICE_CARDS)[number]["icon"] }) {
  switch (type) {
    case "shield":
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "bolt":
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M13 2 3 14h8l-1 8 11-13h-8l1-7z" />
        </svg>
      );
    case "gear":
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2A1.7 1.7 0 0 0 4.7 8.6a1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.4 1z" />
        </svg>
      );
    case "road":
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 21 8 3h8l4 18" />
          <path d="M12 7v2M12 12v2M12 17v2" />
        </svg>
      );
  }
}
