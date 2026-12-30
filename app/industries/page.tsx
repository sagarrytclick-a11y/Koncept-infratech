import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { JsonLd } from "@/components/JsonLd";
import { CtaBanner } from "@/components/CtaBanner";
import { PageHero } from "@/components/PageHero";
import { ChevronRightIcon } from "@/components/icons";
import { INDUSTRIES } from "@/lib/industries";
import {
  buildMetadata,
  itemListSchema,
  webPageSchema,
} from "@/lib/seo";

const description =
  "Koncept Infratech delivers safety, fire safety, electrical, mechanical and civil solutions for manufacturing, oil & gas, power, infrastructure and 17 industries across India.";

export const metadata: Metadata = buildMetadata({
  title: "Industries We Serve",
  description,
  path: "/industries",
  keywords: [
    "industries we serve",
    "industrial safety solutions India",
    "manufacturing safety services",
    "oil and gas safety audits",
    "power plant safety services",
    "infrastructure engineering solutions",
  ],
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: "Industries We Serve | Koncept Infratech",
            description,
            path: "/industries",
            type: "CollectionPage",
          }),
          itemListSchema({
            name: "Industries Served by Koncept Infratech",
            description,
            path: "/industries",
            items: INDUSTRIES.map((industry) => ({
              name: industry.name,
              description: industry.short,
              path: `/industries/${industry.slug}`,
            })),
          }),
        ]}
      />
      <SiteShell>
      <PageHero
        eyebrow="Industries We Serve"
        title="Safety & Infrastructure Solutions for Every Industry"
        description="We work with asset-intensive industries across India, delivering safety program management, audits, fire safety, electrical, mechanical, and civil works tailored to sector-specific risks and operating requirements."
      />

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
                    <ChevronRightIcon className="h-3.5 w-3.5 stroke-[2.4] transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        heading="Don't see your industry listed?"
        description="Tell us about your facility and compliance needs — we will tailor a scope for your operations."
        actionLabel="Talk to Our Team"
      />
      </SiteShell>
    </>
  );
}
