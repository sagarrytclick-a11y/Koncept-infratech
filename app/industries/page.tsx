import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { INDUSTRIES } from "@/lib/industries";

export const metadata: Metadata = {
  title: "Industries We Serve | Koncept Infratech",
  description:
    "Koncept Infratech supports manufacturing, oil & gas, power plants, solar, metro, railway, airports, warehouses, cement, steel, pharma, healthcare, mining, construction, infrastructure, automation and coal with safety, electrical, mechanical and civil solutions.",
};

export default function IndustriesPage() {
  return (
    <SiteShell>
      <section className="w-full bg-[#FFF9F4] border-b border-[#EDE1D5] py-10 sm:py-14">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-orange mb-2.5">
            Industries We Serve
          </p>
          <h1 className="max-w-[820px] text-[32px] sm:text-[42px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#152849]">
            Safety &amp; Infrastructure Solutions for Every Industry
          </h1>
          <p className="mt-3 max-w-[680px] text-[15.5px] leading-[1.65] text-[#5B5550]">
            We work with asset-intensive industries across India, delivering
            safety program management, audits, fire safety, electrical,
            mechanical, and civil works tailored to sector-specific risks and
            operating requirements.
          </p>
        </div>
      </section>

      <section className="w-full bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {INDUSTRIES.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#EDE1D5] bg-[#FFF9F4] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E2BFA2] hover:shadow-[0_14px_36px_rgba(21,40,73,0.07)]"
              >
                <div>
                  <div className="relative h-[170px] w-full overflow-hidden bg-[#EFE6DC]">
                    <Image
                      src={industry.image}
                      alt={industry.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-6 pb-0">
                    <h2 className="text-[19px] sm:text-[20px] font-semibold leading-tight text-[#152849] group-hover:text-brand-orange transition-colors">
                      {industry.name}
                    </h2>
                    <p className="mt-2.5 text-[14px] leading-[1.6] text-[#5B5550]">
                      {industry.short}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 px-6 pb-6">
                  {industry.services.slice(0, 2).map((service) => (
                    <span
                      key={service}
                      className="rounded-full border border-[#E2D6CB] bg-white px-3 py-1 text-[11.5px] font-medium text-[#152849]"
                    >
                      {service}
                    </span>
                  ))}
                  <span className="ml-auto inline-flex items-center gap-1 text-[13px] font-semibold text-brand-orange">
                    Learn more
                    <svg
                      className="h-3.5 w-3.5 stroke-[2.4] transition-transform group-hover:translate-x-0.5"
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
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-white pb-10 sm:pb-14">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="rounded-[24px] bg-[#152849] px-7 py-10 sm:px-12 sm:py-12 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-[24px] sm:text-[30px] font-semibold leading-tight">
                Don&apos;t see your industry listed?
              </h2>
              <p className="mt-2 text-[15px] text-white/75">
                Tell us about your facility and compliance needs — we will
                tailor a scope for your operations.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-brand-orange px-7 text-[14.5px] font-semibold text-white hover:bg-brand-orange-hover transition-colors"
            >
              <span>Talk to Our Team</span>
              <span aria-hidden="true">&rsaquo;</span>
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
