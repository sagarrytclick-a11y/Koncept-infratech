"use client";

import Image from "next/image";
import { useRef } from "react";

interface ProjectsSectionProps {
  onOpenInquiry: (projectType?: string) => void;
}

const PROJECTS = [
  {
    id: "KI135074",
    category: "RESIDENTIAL",
    title: "Harini",
    specs: "2915 Sqft | Classic Package",
    city: "Bengaluru",
    imageSrc: "https://i.pinimg.com/736x/fa/dc/de/fadcdedd1176da45a945cb2a557e059f.jpg",
    imageAlt: "Modern three-story white residential house in Bengaluru",
    projectType: "Residential Construction",
  },
  {
    id: "KI929245",
    category: "COMMERCIAL",
    title: "IB World School",
    specs: "1 Lakh Sqft",
    city: "Bengaluru",
    imageSrc: "https://i.pinimg.com/736x/9e/f6/74/9ef6744e1a9fe2635b66b1821ed012a6.jpg",
    imageAlt: "Modern curved glass commercial international school building",
    projectType: "Commercial Construction",
  },
  {
    id: "KI342379",
    category: "COMMERCIAL",
    title: "Gururaj Plaza",
    specs: "8,400 Sqft | Turnkey",
    city: "Hyderabad",
    imageSrc: "https://i.pinimg.com/736x/74/f0/e7/74f0e726c6d81548305f5c0ede55bf2d.jpg",
    imageAlt: "Five-story beige and terracotta stone commercial building",
    projectType: "Commercial Construction",
  },
  {
    id: "KI518204",
    category: "COMMERCIAL",
    title: "Apex Business Hub",
    specs: "65,000 Sqft | Turnkey",
    city: "Delhi NCR",
    imageSrc: "https://i.pinimg.com/1200x/f8/99/57/f8995708766e91b4fad5078e739b6082.jpg",
    imageAlt: "Modern five-story glass and terracotta office building",
    projectType: "Commercial Construction",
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
      id="projects"
      aria-labelledby="projects-heading"
      className="w-full bg-white py-4 sm:py-5"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {/* Header Row */}
        <div className="flex items-start justify-between gap-4 mb-5 sm:mb-6">
          <div>
            <h2
              id="projects-heading"
              data-reveal
              className="text-[26px] sm:text-[34px] lg:text-[36px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#152849]"
            >
              Trusted for 3,000+ Construction Projects
            </h2>
            <p className="mt-2.5 text-[14.5px] sm:text-[15.5px] text-[#5B5550]">
              10,000+ Homes, 1,000 Office Spaces, 50 Schools and many more
              delivered across India
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2.5 shrink-0 pt-1">
            <button
              type="button"
              onClick={() => scrollTrack("prev")}
              aria-label="Previous projects"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2D6CB] bg-white text-brand-orange transition-colors hover:border-brand-orange hover:bg-[#FFF5EE] cursor-pointer"
            >
              <ChevronLeftIcon className="h-4 w-4 stroke-[2.2]" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack("next")}
              aria-label="Next projects"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2D6CB] bg-white text-brand-orange transition-colors hover:border-brand-orange hover:bg-[#FFF5EE] cursor-pointer"
            >
              <ChevronRightIcon className="h-4 w-4 stroke-[2.2]" />
            </button>
          </div>
        </div>

        {/* Scrollable Project Cards */}
        <div
          ref={trackRef}
          className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              data-reveal
              onClick={() => onOpenInquiry(project.projectType)}
              className="group relative snap-start shrink-0 w-[82%] sm:w-[46%] lg:w-[calc((100%-48px)/3)] aspect-[3/4] min-h-[380px] sm:min-h-[430px] overflow-hidden rounded-[20px] bg-neutral-900 cursor-pointer"
            >
              <Image
                src={project.imageSrc}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 640px) 82vw, (max-width: 1024px) 46vw, 370px"
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />

              {/* Bottom Readability Gradient */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/88 via-black/22 to-transparent"
              />

              {/* Top Category Pill */}
              <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1 text-[11px] font-bold tracking-[0.06em] text-[#152849] shadow-sm">
                {project.category}
              </span>

              {/* Bottom Content */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                <h3 className="text-[21px] sm:text-[23px] font-semibold leading-tight">
                  {project.title}
                </h3>
                <p className="mt-1 text-[14px] text-white/90">{project.specs}</p>

                <div className="mt-3.5 flex items-center justify-between text-[13px] text-white/90">
                  <span className="inline-flex items-center gap-1.5">
                    <svg
                      className="h-4 w-4 text-brand-orange shrink-0"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                    </svg>
                    <span>{project.city}</span>
                  </span>
                  <span className="font-medium tracking-wide text-white/80">
                    {project.id}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-6 sm:mt-7 flex justify-center">
          <button
            type="button"
            onClick={() => onOpenInquiry("Residential Construction")}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E5B89B] bg-white px-7 py-2.5 text-[14.5px] font-semibold text-brand-orange transition-all hover:border-brand-orange hover:bg-brand-orange hover:text-white active:scale-[0.98] cursor-pointer"
          >
            <span>See More Projects</span>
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
