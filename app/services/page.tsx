import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services | Safety, Electrical, Mechanical & Civil Works | Koncept Infratech",
  description:
    "Explore Koncept Infratech services — safety solutions, fire safety management, audits and inspection, electrical works, mechanical services, and civil works for industrial and infrastructure projects.",
};

export default function ServicesPage() {
  return (
    <SiteShell>
      <section className="w-full bg-[#FFF9F4] border-b border-[#EDE1D5] py-10 sm:py-14">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-orange">
            Our Services
          </p>
          <h1 className="max-w-[820px] text-[32px] leading-[1.15] tracking-[-0.025em] text-[#152849] sm:text-[42px] font-semibold">
            Integrated Engineering Services for Industry &amp; Infrastructure
          </h1>
          <p className="mt-3 max-w-[680px] text-[15.5px] leading-[1.65] text-[#5B5550]">
            From safety consulting and statutory audits to fire protection,
            electrical, mechanical, and civil works — Koncept Infratech delivers
            dependable solutions tailored to your facility and compliance needs.
          </p>
        </div>
      </section>

      <section className="w-full bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group flex flex-col overflow-hidden rounded-[22px] border border-[#EDE1D5] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#E2BFA2] hover:shadow-[0_16px_40px_rgba(21,40,73,0.08)]"
            >
              <div className="relative h-[190px] w-full overflow-hidden bg-[#F3ECE6]">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h2 className="text-[19px] font-semibold leading-tight text-[#152849] transition-colors group-hover:text-brand-orange">
                  {service.label}
                </h2>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#5B5550]">
                  {service.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-brand-orange">
                  Explore service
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
      </section>

      <section className="w-full bg-white pb-10 sm:pb-14">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[24px] bg-[#152849] px-7 py-10 text-white sm:px-12 sm:py-12 md:flex-row md:items-center">
            <div>
              <h2 className="text-[24px] font-semibold leading-tight sm:text-[30px]">
                Need a tailored scope for your project?
              </h2>
              <p className="mt-2 max-w-[620px] text-[15px] text-white/75">
                Share your facility, site, or compliance requirement and our team
                will recommend the right combination of services.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-brand-orange px-7 text-[14.5px] font-semibold text-white transition-colors hover:bg-brand-orange-hover"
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
