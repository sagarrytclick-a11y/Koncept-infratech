"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronRightIcon, CloseIcon, PhoneIcon } from "@/components/icons";
import { CONTACT_CONFIG } from "@/lib/contact-config";
import { DesktopNav } from "./header/DesktopNav";
import { HeaderTopBar } from "./header/HeaderTopBar";
import { MobileNav } from "./header/MobileNav";

interface HeaderProps {
  onOpenInquiry: (projectType?: string) => void;
}

export function Header({ onOpenInquiry }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <HeaderTopBar />

      <header
        className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-200 ${
          scrolled
            ? "shadow-[0_4px_20px_rgba(21,40,73,0.08)]"
            : "border-b border-neutral-100"
        }`}
      >
        <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-10">
          <Link
            href="/"
            className="group flex shrink-0 items-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            aria-label="Koncept Infratech Home"
          >
            <Image
              src="/logo.png"
              alt="Koncept Infratech logo"
              width={828}
              height={1006}
              priority
              className="h-[56px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03] sm:h-[64px]"
            />
          </Link>

          <DesktopNav />

          <div className="hidden shrink-0 items-center gap-3.5 lg:flex">
            <a
              href={`tel:${CONTACT_CONFIG.phone}`}
              className="hidden items-center gap-2 whitespace-nowrap text-[15.5px] font-bold text-[#152849] transition-colors hover:text-brand-orange xl:flex"
            >
              <PhoneIcon className="h-[18px] w-[18px] text-brand-orange" />
              <span>{CONTACT_CONFIG.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenInquiry("Safety Solutions")}
              className="flex h-[42px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-orange px-6 text-[15px] font-bold text-white shadow-[0_4px_14px_rgba(252,101,3,0.28)] transition-all hover:bg-brand-orange-hover hover:shadow-[0_6px_18px_rgba(252,101,3,0.34)] active:scale-[0.98]"
            >
              <span>Get a Quote</span>
              <ChevronRightIcon className="h-4 w-4 stroke-[2.2]" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#152849] transition-colors hover:bg-neutral-100 lg:hidden"
          >
            {mobileOpen ? (
              <CloseIcon className="h-6 w-6" />
            ) : (
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            )}
          </button>
        </div>

        <MobileNav
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          onOpenInquiry={onOpenInquiry}
        />
      </header>
    </>
  );
}
