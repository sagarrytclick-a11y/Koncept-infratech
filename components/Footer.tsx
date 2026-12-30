"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CONTACT_CONFIG } from "@/lib/contact-config";

interface FooterProps {
  onOpenInquiry: (projectType?: string) => void;
}

const FOOTER_COLUMNS = [
  {
    title: "COMPANY",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Contact Us", href: "/contact" },
      { label: "Sitemap", href: "/sitemap" },
    ],
  },
  {
    title: "SERVICES",
    links: [
      { label: "Safety Solutions", projectType: "Safety Solutions" },
      { label: "Electrical Works", projectType: "Electrical Works" },
      { label: "Mechanical Services", projectType: "Mechanical Services" },
      { label: "Civil Works", projectType: "Civil Works" },
    ],
  },
  {
    title: "SOLUTIONS",
    links: [
      { label: "Fire Safety Management", href: "/#fire-safety" },
      { label: "Audits & Inspection", href: "/#audits" },
      { label: "Industries We Serve", href: "/industries" },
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
              Koncept Infratech — Safety, Electrical, Mechanical &amp; Civil
              Works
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
            <p className="pb-5 max-w-[860px] text-[13.5px] leading-relaxed text-white/70">
              Koncept Infratech Private Limited is a dynamic and innovative firm
              specializing in Safety, Electrical, Mechanical, and Civil works.
              We deliver safety consulting and audits, fire safety management,
              electrical and mechanical systems, structural design, and
              infrastructure development — from roads and hydro projects to
              building renovation and restoration.
            </p>
          )}
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 pt-12 pb-16 sm:pt-14 sm:pb-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-10">
          {/* Brand Column */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-[76px] w-[72px] items-center justify-center rounded-xl bg-white p-1.5">
                <Image
                  src="/logo.png"
                  alt="Koncept Infratech logo"
                  width={828}
                  height={1006}
                  className="h-full w-full object-contain"
                />
              </div>
            </Link>

            <div className="mt-5 space-y-1.5 text-[13px] text-white/65">
              <p>Mr. Rajeev Ranjan</p>
              <a
                href={`tel:${CONTACT_CONFIG.phone}`}
                className="block hover:text-white transition-colors"
              >
                {CONTACT_CONFIG.phoneDisplay}
              </a>
              <a
                href={`mailto:${CONTACT_CONFIG.email}`}
                className="block hover:text-white transition-colors"
              >
                {CONTACT_CONFIG.email}
              </a>
            </div>

            {/* Registered Office Map */}
            <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-white/5">
              <iframe
                title="Koncept Infratech registered office location map"
                src="https://www.google.com/maps?q=Pandey%20Niwas%2C%20Near%20Bablu%20Petroleum%2C%20Banjari%2C%20Gopalganj%2C%20Bihar%20841428&output=embed"
                width="100%"
                height="170"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[170px] w-full border-0"
              />
            </div>
            <p className="mt-2 text-[12px] leading-[1.5] text-white/50">
              Registered Office: Pandey Niwas, Near Bablu Petroleum, Banjari,
              Gopalganj, Bihar – 841428
            </p>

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

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-[12px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Koncept Infratech Private Limited. All rights reserved.</p>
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
            <Link href="/sitemap" className="hover:text-white transition-colors">
              Sitemap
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
