"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface FooterProps {
  onOpenInquiry: (projectType?: string) => void;
}

const FOOTER_COLUMNS = [
  {
    title: "COMPANY",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Testimonials", href: "/#testimonials" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "OUR PROJECTS",
    links: [
      { label: "Residential Projects", href: "/#projects" },
      { label: "Commercial Projects", href: "/#what-we-build" },
      { label: "Quality Checks", href: "/#quality-checks" },
    ],
  },
  {
    title: "RESOURCES",
    links: [
      { label: "Cost Estimator", projectType: "Cost Estimate" },
      { label: "Floor Plans", projectType: "Floor Plans & Designs" },
      { label: "Blogs & Guides", href: "/blog" },
      { label: "FAQs", href: "/#faq" },
    ],
  },
  {
    title: "LEGAL",
    links: [
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Disclaimer", href: "/disclaimer" },
    ],
  },
  {
    title: "PRICING",
    links: [
      { label: "Residential Packages", projectType: "Residential Construction" },
      { label: "Commercial Quotes", projectType: "Commercial Construction" },
      { label: "Get in Touch", projectType: "Residential Construction" },
    ],
  },
] as const;

const EXPERIENCE_CENTRES = [
  "Bengaluru",
  "Hyderabad",
  "Noida",
  "Gurugram",
  "Pune",
  "Chennai",
] as const;

export function Footer({ onOpenInquiry }: FooterProps) {
  const [summaryOpen, setSummaryOpen] = useState(false);

  return (
    <footer className="relative mt-5 w-full overflow-hidden rounded-t-[28px] bg-[#1F1B19] text-white">
      {/* Top Expandable Brand Bar */}
      <div className="border-b border-white/10">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
          <button
            type="button"
            onClick={() => setSummaryOpen((prev) => !prev)}
            aria-expanded={summaryOpen}
            className="flex w-full items-center gap-2 py-5 text-left text-[15px] sm:text-[16px] font-medium text-white/95 hover:text-white cursor-pointer"
          >
            <span>
              Koncept Infratech - Residential and Commercial Construction
              Company
            </span>
            <svg
              className={`h-4 w-4 shrink-0 text-white/75 transition-transform duration-200 ${
                summaryOpen ? "rotate-180" : ""
              }`}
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
          </button>

          {summaryOpen && (
            <p className="pb-5 max-w-[820px] text-[13.5px] leading-relaxed text-white/70">
              Koncept Infratech delivers end-to-end turnkey construction for
              custom homes, duplex villas, offices, schools, hotels, and retail
              spaces with structured quality checks, milestone transparency, and
              dedicated project engineering.
            </p>
          )}
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 pt-12 pb-16 sm:pt-14 sm:pb-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-x-6 gap-y-10">
          {/* Brand Column */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white p-1.5">
                <Image
                  src="/logo-mark.png"
                  alt="Koncept Infratech logo"
                  width={36}
                  height={30}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[19px] font-extrabold tracking-tight text-white">
                  Koncept
                </span>
                <span className="text-[10px] font-bold tracking-[0.22em] text-white/70 uppercase mt-0.5">
                  Infratech
                </span>
              </div>
            </Link>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-2.5">
              {[
                { label: "X / Twitter", path: "M18.2 2H21l-6.5 7.4L22 22h-5.9l-4.6-6-5.3 6H3.4l6.9-7.9L2 2h6l4.2 5.5L18.2 2z" },
                { label: "Facebook", path: "M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v7h3v-7h3l1-3h-4v-2c0-.6.4-1 1-1z" },
                { label: "LinkedIn", path: "M6.9 8.5H3.6V19h3.3V8.5zM5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 19h-3.3v-5.6c0-1.3-.5-2.2-1.7-2.2-.9 0-1.5.6-1.7 1.2-.1.2-.1.5-.1.9V19h-3.3V8.5h3.2v1.4h.1c.4-.7 1.3-1.7 2.8-1.7 2 0 3.9 1.3 3.9 4.2V19z" },
                { label: "Instagram", path: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.2 5.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 2.2c2.6 0 2.9 0 3.9.1 2.7.1 4.1 1.5 4.2 4.2.1 1 .1 1.3.1 3.9v3.2c0 2.6 0 2.9-.1 3.9-.1 2.7-1.5 4.1-4.2 4.2-1 .1-1.3.1-3.9.1H8.8c-2.6 0-2.9 0-3.9-.1-2.7-.1-4.1-1.5-4.2-4.2C.6 16.5.6 16.2.6 13.6v-3.2c0-2.6 0-2.9.1-3.9C.8 3.8 2.2 2.4 4.9 2.3c1-.1 1.3-.1 3.9-.1H12z" },
                { label: "YouTube", path: "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z" },
              ].map((social) => (
                <Link
                  key={social.label}
                  href="/contact"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-brand-orange hover:text-white"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d={social.path} />
                  </svg>
                </Link>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-white/95 mb-4">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {"href" in link ? (
                      <Link
                        href={link.href}
                        className="text-[13.5px] text-white/65 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenInquiry(link.projectType)}
                        className="text-left text-[13.5px] text-white/65 hover:text-white transition-colors cursor-pointer"
                      >
                        {link.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Experience Centres Row */}
        <div className="relative mt-16 border-t border-white/10 pt-9">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-white/90 mb-5">
            Visit Our Experience Centres
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            {EXPERIENCE_CENTRES.map((city) => (
              <div key={city}>
                <p className="text-[13.5px] font-semibold text-white">{city}</p>
                <p className="mt-1 text-[12px] leading-relaxed text-white/55">
                  Contact our {city} team to book a site visit
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-6 text-[12px] text-white/50">
          <p>© 2026 Koncept Infratech. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="/disclaimer" className="hover:text-white transition-colors">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>

      {/* Subtle Giant Watermark */}
      <p
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-0 inset-x-0 text-center text-[11vw] font-extrabold leading-[0.8] tracking-[-0.04em] text-white/[0.035] whitespace-nowrap"
      >
        Koncept Infratech
      </p>
    </footer>
  );
}
