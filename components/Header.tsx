"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { INDUSTRIES } from "@/lib/industries";
import { SERVICE_OPTIONS } from "@/lib/services";
import { CONTACT_CONFIG } from "@/lib/contact-config";

const ABOUT_LINKS = [
  { label: "Who We Are", href: "/about#who-we-are" },
  { label: "Vision & Mission", href: "/about#vision-mission" },
  { label: "Core Values", href: "/about#core-values" },
  { label: "Our Experts", href: "/about#our-experts" },
  { label: "How We Work", href: "/about#how-we-work" },
] as const;

const NAV_LINKS = [
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

const REGISTERED_OFFICE =
  "Pandey Niwas, Near Bablu Petroleum, Banjari, Gopalganj, Bihar – 841428";

type MenuKey = "about" | "services" | "industries";

interface HeaderProps {
  onOpenInquiry: (projectType?: string) => void;
}

export function Header({ onOpenInquiry }: HeaderProps) {
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMenuOnHover = (menu: MenuKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(menu);
  };

  const closeMenuOnHover = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 140);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (navRef.current && !navRef.current.contains(target)) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const toggleMenu = (menu: MenuKey) => {
    setOpenMenu((current) => (current === menu ? null : menu));
  };

  return (
    <>
      {/* Top Information Strip */}
      <div className="w-full bg-[#152849] text-white">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-3 px-4 py-2 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] font-semibold text-white/90 sm:text-[13.5px]">
            <a
              href={`tel:${CONTACT_CONFIG.phone}`}
              className="flex items-center gap-1.5 transition-colors hover:text-brand-gold"
            >
              <PhoneIcon className="h-4 w-4 text-brand-orange" />
              <span className="whitespace-nowrap">
                {CONTACT_CONFIG.phoneDisplay}
              </span>
            </a>
            <a
              href={`mailto:${CONTACT_CONFIG.email}`}
              className="flex items-center gap-1.5 transition-colors hover:text-brand-gold"
            >
              <MailIcon className="h-4 w-4 text-brand-orange" />
              <span className="break-all">{CONTACT_CONFIG.email}</span>
            </a>
          </div>

          <div className="hidden min-w-0 items-center gap-1.5 text-[13.5px] font-semibold text-white/80 lg:flex">
            <PinIcon className="h-4 w-4 shrink-0 text-brand-orange" />
            <span className="truncate">{REGISTERED_OFFICE}</span>
          </div>
        </div>
      </div>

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
            className="flex items-center shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-md"
            aria-label="Koncept Infratech Home"
          >
            <Image
              src="/logo.png"
              alt="Koncept Infratech logo"
              width={828}
              height={1006}
              priority
              className="h-[64px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            ref={navRef}
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
          >
            {/* About Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => openMenuOnHover("about")}
              onMouseLeave={closeMenuOnHover}
            >
              <button
                type="button"
                onClick={() => toggleMenu("about")}
                aria-expanded={openMenu === "about"}
                aria-haspopup="menu"
                className={`nav-pill flex items-center gap-1.5 text-[15.5px] font-semibold cursor-pointer py-2 ${
                  openMenu === "about" ? "is-active" : ""
                }`}
              >
                <span>About</span>
                <ChevronDownIcon
                  className={`h-4 w-4 text-current opacity-70 transition-transform duration-200 ${
                    openMenu === "about" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "about" && (
                <div
                  role="menu"
                  className="animate-fade-in absolute left-0 top-full mt-2 w-64 rounded-2xl border border-neutral-100 bg-white p-2 shadow-[0_14px_40px_rgba(21,40,73,0.12)]"
                >
                  {ABOUT_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      role="menuitem"
                      onClick={() => setOpenMenu(null)}
                      className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-[#152849] transition-colors hover:bg-brand-orange hover:text-white"
                    >
                      <span>{link.label}</span>
                      <ChevronRightIcon className="h-3.5 w-3.5 opacity-60" />
                    </Link>
                  ))}
                  <div className="mt-1 border-t border-neutral-100 pt-1">
                    <Link
                      href="/about"
                      role="menuitem"
                      onClick={() => setOpenMenu(null)}
                      className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-brand-orange transition-colors hover:bg-brand-orange hover:text-white"
                    >
                      <span>About Koncept Infratech</span>
                      <ChevronRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => openMenuOnHover("services")}
              onMouseLeave={closeMenuOnHover}
            >
              <button
                type="button"
                onClick={() => toggleMenu("services")}
                aria-expanded={openMenu === "services"}
                aria-haspopup="menu"
                className={`nav-pill flex items-center gap-1.5 text-[15.5px] font-semibold cursor-pointer py-2 ${
                  openMenu === "services" ? "is-active" : ""
                }`}
              >
                <span>Services</span>
                <ChevronDownIcon
                  className={`h-4 w-4 text-current opacity-70 transition-transform duration-200 ${
                    openMenu === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "services" && (
                <div
                  role="menu"
                  className="animate-fade-in absolute left-0 top-full mt-2 w-80 rounded-2xl border border-neutral-100 bg-white p-2 shadow-[0_14px_40px_rgba(21,40,73,0.12)]"
                >
                  {SERVICE_OPTIONS.map((service) => (
                    <Link
                      key={service.label}
                      href={`/services/${service.slug}`}
                      role="menuitem"
                      onClick={() => setOpenMenu(null)}
                      className="group flex w-full flex-col rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-brand-orange cursor-pointer"
                    >
                      <span className="text-sm font-semibold text-[#152849] group-hover:text-white">
                        {service.label}
                      </span>
                      <span className="mt-0.5 text-xs text-neutral-500 group-hover:text-white/85">
                        {service.description}
                      </span>
                    </Link>
                  ))}
                  <div className="mt-1 border-t border-neutral-100 pt-1">
                    <Link
                      href="/services"
                      role="menuitem"
                      onClick={() => setOpenMenu(null)}
                      className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-brand-orange transition-colors hover:bg-brand-orange hover:text-white"
                    >
                      <span>View All Services</span>
                      <ChevronRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Industries Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => openMenuOnHover("industries")}
              onMouseLeave={closeMenuOnHover}
            >
              <button
                type="button"
                onClick={() => toggleMenu("industries")}
                aria-expanded={openMenu === "industries"}
                aria-haspopup="menu"
                className={`nav-pill flex items-center gap-1.5 text-[15.5px] font-semibold cursor-pointer py-2 ${
                  openMenu === "industries" ? "is-active" : ""
                }`}
              >
                <span>Industries</span>
                <ChevronDownIcon
                  className={`h-4 w-4 text-current opacity-70 transition-transform duration-200 ${
                    openMenu === "industries" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "industries" && (
                <div
                  role="menu"
                  className="animate-fade-in absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[460px] rounded-2xl border border-neutral-100 bg-white p-2 shadow-[0_14px_40px_rgba(21,40,73,0.12)]"
                >
                  <div className="grid grid-cols-2 gap-0.5">
                    {INDUSTRIES.map((industry) => (
                      <Link
                        key={industry.slug}
                        href={`/industries/${industry.slug}`}
                        role="menuitem"
                        onClick={() => setOpenMenu(null)}
                        className="rounded-xl px-3.5 py-2 text-left text-[13.5px] font-medium text-[#152849] transition-colors hover:bg-brand-orange hover:text-white"
                      >
                        {industry.name}
                      </Link>
                    ))}
                  </div>
                  <div className="mt-1 border-t border-neutral-100 pt-1">
                    <Link
                      href="/industries"
                      role="menuitem"
                      onClick={() => setOpenMenu(null)}
                      className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-brand-orange transition-colors hover:bg-brand-orange hover:text-white"
                    >
                      <span>Explore All Industries</span>
                      <ChevronRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-pill text-[15.5px] font-semibold py-2 whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right: Phone + CTA */}
          <div className="hidden lg:flex items-center gap-3.5 shrink-0">
            <a
              href={`tel:${CONTACT_CONFIG.phone}`}
              className="hidden xl:flex items-center gap-2 text-[15.5px] font-bold text-[#152849] hover:text-brand-orange transition-colors whitespace-nowrap"
            >
              <PhoneIcon className="h-[18px] w-[18px] text-brand-orange" />
              <span>{CONTACT_CONFIG.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenInquiry("Safety Solutions")}
              className="flex h-[42px] items-center gap-1.5 rounded-full bg-brand-orange px-6 text-[15px] font-bold text-white shadow-[0_4px_14px_rgba(252,101,3,0.28)] transition-all hover:bg-brand-orange-hover hover:shadow-[0_6px_18px_rgba(252,101,3,0.34)] active:scale-[0.98] cursor-pointer whitespace-nowrap"
            >
              <span>Get a Quote</span>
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
          <div className="lg:hidden max-h-[calc(100svh-72px)] overflow-y-auto border-t border-neutral-100 bg-white px-5 pb-6 pt-4 shadow-lg">
            <div className="flex flex-col gap-1">
              <p className="px-2 pb-1 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                About
              </p>
              {ABOUT_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-2 py-2 text-[15px] font-medium text-[#152849] hover:bg-[#FFF5EE]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-2 text-[15px] font-semibold text-brand-orange hover:bg-[#FFF5EE]"
              >
                About Koncept Infratech
              </Link>

              <div className="my-2 border-t border-neutral-100" />

              <p className="px-2 pb-1 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Services
              </p>
              {SERVICE_OPTIONS.map((service) => (
                <Link
                  key={service.label}
                  href={`/services/${service.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-2 py-2 text-left text-[15px] font-medium text-[#152849] hover:bg-[#FFF5EE]"
                >
                  {service.label}
                </Link>
              ))}
              <Link
                href="/services"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-2 text-[15px] font-semibold text-brand-orange hover:bg-[#FFF5EE]"
              >
                View All Services
              </Link>

              <div className="my-2 border-t border-neutral-100" />

              <p className="px-2 pb-1 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Industries
              </p>
              <div className="grid grid-cols-2 gap-x-2">
                {INDUSTRIES.map((industry) => (
                  <Link
                    key={industry.slug}
                    href={`/industries/${industry.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-2 py-1.5 text-[13.5px] font-medium text-[#152849] hover:bg-[#FFF5EE]"
                  >
                    {industry.name}
                  </Link>
                ))}
              </div>
              <Link
                href="/industries"
                onClick={() => setMobileOpen(false)}
                className="mt-1 rounded-lg px-2 py-2 text-[15px] font-semibold text-brand-orange hover:bg-[#FFF5EE]"
              >
                Explore All Industries
              </Link>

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
              <a
                href={`tel:${CONTACT_CONFIG.phone}`}
                className="mb-3 flex h-11 items-center justify-center gap-2 rounded-full border border-[#E2D6CB] text-[15px] font-semibold text-[#152849] hover:border-brand-orange hover:text-brand-orange transition-colors"
              >
                <PhoneIcon className="h-[18px] w-[18px] text-brand-orange" />
                <span>{CONTACT_CONFIG.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry("Safety Solutions");
                }}
                className="flex h-11 w-full items-center justify-center gap-1.5 rounded-full bg-brand-orange text-[15px] font-semibold text-white hover:bg-brand-orange-hover"
              >
                <span>Get a Quote</span>
                <ChevronRightIcon className="h-4 w-4 stroke-[2.2]" />
              </button>
            </div>
          </div>
        )}
      </header>
    </>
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

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function PinIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z" />
      <circle cx="12" cy="10" r="2.8" />
    </svg>
  );
}
