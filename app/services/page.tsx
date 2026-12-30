import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { JsonLd } from "@/components/JsonLd";
import { CtaBanner } from "@/components/CtaBanner";
import { PageHero } from "@/components/PageHero";
import { ChevronRightIcon } from "@/components/icons";
import { SERVICES } from "@/lib/services";
import {
  buildMetadata,
  itemListSchema,
  webPageSchema,
} from "@/lib/seo";

const description =
  "Explore Koncept Infratech services — safety solutions, fire safety management, audits and inspection, electrical works, mechanical services, and civil works for industrial and infrastructure projects.";

export const metadata: Metadata = buildMetadata({
  title: "Safety, Electrical, Mechanical & Civil Services",
  description,
  path: "/services",
  keywords: [
    "industrial safety services",
    "fire safety management services",
    "safety audit and inspection",
    "electrical works contractor",
    "mechanical services India",
    "civil works contractor",
    "Koncept Infratech services",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: "Koncept Infratech Services",
            description,
            path: "/services",
            type: "CollectionPage",
          }),
          itemListSchema({
            name: "Koncept Infratech Services",
            description,
            path: "/services",
            items: SERVICES.map((service) => ({
              name: service.label,
              description: service.description,
              path: `/services/${service.slug}`,
            })),
          }),
        ]}
      />
      <SiteShell>
      <PageHero
        eyebrow="Our Services"
        title="Integrated Engineering Services for Industry & Infrastructure"
        description="From safety consulting and statutory audits to fire protection, electrical, mechanical, and civil works — Koncept Infratech delivers dependable solutions tailored to your facility and compliance needs."
      />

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
                  <ChevronRightIcon className="h-3.5 w-3.5 stroke-[2.4] transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBanner
        heading="Need a tailored scope for your project?"
        description="Share your facility, site, or compliance requirement and our team will recommend the right combination of services."
        actionLabel="Talk to Our Team"
      />
      </SiteShell>
    </>
  );
}
