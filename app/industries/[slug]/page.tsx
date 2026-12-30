import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { JsonLd } from "@/components/JsonLd";
import { DetailHero } from "@/components/DetailHero";
import { ChevronRightIcon } from "@/components/icons";
import { INDUSTRIES, getIndustry } from "@/lib/industries";
import { SERVICE_OPTIONS } from "@/lib/services";
import {
  breadcrumbSchema,
  buildMetadata,
  industrySchema,
  webPageSchema,
} from "@/lib/seo";

export function generateStaticParams() {
  return INDUSTRIES.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) {
    return {
      title: { absolute: "Industry Not Found | Koncept Infratech" },
      robots: { index: false, follow: false },
    };
  }
  return buildMetadata({
    title: `${industry.name} Industry Solutions`,
    description: `Koncept Infratech delivers safety, fire safety, electrical, mechanical and civil solutions for the ${industry.name.toLowerCase()} sector. ${industry.short}`,
    path: `/industries/${industry.slug}`,
    image: industry.image,
    imageAlt: industry.imageAlt,
    keywords: [
      `${industry.name} safety services`,
      `${industry.name} fire safety`,
      `${industry.name} electrical mechanical civil works`,
      ...industry.services,
      "Koncept Infratech",
    ],
  });
}

const EXTRA_SERVICE_DESCRIPTIONS: Record<string, string> = {
  "Safety Training & Consultancy":
    "Hands-on safety training, EHS systems, safety culture assessments and statutory compliance support.",
};

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const related = INDUSTRIES.filter((item) => item.slug !== industry.slug).slice(
    0,
    6
  );

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: `${industry.name} Industry Solutions | Koncept Infratech`,
            description: industry.short,
            path: `/industries/${industry.slug}`,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
            {
              name: industry.name,
              path: `/industries/${industry.slug}`,
            },
          ]),
          industrySchema(industry),
        ]}
      />
      <SiteShell>
      <DetailHero
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
          { label: industry.name },
        ]}
        eyebrow="Industries We Serve"
        title={industry.name}
        description={industry.short}
        image={industry.image}
        imageAlt={industry.imageAlt}
        secondaryLabel="All Industries"
        secondaryHref="/industries"
      />

      <section className="w-full bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="text-[24px] sm:text-[30px] font-semibold tracking-[-0.02em] text-[#152849]">
              How we support {industry.name.toLowerCase()}
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.75] text-[#5B5550]">
              {industry.overview}
            </p>

            <div className="mt-8 rounded-[20px] border border-[#EDE1D5] bg-[#FFF9F4] p-6 sm:p-7">
              <h3 className="text-[17px] font-semibold text-[#152849]">
                Focus areas
              </h3>
              <ul className="mt-4 space-y-3">
                {industry.focus.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[14.5px] leading-[1.6] text-[#3B3530]"
                  >
                    <span className="mt-[8px] h-2 w-2 shrink-0 rounded-full bg-brand-orange" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-[20px] border border-[#E7DCD2] bg-white p-6 sm:p-7 shadow-[0_10px_30px_rgba(21,40,73,0.05)]">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-orange">
                Sector Snapshot
              </p>
              <h3 className="mt-2.5 text-[19px] font-semibold text-[#152849]">
                {industry.name}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#5B5550]">
                {industry.short}
              </p>

              <div className="mt-5 border-t border-[#EDE1D5] pt-4">
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#7A736C]">
                  Relevant services
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {industry.services.map((service) => (
                    <span
                      key={service}
                      className="rounded-full border border-[#E2D6CB] bg-[#FFF9F4] px-3 py-1.5 text-[12.5px] font-medium text-[#152849]"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="w-full bg-white pb-10 sm:pb-12">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <h2 className="mb-5 text-[24px] sm:text-[30px] font-semibold tracking-[-0.02em] text-[#152849]">
            Relevant Services for {industry.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {industry.services.map((service) => {
              const option = SERVICE_OPTIONS.find(
                (item) => item.label === service
              );
              return (
                <Link
                  key={service}
                  href={option ? `/services/${option.slug}` : "/services"}
                  className="group flex flex-col rounded-[18px] border border-[#EDE1D5] bg-[#FFF9F4] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E2BFA2] hover:shadow-[0_12px_30px_rgba(21,40,73,0.06)]"
                >
                  <h3 className="text-[16px] font-semibold text-[#152849] group-hover:text-brand-orange transition-colors">
                    {service}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.6] text-[#5B5550]">
                    {option?.description ??
                      EXTRA_SERVICE_DESCRIPTIONS[service] ??
                      "Tailored solutions for your industry requirements."}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand-orange">
                    Explore service
                    <ChevronRightIcon className="h-3 w-3 stroke-[2.4] transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="w-full bg-white pb-10 sm:pb-14">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <h2 className="mb-5 text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[#152849]">
            Explore Other Industries
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/industries/${item.slug}`}
                className="rounded-full border border-[#E2D6CB] bg-white px-4 py-2 text-[13px] font-medium text-[#152849] transition-colors hover:border-brand-orange hover:text-brand-orange"
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/industries"
              className="rounded-full border border-[#E5B89B] bg-[#FFF5EE] px-4 py-2 text-[13px] font-semibold text-brand-orange transition-colors hover:bg-brand-orange hover:text-white"
            >
              View All 17 Industries
            </Link>
          </div>
        </div>
      </section>
      </SiteShell>
    </>
  );
}
