"use client";

import Link from "next/link";
import { ChevronRightIcon, PhoneIcon } from "@/components/icons";
import { INDUSTRIES } from "@/lib/industries";
import { CONTACT_CONFIG } from "@/lib/contact-config";
import { SERVICE_OPTIONS } from "@/lib/services";
import { ABOUT_LINKS, NAV_LINKS } from "./nav-data";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  onOpenInquiry: (projectType?: string) => void;
}

const SECTION_LABEL = "px-2 pb-1 text-xs font-semibold uppercase tracking-wider text-neutral-400";
const SECTION_LINK = "rounded-lg px-2 py-2 text-[15px] font-medium text-[#152849] hover:bg-[#FFF5EE]";
const SECTION_LINK_ORANGE = "rounded-lg px-2 py-2 text-[15px] font-semibold text-brand-orange hover:bg-[#FFF5EE]";
const DIVIDER = "my-2 border-t border-neutral-100";

export function MobileNav({ open, onClose, onOpenInquiry }: MobileNavProps) {
  if (!open) return null;

  return (
    <div className="absolute inset-x-0 top-full z-50 max-h-[calc(100svh-8rem)] overflow-y-auto overscroll-contain border-t border-neutral-100 bg-white px-5 pb-6 pt-4 shadow-[0_18px_40px_rgba(21,40,73,0.15)] lg:hidden">
      <div className="flex flex-col gap-1">
        <p className={SECTION_LABEL}>About</p>
        {ABOUT_LINKS.map((link) => (
          <Link key={link.href} href={link.href} onClick={onClose} className={SECTION_LINK}>
            {link.label}
          </Link>
        ))}
        <Link href="/about" onClick={onClose} className={SECTION_LINK_ORANGE}>
          About Koncept Infratech
        </Link>

        <div className={DIVIDER} />

        <p className={SECTION_LABEL}>Services</p>
        {SERVICE_OPTIONS.map((service) => (
          <Link
            key={service.label}
            href={`/services/${service.slug}`}
            onClick={onClose}
            className={`${SECTION_LINK} text-left`}
          >
            {service.label}
          </Link>
        ))}
        <Link href="/services" onClick={onClose} className={SECTION_LINK_ORANGE}>
          View All Services
        </Link>

        <div className={DIVIDER} />

        <p className={SECTION_LABEL}>Industries</p>
        <div className="grid grid-cols-2 gap-x-2">
          {INDUSTRIES.map((industry) => (
            <Link
              key={industry.slug}
              href={`/industries/${industry.slug}`}
              onClick={onClose}
              className="rounded-lg px-2 py-1.5 text-[13.5px] font-medium text-[#152849] hover:bg-[#FFF5EE]"
            >
              {industry.name}
            </Link>
          ))}
        </div>
        <Link href="/industries" onClick={onClose} className={`mt-1 ${SECTION_LINK_ORANGE}`}>
          Explore All Industries
        </Link>

        <div className={DIVIDER} />

        {NAV_LINKS.map((link) => (
          <Link key={link.href} href={link.href} onClick={onClose} className={SECTION_LINK}>
            {link.label}
          </Link>
        ))}
      </div>

      <div className="mt-4 border-t border-neutral-100 pt-4">
        <a
          href={`tel:${CONTACT_CONFIG.phone}`}
          className="mb-3 flex h-11 items-center justify-center gap-2 rounded-full border border-[#E2D6CB] text-[15px] font-semibold text-[#152849] transition-colors hover:border-brand-orange hover:text-brand-orange"
        >
          <PhoneIcon className="h-[18px] w-[18px] text-brand-orange" />
          <span>{CONTACT_CONFIG.phoneDisplay}</span>
        </a>
        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenInquiry("Safety Solutions");
          }}
          className="flex h-11 w-full items-center justify-center gap-1.5 rounded-full bg-brand-orange text-[15px] font-semibold text-white hover:bg-brand-orange-hover"
        >
          <span>Get a Quote</span>
          <ChevronRightIcon className="h-4 w-4 stroke-[2.2]" />
        </button>
      </div>
    </div>
  );
}
