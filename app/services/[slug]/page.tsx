import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { SERVICES, getService } from "@/lib/services";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) {
    return { title: "Service Not Found | Koncept Infratech" };
  }
  return {
    title: `${service.label} | Services | Koncept Infratech`,
    description: `${service.intro} ${service.description}.`,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = SERVICES.filter((item) => item.slug !== service.slug).slice(
    0,
    3
  );

  return (
    <SiteShell>
      <section className="w-full border-b border-[#EDE1D5] bg-[#FFF9F4] py-10 sm:py-14">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-[12.5px] font-medium text-[#7A736C]"
          >
            <Link href="/" className="transition-colors hover:text-brand-orange">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/services"
              className="transition-colors hover:text-brand-orange"
            >
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#152849]">{service.label}</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-orange">
                Our Services
              </p>
              <h1 className="text-[32px] leading-[1.15] tracking-[-0.025em] text-[#152849] sm:text-[42px] font-semibold">
                {service.label}
              </h1>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-[#5B5550]">
                {service.intro}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center gap-1.5 rounded-full bg-brand-orange px-7 text-[14.5px] font-semibold text-white shadow-[0_6px_16px_rgba(252,101,3,0.25)] transition-all hover:bg-brand-orange-hover"
                >
                  <span>Discuss Your Requirement</span>
                  <span aria-hidden="true">&rsaquo;</span>
                </Link>
                <Link
                  href="/services"
                  className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#D4C7BA] bg-white px-6 text-[14.5px] font-semibold text-[#152849] transition-colors hover:border-brand-orange hover:text-brand-orange"
                >
                  <span>All Services</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] border border-[#E5D7C9] bg-white p-3 shadow-[0_14px_38px_rgba(21,40,73,0.08)]">
                <div className="relative h-full w-full overflow-hidden rounded-[14px]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 460px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-10 sm:py-12">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="text-[24px] tracking-[-0.02em] text-[#152849] sm:text-[30px] font-semibold">
              Overview
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.75] text-[#5B5550]">
              {service.overview}
            </p>

            {service.equipment && service.equipment.length > 0 && (
              <div className="mt-8 rounded-[20px] border border-[#EDE1D5] bg-[#FFF9F4] p-6 sm:p-7">
                <h3 className="text-[17px] font-semibold text-[#152849]">
                  Inspection &amp; Testing Equipment
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.equipment.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#E2D6CB] bg-white px-3.5 py-1.5 text-[13px] font-medium text-[#152849]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-[20px] border border-[#E7DCD2] bg-white p-6 shadow-[0_10px_30px_rgba(21,40,73,0.05)] sm:p-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-orange">
                At a Glance
              </p>
              <h3 className="mt-2.5 text-[19px] font-semibold text-[#152849]">
                {service.label}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#5B5550]">
                {service.description}
              </p>
              <div className="mt-5 border-t border-[#EDE1D5] pt-4">
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#7A736C]">
                  What&apos;s included
                </p>
                <ul className="mt-3 space-y-2.5">
                  {service.offerings.slice(0, 5).map((offering) => (
                    <li
                      key={offering.title}
                      className="flex items-start gap-2.5 text-[13.5px] leading-[1.55] text-[#3B3530]"
                    >
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" />
                      <span>{offering.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="w-full bg-white pb-10 sm:pb-12">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <h2 className="mb-5 text-[24px] tracking-[-0.02em] text-[#152849] sm:text-[30px] font-semibold">
            Scope of Work
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.offerings.map((offering, index) => (
              <div
                key={offering.title}
                className="rounded-[18px] border border-[#EDE1D5] bg-[#FFF9F4] p-5 sm:p-6"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#152849] text-[12.5px] font-bold text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3.5 text-[16px] font-semibold leading-snug text-[#152849]">
                  {offering.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.65] text-[#5B5550]">
                  {offering.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-white pb-10 sm:pb-14">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <h2 className="mb-5 text-[22px] tracking-[-0.02em] text-[#152849] sm:text-[26px] font-semibold">
            Other Services
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group flex flex-col rounded-[18px] border border-[#EDE1D5] bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E2BFA2] hover:shadow-[0_12px_30px_rgba(21,40,73,0.06)]"
              >
                <h3 className="text-[16px] font-semibold text-[#152849] transition-colors group-hover:text-brand-orange">
                  {item.label}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[#5B5550]">
                  {item.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand-orange">
                  View service
                  <svg
                    className="h-3 w-3 stroke-[2.4] transition-transform group-hover:translate-x-0.5"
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
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
