"use client";

import Image from "next/image";

interface WhatWeBuildSectionProps {
  onOpenInquiry: (projectType?: string) => void;
}

const SERVICE_CARDS = [
  {
    titleLines: ["Home", "Construction"],
    description:
      "Duplex homes, independent houses & villas designed and built end to end.",
    projectType: "Residential Construction",
    imageSrc: "/home-construction.png",
    imageAlt: "Modern two-story duplex home architectural render",
    imgWidth: 720,
    imgHeight: 393,
    imageClass:
      "right-0 sm:right-3 bottom-0 w-[170px] min-[420px]:w-[230px] sm:w-[300px] lg:w-[290px] xl:w-[310px] h-auto object-contain object-bottom",
  },
  {
    titleLines: ["Commercial", "Construction"],
    description:
      "Offices, schools, hotels, retail spaces delivered at scale on time.",
    projectType: "Commercial Construction",
    imageSrc: "/commercial-construction.png",
    imageAlt: "Modern multi-story commercial building architectural render",
    imgWidth: 720,
    imgHeight: 738,
    imageClass:
      "right-1 sm:right-3 bottom-0 w-[160px] min-[420px]:w-[210px] sm:w-[255px] lg:w-[255px] xl:w-[270px] h-auto max-h-[296px] object-contain object-bottom",
  },
] as const;

export function WhatWeBuildSection({ onOpenInquiry }: WhatWeBuildSectionProps) {
  return (
    <section
      id="what-we-build"
      aria-labelledby="what-we-build-heading"
      className="w-full bg-white py-5 sm:py-6"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <h2
          id="what-we-build-heading"
          data-reveal
          className="text-[28px] sm:text-[34px] lg:text-[36px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#152849] mb-5 sm:mb-6"
        >
          What we build
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SERVICE_CARDS.map((card) => (
            <article
              key={card.projectType}
              data-reveal
              className="group relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#EDE1D5] bg-[#FFF9F4] min-h-[300px] sm:min-h-[324px] transition-all duration-300 hover:border-[#E2BFA2] hover:shadow-[0_14px_36px_rgba(21,40,73,0.07)]"
            >
              {/* Left Content Column */}
              <div className="relative z-10 flex h-full max-w-[62%] sm:max-w-[52%] flex-col justify-between p-5 sm:p-9 lg:p-10">
                <div>
                  <h3 className="text-[22px] sm:text-[24px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#152849]">
                    {card.titleLines[0]}
                    <br />
                    {card.titleLines[1]}
                  </h3>
                  <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.6] text-[#5B5550]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(card.projectType)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E5B89B] bg-white px-5 py-2 text-[14px] font-semibold text-brand-orange transition-all duration-200 hover:border-brand-orange hover:bg-brand-orange hover:text-white active:scale-[0.98] cursor-pointer"
                  >
                    <span>Explore</span>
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
                </div>
              </div>

              {/* Right Cutout Building Render */}
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                width={card.imgWidth}
                height={card.imgHeight}
                className={`pointer-events-none select-none absolute transition-transform duration-500 ease-out group-hover:scale-[1.03] origin-bottom ${card.imageClass}`}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
