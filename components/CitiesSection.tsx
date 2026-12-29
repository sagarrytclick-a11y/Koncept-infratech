"use client";

import Image from "next/image";
import { useRef } from "react";
import { CITIES, type City } from "./Header";

interface CitiesSectionProps {
  onSelectCity: (city: City) => void;
  onOpenInquiry: (projectType?: string) => void;
}

type CityCard = {
  name: string;
  mappedCity: City;
  key: "bengaluru" | "hyderabad" | "mysuru" | "chennai" | "delhi" | "faridabad";
  imageSrc?: string;
};

const CITY_CARDS: CityCard[] = [
  {
    name: "Bengaluru",
    mappedCity: "Bengaluru",
    key: "bengaluru",
    imageSrc: "https://i.pinimg.com/736x/fd/26/bf/fd26bfe88e1a7fcb13f45d42c9d4585c.jpg",
  },
  {
    name: "Hyderabad",
    mappedCity: "Hyderabad",
    key: "hyderabad",
    imageSrc: "https://i.pinimg.com/236x/0c/df/6e/0cdf6e0aca6e533c4bd420ce456c0b24.jpg",
  },
  {
    name: "Mysuru",
    mappedCity: "Bengaluru",
    key: "mysuru",
    imageSrc: "https://i.pinimg.com/736x/b6/aa/ef/b6aaef62403b701eba1968ae1c941b13.jpg",
  },
  {
    name: "Chennai",
    mappedCity: "Chennai",
    key: "chennai",
    imageSrc: "https://i.pinimg.com/736x/8c/f9/82/8cf982607e17a5598a6bd465946e3710.jpg",
  },
  {
    name: "Delhi",
    mappedCity: "Delhi NCR",
    key: "delhi",
    imageSrc: "https://i.pinimg.com/736x/4b/34/04/4b3404261f479e2e547f84c01cd32038.jpg",
  },
  {
    name: "Faridabad",
    mappedCity: "Delhi NCR",
    key: "faridabad",
    imageSrc: "https://i.pinimg.com/1200x/b9/af/75/b9af7560e2480ae1f214f6f4d166fee7.jpg",
  },
];

