import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { JsonLd } from "@/components/JsonLd";
import { DetailHero } from "@/components/DetailHero";
import { ChevronRightIcon } from "@/components/icons";
import { SERVICES, getService } from "@/lib/services";
import {
  breadcrumbSchema,
  buildMetadata,
  serviceSchema,
  webPageSchema,
} from "@/lib/seo";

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
    return {
      title: { absolute: "Service Not Found | Koncept Infratech" },
      robots: { index: false, follow: false },
    };
  }
  return buildMetadata({
    title: service.label,
    description: `${service.intro} ${service.description}.`,
    path: `/services/${service.slug}`,
    image: service.image,
    imageAlt: service.imageAlt,
    keywords: [
      service.label,
      ...service.offerings.slice(0, 4).map((offering) => offering.title),
      "Koncept Infratech",
      "India",
    ],
  });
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
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: `${service.label} | Koncept Infratech`,
            description: service.intro,
            path: `/services/${service.slug}`,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.label, path: `/services/${service.slug}` },
          ]),
          serviceSchema(service),
        ]}
      />
      <SiteShell>
      <DetailHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.label },
        ]}
        eyebrow="Our Services"
        title={service.label}
        description={service.intro}
        image={service.image}
        imageAlt={service.imageAlt}
        secondaryLabel="All Services"
        secondaryHref="/services"
      />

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
                  <ChevronRightIcon className="h-3 w-3 stroke-[2.4] transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      </SiteShell>
    </>
  );
}
