import Image from "next/image";
import Link from "next/link";
import { INDUSTRIES } from "@/lib/industries";

export function IndustriesSection() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="w-full bg-white py-8 sm:py-10"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="mb-5 sm:mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="industries-heading"
              data-reveal
              className="text-[28px] sm:text-[34px] lg:text-[36px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#152849]"
            >
              Industries We Serve
            </h2>
            <p className="mt-2.5 max-w-[680px] text-[14.5px] sm:text-[15.5px] text-[#5B5550]">
              From oil and gas to infrastructure and manufacturing, we help
              asset-intensive industries operate safely, reliably and
              sustainably.
            </p>
          </div>

          <Link
            href="/industries"
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#E5B89B] bg-white px-5 py-2 text-[14px] font-semibold text-brand-orange transition-all hover:border-brand-orange hover:bg-brand-orange hover:text-white sm:self-auto"
          >
            <span>Explore All Industries</span>
            <svg
              className="h-3.5 w-3.5 stroke-[2.4]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {INDUSTRIES.map((industry) => (
            <Link
              key={industry.slug}
              href={`/industries/${industry.slug}`}
              data-reveal
              className="group flex flex-col overflow-hidden rounded-[14px] border border-[#E7DCD2] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-orange hover:shadow-[0_10px_26px_rgba(21,40,73,0.09)]"
            >
              <div className="relative h-[92px] w-full overflow-hidden bg-[#F2EAE2] sm:h-[110px]">
                <Image
                  src={industry.image}
                  alt={industry.imageAlt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.05]"
                />
              </div>
              <div className="flex flex-1 items-center justify-between gap-2 px-4 py-3 sm:px-4 sm:py-3.5">
                <span className="text-[13.5px] sm:text-[14.5px] font-semibold tracking-[-0.01em] text-[#152849] group-hover:text-brand-orange transition-colors">
                  {industry.name}
                </span>
                <svg
                  className="h-4 w-4 shrink-0 stroke-[2] text-[#B9ADA1] transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-brand-orange"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