export function CitiesSection({
  onSelectCity,
  onOpenInquiry,
}: CitiesSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(220, el.clientWidth * 0.65);
    el.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  const handleCityClick = (mappedCity: City) => {
    if (CITIES.includes(mappedCity)) {
      onSelectCity(mappedCity);
    }
    onOpenInquiry("Residential Construction");
  };

  return (
    <section
      id="cities"
      aria-labelledby="cities-heading"
      className="w-full bg-white py-4 sm:py-5"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {/* Header Row */}
        <div className="flex items-center justify-between gap-4 mb-5 sm:mb-6">
          <h2
            id="cities-heading"
            data-reveal
            className="text-[26px] sm:text-[34px] lg:text-[36px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#152849]"
          >
            Building Better, City by City.
          </h2>

          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollTrack("prev")}
              aria-label="Previous cities"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2D6CB] bg-white text-brand-orange transition-colors hover:border-brand-orange hover:bg-[#FFF5EE] cursor-pointer"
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
              onClick={() => scrollTrack("next")}
              aria-label="Next cities"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2D6CB] bg-white text-brand-orange transition-colors hover:border-brand-orange hover:bg-[#FFF5EE] cursor-pointer"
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

        {/* City Landmark Cards */}
        <div
          ref={trackRef}
          className="grid grid-flow-col auto-cols-[calc((100%-24px)/2.3)] sm:auto-cols-[calc((100%-60px)/4)] lg:auto-cols-[calc((100%-100px)/6)] gap-4 sm:gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {CITY_CARDS.map((city) => (
            <button
              key={city.name}
              data-reveal
              type="button"
              onClick={() => handleCityClick(city.mappedCity)}
              className="group flex flex-col items-center focus:outline-none cursor-pointer"
            >
              <div className="relative flex aspect-square w-full items-end justify-center overflow-hidden rounded-[18px] border border-[#E5D7C9] bg-gradient-to-b from-[#FFFFFF] via-[#FDF9F5] to-[#F3E4D5] transition-all duration-300 group-hover:border-[#DFA882] group-hover:shadow-[0_10px_24px_rgba(21,40,73,0.07)]">
                {city.imageSrc ? (
                  <Image
                    src={city.imageSrc}
                    alt={`${city.name} landmark`}
                    fill
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 180px"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-end justify-center pt-4 px-2 pb-0">
                    <CityLandmark
                      cityKey={city.key}
                      className="h-[88%] w-full transition-transform duration-500 ease-out group-hover:scale-105 origin-bottom"
                    />
                  </div>
                )}
              </div>
              <span className="mt-3.5 inline-flex items-center gap-1 text-[14.5px] font-semibold text-brand-orange link-underline">
                <span>{city.name}</span>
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
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

type CityKey = (typeof CITY_CARDS)[number]["key"];

function CityLandmark({
  cityKey,
  className,
}: {
  cityKey: CityKey;
  className?: string;
}) {
  // Warm sepia/terracotta editorial monochrome architectural vector silhouettes
  const light = "#EAD7C5";
  const mid = "#D5B69B";
  const dark = "#B99172";
  const accent = "#9D7356";

  switch (cityKey) {
    case "bengaluru":
      // Vidhana Soudha
      return (
        <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
          <rect x="6" y="88" width="108" height="12" fill={mid} />
          <rect x="12" y="60" width="96" height="28" fill={light} />
          <rect x="12" y="57" width="96" height="4" fill={dark} />
          {/* Side Domes */}
          <path d="M18 57 Q26 42 34 57 Z" fill={mid} />
          <rect x="25" y="42" width="2" height="5" fill={accent} />
          <path d="M86 57 Q94 42 102 57 Z" fill={mid} />
          <rect x="93" y="42" width="2" height="5" fill={accent} />
          {/* Central Drum & Grand Dome */}
          <rect x="40" y="45" width="40" height="13" fill={light} stroke={dark} strokeWidth="0.6" />
          <path d="M41 45 Q60 12 79 45 Z" fill={mid} stroke={dark} strokeWidth="0.8" />
          <path d="M49 45 Q60 18 71 45" fill="none" stroke={dark} strokeWidth="0.7" />
          <circle cx="60" cy="21" r="2.2" fill={accent} />
          <line x1="60" y1="10" x2="60" y2="21" stroke={accent} strokeWidth="1.4" />
          {/* Columns */}
          {[18, 25, 32, 42, 48, 54, 60, 66, 72, 78, 88, 95, 102].map((cx) => (
            <rect key={cx} x={cx - 1.2} y="62" width="2.4" height="24" fill={dark} opacity="0.65" />
          ))}
          <rect x="46" y="76" width="28" height="12" fill={accent} opacity="0.35" />
        </svg>
      );

    case "hyderabad":
      // Charminar
      return (
        <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
          <rect x="10" y="92" width="100" height="8" fill={mid} />
          {/* Main square body */}
          <rect x="34" y="46" width="52" height="46" fill={light} stroke={dark} strokeWidth="0.7" />
          {/* Decorative upper arches */}
          <rect x="34" y="46" width="52" height="11" fill={mid} opacity="0.65" />
          {[40, 48, 56, 64, 72, 80].map((ax) => (
            <path key={ax} d={`M${ax - 2.6} 57 L${ax - 2.6} 52 Q${ax} 48 ${ax + 2.6} 52 L${ax + 2.6} 57 Z`} fill={dark} opacity="0.55" />
          ))}
          {/* Grand central arch */}
          <path d="M46 92 L46 72 Q60 56 74 72 L74 92 Z" fill={accent} opacity="0.4" />
          <path d="M51 92 L51 75 Q60 63 69 75 L69 92 Z" fill="#F8ECE0" />
          {/* 4 Iconic Minarets */}
          {[28, 84].map((mx) => (
            <g key={mx}>
              <rect x={mx} y="24" width="9" height="68" fill={mid} stroke={dark} strokeWidth="0.6" />
              <rect x={mx - 1.5} y="38" width="12" height="3" fill={dark} />
              <rect x={mx - 1.5} y="56" width="12" height="3" fill={dark} />
              <rect x={mx - 1.5} y="23" width="12" height="3" fill={dark} />
              <path d={`M${mx} 23 Q${mx + 4.5} 11 ${mx + 9} 23 Z`} fill={dark} />
              <line x1={mx + 4.5} y1="8" x2={mx + 4.5} y2="14" stroke={accent} strokeWidth="1.2" />
            </g>
          ))}
          {/* Back inner minarets */}
          {[41, 73].map((mx) => (
            <g key={mx}>
              <rect x={mx} y="30" width="6" height="16" fill={dark} opacity="0.7" />
              <path d={`M${mx} 30 Q${mx + 3} 22 ${mx + 6} 30 Z`} fill={accent} opacity="0.75" />
            </g>
          ))}
        </svg>
      );

    case "mysuru":
      // Mysore Palace
      return (
        <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
          <rect x="4" y="90" width="112" height="10" fill={mid} />
          <rect x="10" y="64" width="100" height="26" fill={light} stroke={dark} strokeWidth="0.6" />
          <rect x="26" y="48" width="68" height="16" fill={light} stroke={dark} strokeWidth="0.6" />
          {/* Grand central golden tower dome */}
          <rect x="52" y="28" width="16" height="20" fill={mid} />
          <path d="M51 28 Q60 11 69 28 Z" fill={accent} opacity="0.85" />
          <line x1="60" y1="7" x2="60" y2="15" stroke={accent} strokeWidth="1.4" />
          {/* Secondary Domes */}
          {[20, 38, 82, 100].map((dx) => (
            <g key={dx}>
              <rect x={dx - 7} y="54" width="14" height="10" fill={mid} opacity="0.8" />
              <path d={`M${dx - 8} 54 Q${dx} 39 ${dx + 8} 54 Z`} fill={dark} opacity="0.8" />
              <line x1={dx} y1="36" x2={dx} y2="42" stroke={accent} strokeWidth="1.1" />
            </g>
          ))}
          {/* Row of arches */}
          {[18, 29, 40, 51, 60, 69, 80, 91, 102].map((ax) => (
            <path key={ax} d={`M${ax - 3} 90 L${ax - 3} 76 Q${ax} 71 ${ax + 3} 76 L${ax + 3} 90 Z`} fill={dark} opacity="0.48" />
          ))}
        </svg>
      );

    case "chennai":
      // Chennai Central Clock Tower
      return (
        <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
          <rect x="6" y="90" width="108" height="10" fill={mid} />
          {/* Wide red-brick style wing */}
          <rect x="10" y="60" width="100" height="30" fill={light} stroke={dark} strokeWidth="0.6" />
          <rect x="10" y="57" width="100" height="4" fill={dark} />
          {/* Left & Right Corner Gables */}
          {[18, 90].map((gx) => (
            <g key={gx}>
              <rect x={gx} y="46" width="12" height="14" fill={mid} />
              <polygon points={`${gx - 1},46 ${gx + 6},36 ${gx + 13},46`} fill={dark} />
            </g>
          ))}
          {/* Central Clock Tower */}
          <rect x="48" y="26" width="24" height="64" fill={mid} stroke={dark} strokeWidth="0.7" />
          <polygon points="46,26 60,9 74,26" fill={accent} opacity="0.88" />
          <line x1="60" y1="4" x2="60" y2="10" stroke={accent} strokeWidth="1.3" />
          {/* Clock face */}
          <circle cx="60" cy="40" r="6" fill="#FFFFFF" stroke={accent} strokeWidth="1.2" />
          <line x1="60" y1="40" x2="60" y2="36.5" stroke={accent} strokeWidth="1.2" />
          <line x1="60" y1="40" x2="63" y2="41.5" stroke={accent} strokeWidth="1.2" />
          {/* Arcade windows */}
          {[20, 30, 40, 80, 90, 100].map((wx) => (
            <path key={wx} d={`M${wx - 3} 82 L${wx - 3} 70 Q${wx} 65 ${wx + 3} 70 L${wx + 3} 82 Z`} fill={dark} opacity="0.5" />
          ))}
          <path d="M54 90 L54 73 Q60 66 66 73 L66 90 Z" fill="#F8ECE0" />
        </svg>
      );

    case "delhi":
      // India Gate
      return (
        <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
          <rect x="6" y="92" width="108" height="8" fill={mid} />
          {/* Outer monument frame */}
          <rect x="26" y="22" width="68" height="70" fill={light} stroke={dark} strokeWidth="0.8" />
          {/* Stepped Cornice Crown */}
          <rect x="22" y="20" width="76" height="5" fill={mid} />
          <rect x="28" y="15" width="64" height="5" fill={dark} opacity="0.8" />
          <rect x="38" y="11" width="44" height="4" fill={accent} opacity="0.7" />
          {/* Side inset piers */}
          <rect x="31" y="32" width="12" height="54" fill={mid} opacity="0.5" />
          <rect x="77" y="32" width="12" height="54" fill={mid} opacity="0.5" />
          {/* Main Central Arch */}
          <path d="M46 92 L46 56 Q60 36 74 56 L74 92 Z" fill={accent} opacity="0.28" />
          <path d="M49 92 L49 58 Q60 41 71 58 L71 92 Z" fill="#F9EFE4" />
          {/* Small inner side archways */}
          <path d="M14 92 L14 70 Q20 62 26 70 L26 92 Z" fill={mid} opacity="0.55" />
          <path d="M94 92 L94 70 Q100 62 106 70 L106 92 Z" fill={mid} opacity="0.55" />
        </svg>
      );

    case "faridabad":
      // Surajkund Amphitheater Steps & Lake
      return (
        <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
          {/* Horizon trees silhouette */}
          <path d="M8 58 Q18 44 28 56 Q38 40 50 54 Q62 42 74 54 Q88 38 102 52 Q110 46 116 58 L116 64 L8 64 Z" fill={light} />
          {/* Curved Surajkund Stepped Sandstone Tiers */}
          <path d="M4 60 Q60 42 116 60 L116 98 L4 98 Z" fill={mid} />
          <path d="M6 67 Q60 50 114 67" fill="none" stroke={dark} strokeWidth="2.2" opacity="0.65" />
          <path d="M8 74 Q60 58 112 74" fill="none" stroke={dark} strokeWidth="2.2" opacity="0.6" />
          <path d="M12 81 Q60 66 108 81" fill="none" stroke={dark} strokeWidth="2.2" opacity="0.55" />
          {/* Calm Lake Oval */}
          <ellipse cx="60" cy="86" rx="44" ry="11" fill="#F8EFE6" stroke={dark} strokeWidth="1" />
          {/* Subtle water ripples */}
          <line x1="36" y1="85" x2="54" y2="85" stroke={mid} strokeWidth="1.2" strokeLinecap="round" />
          <line x1="62" y1="88" x2="86" y2="88" stroke={mid} strokeWidth="1.2" strokeLinecap="round" />
          <line x1="48" y1="91" x2="72" y2="91" stroke={mid} strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
  }
}
