import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { INDUSTRIES, getIndustry } from "@/lib/industries";
import { SERVICE_OPTIONS } from "@/lib/services";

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
    return { title: "Industry Not Found | Koncept Infratech" };
  }
  return {
    title: `${industry.name} | Industries We Serve | Koncept Infratech`,
    description: `Koncept Infratech delivers safety, fire safety, electrical, mechanical and civil solutions for the ${industry.name.toLowerCase()} sector. ${industry.short}`,
  };
}

const SERVICE_DESCRIPTIONS: Record<string, string> = {
  "Safety Solutions":
    "Safety program management, risk assessment, training, equipment supply and emergency response planning.",
  "Electrical Works":
    "Electrical design, installation, maintenance, power distribution and energy efficiency solutions.",
  "Mechanical Services":
    "HVAC, plumbing, piping, equipment installation and fire protection systems.",
  "Civil Works":
    "Structural design, construction management, infrastructure development and building restoration.",
  "Fire Safety Management":
    "Hazard identification, detection and alarm, suppression, extinguishers, passive protection and life safety.",
  "Audits & Inspection":
    "Lifts, hoists, lifting tools, pressure vessels, dangerous machines and structural stability audits.",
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
    <SiteShell>
      <section className="w-full bg-[#FFF9F4] border-b border-[#EDE1D5] py-10 sm:py-14">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-[12.5px] font-medium text-[#7A736C]"
          >
            <Link href="/" className="hover:text-brand-orange transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/industries"
              className="hover:text-brand-orange transition-colors"
            >
              Industries
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#152849]">{industry.name}</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-orange mb-2.5">
                Industries We Serve
              </p>
              <h1 className="max-w-[820px] text-[32px] sm:text-[42px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#152849]">
                {industry.name}
              </h1>
              <p className="mt-3 max-w-[680px] text-[15.5px] leading-[1.65] text-[#5B5550]">
                {industry.short}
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
                  href="/industries"
                  className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#D4C7BA] bg-white px-6 text-[14.5px] font-semibold text-[#152849] transition-colors hover:border-brand-orange hover:text-brand-orange"
                >
                  <span>All Industries</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] border border-[#E5D7C9] bg-white p-3 shadow-[0_14px_38px_rgba(21,40,73,0.08)]">
                <div className="relative h-full w-full overflow-hidden rounded-[14px]">
                  <Image
                    src={industry.image}
                    alt={industry.imageAlt}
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
                      SERVICE_DESCRIPTIONS[service] ??
                      "Tailored solutions for your industry requirements."}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand-orange">
                    Explore service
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
  );
}
