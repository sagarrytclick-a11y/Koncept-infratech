"use client";

import { useRef } from "react";

interface ProjectsSectionProps {
  onOpenInquiry: (projectType?: string) => void;
}

const FIRE_SAFETY_ITEMS = [
  {
    id: "01",
    title: "Fire Hazard Identification",
    description:
      "Systematic site surveys to identify fire risks, ignition sources, and high-risk zones before they become incidents.",
  },
  {
    id: "02",
    title: "Fire Detection and Alarm System",
    description:
      "Design and installation of reliable detection, alarm, and notification systems for early warning and safe evacuation.",
  },
  {
    id: "03",
    title: "Fire Fighting System",
    description:
      "Hydrant networks, sprinklers, pumps, and fire fighting infrastructure engineered to applicable safety standards.",
  },
  {
    id: "04",
    title: "Gas Suppression System",
    description:
      "Clean agent and gas-based suppression solutions for critical rooms, control panels, and sensitive equipment areas.",
  },
  {
    id: "05",
    title: "Fire Extinguisher",
    description:
      "Selection, supply, installation, and maintenance of appropriate extinguishers across every risk category.",
  },
  {
    id: "06",
    title: "Emergency Management",
    description:
      "Emergency response planning, evacuation procedures, drills, and preparedness frameworks for your workforce.",
  },
  {
    id: "07",
    title: "Passive Fire Protection",
    description:
      "Fire-rated doors, compartmentation, and passive protection measures that contain fire and smoke spread.",
  },
  {
    id: "08",
    title: "Life Safety System",
    description:
      "Integrated life safety planning covering egress routes, signage, lighting, and occupant safety systems.",
  },
] as const;

export function ProjectsSection({ onOpenInquiry }: ProjectsSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(300, el.clientWidth * 0.72);
    el.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="fire-safety"
      aria-labelledby="fire-safety-heading"
      className="w-full bg-white py-8 sm:py-10"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {/* Header Row */}
        <div className="flex items-start justify-between gap-4 mb-5 sm:mb-6">
          <div>
            <h2
              id="fire-safety-heading"
              data-reveal
              className="text-[26px] sm:text-[34px] lg:text-[36px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#152849]"
            >
              Fire Safety Management — Scope of Work
            </h2>
            <p className="mt-2.5 max-w-[680px] text-[14.5px] sm:text-[15.5px] text-[#5B5550]">
              End-to-end fire safety coverage — from hazard identification and
              system design to emergency preparedness and life safety.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2.5 shrink-0 pt-1">
            <button
              type="button"
              onClick={() => scrollTrack("prev")}
              aria-label="Previous fire safety services"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2D6CB] bg-white text-brand-orange transition-colors hover:border-brand-orange hover:bg-[#FFF5EE] cursor-pointer"
            >
              <ChevronLeftIcon className="h-4 w-4 stroke-[2.2]" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack("next")}
              aria-label="Next fire safety services"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2D6CB] bg-white text-brand-orange transition-colors hover:border-brand-orange hover:bg-[#FFF5EE] cursor-pointer"
            >
              <ChevronRightIcon className="h-4 w-4 stroke-[2.2]" />
            </button>
          </div>
        </div>

        {/* Scrollable Fire Safety Scope Cards */}
        <div
          ref={trackRef}
          className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {FIRE_SAFETY_ITEMS.map((item) => (
            <article
              key={item.id}
              data-reveal
              onClick={() => onOpenInquiry("Fire Safety Management")}
              className="group relative snap-start shrink-0 w-[82%] sm:w-[46%] lg:w-[calc((100%-48px)/3)] min-h-[280px] sm:min-h-[300px] overflow-hidden rounded-[20px] bg-gradient-to-br from-[#152849] via-[#1b3a66] to-[#0d1b33] p-6 sm:p-7 text-white cursor-pointer transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="text-[12px] font-bold tracking-[0.16em] text-brand-gold">
                FIRE SAFETY · {item.id}
              </span>
              <h3 className="mt-4 text-[21px] sm:text-[23px] font-semibold leading-tight">
                {item.title}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.65] text-white/75">
                {item.description}
              </p>

              <div className="absolute bottom-6 right-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/80 transition-colors group-hover:border-brand-orange group-hover:bg-brand-orange">
                <ChevronRightIcon className="h-4 w-4 stroke-[2.2]" />
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-6 sm:mt-7 flex justify-center">
          <button
            type="button"
            onClick={() => onOpenInquiry("Fire Safety Management")}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E5B89B] bg-white px-7 py-2.5 text-[14.5px] font-semibold text-brand-orange transition-all hover:border-brand-orange hover:bg-brand-orange hover:text-white active:scale-[0.98] cursor-pointer"
          >
            <span>Request Fire Safety Assessment</span>
            <ChevronRightIcon className="h-3.5 w-3.5 stroke-[2.4]" />
          </button>
        </div>
      </div>
    </section>
  );
}

function ChevronLeftIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
