import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "About Us | Koncept Infratech",
  description:
    "Learn about Koncept Infratech's turnkey residential and commercial construction approach, quality standards, and engineering-led execution.",
};

const VALUES = [
  {
    title: "Engineering-First Execution",
    description:
      "Every home and commercial build follows structural drawings, bar-bending schedules, and documented stage-wise inspections.",
  },
  {
    title: "Transparent Pricing & BOQ",
    description:
      "Itemized specifications and milestone-linked payments keep budgets clear from concept to handover.",
  },
  {
    title: "On-Time Delivery Focus",
    description:
      "Disciplined project scheduling, dedicated site supervision, and structured vendor coordination keep timelines on track.",
  },
  {
    title: "Single-Point Accountability",
    description:
      "From architecture and approvals to structural work, interiors, and handover — one team owns the complete outcome.",
  },
] as const;

export default function AboutPage() {
  return (
    <SiteShell>
      <section className="w-full bg-[#FFF9F4] border-b border-[#EDE1D5] py-10 sm:py-14">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-orange mb-3">
              About Koncept Infratech
            </p>
            <h1 className="text-[32px] sm:text-[42px] lg:text-[46px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#152849]">
              Building Reliable Homes &amp; Commercial Spaces with Clarity
            </h1>
            <p className="mt-4 max-w-[600px] text-[15.5px] leading-[1.68] text-[#5B5550]">
              Koncept Infratech is a tech-enabled turnkey construction company
              combining architectural design, structural engineering, material
              procurement, and milestone quality audits under one roof.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact"
                className="inline-flex h-11 items-center gap-1.5 rounded-full bg-brand-orange px-7 text-[14.5px] font-semibold text-white shadow-[0_6px_16px_rgba(252,101,3,0.25)] transition-all hover:bg-brand-orange-hover"
              >
                <span>Talk to Our Team</span>
                <span aria-hidden="true">&rsaquo;</span>
              </Link>
              <Link
                href="/blog"
                className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#D4C7BA] bg-white px-6 text-[14.5px] font-semibold text-[#152849] transition-colors hover:border-brand-orange hover:text-brand-orange"
              >
                <span>Explore Guides</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] border border-[#E5D7C9] bg-white p-3 shadow-[0_14px_38px_rgba(21,40,73,0.08)]">
              <div className="relative h-full w-full overflow-hidden rounded-[14px]">
                <Image
                  src="/project-school.jpg"
                  alt="Koncept Infratech modern construction architecture"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.02em] text-[#152849] mb-6">
            Our Core Pillars
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {VALUES.map((item) => (
              <article
                key={item.title}
                className="rounded-[20px] border border-[#EDE1D5] bg-[#FFF9F4] p-6 sm:p-8"
              >
                <h3 className="text-[20px] font-semibold text-[#152849]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#5B5550]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-white pb-10 sm:pb-14">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="rounded-[24px] bg-[#152849] px-7 py-10 sm:px-12 sm:py-12 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-[24px] sm:text-[30px] font-semibold leading-tight">
                Planning a residential or commercial project?
              </h2>
              <p className="mt-2 text-[15px] text-white/75">
                Get a free consultation and transparent project roadmap.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-brand-orange px-7 text-[14.5px] font-semibold text-white hover:bg-brand-orange-hover transition-colors"
            >
              <span>Contact Us</span>
              <span aria-hidden="true">&rsaquo;</span>
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
