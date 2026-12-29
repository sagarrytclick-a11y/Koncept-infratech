"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export const CITIES = [
  "Bengaluru",
  "Delhi NCR",
  "Mumbai",
  "Hyderabad",
  "Pune",
  "Chennai",
  "Noida",
  "Gurugram",
] as const;

export type City = (typeof CITIES)[number];

const HOME_MENU_ITEMS = [
  {
    label: "Residential Construction",
    description: "Custom homes & villas built end-to-end",
    projectType: "Residential Construction",
  },
  {
    label: "Home Interiors",
    description: "Modern modular kitchens & full interiors",
    projectType: "Home Interiors",
  },
  {
    label: "Floor Plans & Designs",
    description: "Architectural layouts tailored to your plot",
    projectType: "Floor Plans & Designs",
  },
  {
    label: "Cost Estimator",
    description: "Request a transparent BOQ & estimate",
    projectType: "Cost Estimate",
  },
] as const;

const NAV_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

interface HeaderProps {
  selectedCity: City;
  onSelectCity: (city: City) => void;
  onOpenInquiry: (projectType?: string) => void;
}

export function Header({
  selectedCity,
  onSelectCity,
  onOpenInquiry,
}: HeaderProps) {
  const [homeOpen, setHomeOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const homeRef = useRef<HTMLDivElement>(null);
  const cityRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (homeRef.current && !homeRef.current.contains(target)) {
        setHomeOpen(false);
      }
      if (cityRef.current && !cityRef.current.contains(target)) {
        setCityOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setHomeOpen(false);
        setCityOpen(false);
        setMobileOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-200 ${
        scrolled
          ? "shadow-[0_4px_20px_rgba(21,40,73,0.08)]"
          : "border-b border-neutral-100"
      }`}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-10">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-md"
          aria-label="Koncept Infratech Home"
        >
          <Image
            src="/logo-mark.png"
            alt="Koncept Infratech logo mark"
            width={46}
            height={38}
            preload
            className="h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
          />
          <div className="flex flex-col leading-none">
            <span className="text-[19px] sm:text-[20px] font-extrabold tracking-tight text-[#152849]">
              Koncept
            </span>
            <span className="text-[10.5px] font-bold tracking-[0.22em] text-[#334357] uppercase mt-0.5">
              Infratech
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-9"
        >
          <div ref={homeRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setHomeOpen((prev) => !prev);
                setCityOpen(false);
              }}
              aria-expanded={homeOpen}
              aria-haspopup="menu"
              className="nav-link flex items-center gap-1.5 text-[15px] font-medium text-[#1F242C] hover:text-brand-orange transition-colors cursor-pointer py-2"
            >
              <span>Home</span>
              <ChevronDownIcon
                className={`h-4 w-4 text-[#1F242C]/70 transition-transform duration-200 ${
                  homeOpen ? "rotate-180 text-brand-orange" : ""
                }`}
              />
            </button>

            {homeOpen && (
              <div
                role="menu"
                className="animate-fade-in absolute left-0 top-full mt-2 w-72 rounded-2xl border border-neutral-100 bg-white p-2 shadow-[0_14px_40px_rgba(21,40,73,0.12)]"
              >
                {HOME_MENU_ITEMS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setHomeOpen(false);
                      onOpenInquiry(item.projectType);
                    }}
                    className="flex w-full flex-col rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-[#FFF5EE] cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-[#152849]">
                      {item.label}
                    </span>
                    <span className="text-xs text-neutral-500 mt-0.5">
                      {item.description}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenInquiry("Commercial Construction")}
            className="nav-link text-[15px] font-medium text-[#1F242C] hover:text-brand-orange transition-colors cursor-pointer py-2"
          >
            Commercial
          </button>

          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link text-[15px] font-medium text-[#1F242C] hover:text-brand-orange transition-colors py-2 whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right: City Dropdown + CTA */}
        <div className="hidden lg:flex items-center gap-3.5 shrink-0">
          {/* City Selector Pill */}
          <div ref={cityRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setCityOpen((prev) => !prev);
                setHomeOpen(false);
              }}
              aria-expanded={cityOpen}
              aria-haspopup="listbox"
              aria-label={`Select city, currently ${selectedCity}`}
              className="flex h-[42px] min-w-[138px] items-center justify-between gap-2.5 rounded-full border border-[#D4C7BA] bg-white px-5 text-[14px] font-medium text-[#2A2520] transition-colors hover:border-[#B7A695] cursor-pointer"
            >
              <span>{selectedCity}</span>
              <ChevronDownIcon
                className={`h-4 w-4 text-[#2A2520]/70 transition-transform duration-200 ${
                  cityOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {cityOpen && (
              <ul
                role="listbox"
                aria-label="Available cities"
                className="animate-fade-in absolute right-0 top-full mt-2 w-48 rounded-2xl border border-neutral-100 bg-white p-1.5 shadow-[0_14px_40px_rgba(21,40,73,0.12)]"
              >
                {CITIES.map((city) => {
                  const isActive = city === selectedCity;
                  return (
                    <li key={city} role="option" aria-selected={isActive}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectCity(city);
                          setCityOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2 text-sm transition-colors cursor-pointer ${
                          isActive
                            ? "bg-[#FFF5EE] font-semibold text-brand-orange"
                            : "text-[#1F242C] hover:bg-neutral-50"
                        }`}
                      >
                        <span>{city}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Get in Touch Button */}
          <button
            type="button"
            onClick={() => onOpenInquiry("Residential Construction")}
            className="flex h-[42px] items-center gap-1.5 rounded-full bg-brand-orange px-6 text-[14.5px] font-semibold text-white shadow-[0_4px_14px_rgba(252,101,3,0.28)] transition-all hover:bg-brand-orange-hover hover:shadow-[0_6px_18px_rgba(252,101,3,0.34)] active:scale-[0.98] cursor-pointer whitespace-nowrap"
          >
            <span>Get in Touch</span>
            <ChevronRightIcon className="h-4 w-4 stroke-[2.2]" />
          </button>
        </div>

        {/* Mobile / Tablet Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="lg:hidden flex h-10 w-10 items-center justify-center rounded-lg text-[#152849] hover:bg-neutral-100 transition-colors cursor-pointer"
        >
          {mobileOpen ? (
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-neutral-100 bg-white px-5 pb-6 pt-4 shadow-lg">
          <div className="flex flex-col gap-1">
            <p className="px-2 pb-1 text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Services
            </p>
            {HOME_MENU_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry(item.projectType);
                }}
                className="rounded-lg px-2 py-2 text-left text-[15px] font-medium text-[#152849] hover:bg-[#FFF5EE]"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenInquiry("Commercial Construction");
              }}
              className="rounded-lg px-2 py-2 text-left text-[15px] font-medium text-[#152849] hover:bg-[#FFF5EE]"
            >
              Commercial
            </button>

            <div className="my-2 border-t border-neutral-100" />
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-2 text-[15px] font-medium text-[#152849] hover:bg-[#FFF5EE]"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mt-4 border-t border-neutral-100 pt-4">
            <label
              htmlFor="mobile-city-select"
              className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2"
            >
              City
            </label>
            <select
              id="mobile-city-select"
              value={selectedCity}
              onChange={(e) => onSelectCity(e.target.value as City)}
              className="w-full h-11 rounded-full border border-[#D4C7BA] bg-white px-4 text-sm font-medium text-[#2A2520] focus:border-brand-orange focus:outline-none"
            >
              {CITIES.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenInquiry("Residential Construction");
              }}
              className="mt-3 flex h-11 w-full items-center justify-center gap-1.5 rounded-full bg-brand-orange text-[15px] font-semibold text-white hover:bg-brand-orange-hover"
            >
              <span>Get in Touch</span>
              <ChevronRightIcon className="h-4 w-4 stroke-[2.2]" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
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
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
