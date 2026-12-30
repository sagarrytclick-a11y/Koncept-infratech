"use client";

interface WhySectionProps {
  onOpenInquiry: (projectType?: string) => void;
}

const DIFFERENTIATORS = [
  {
    number: "01",
    title: "Customized Company Specific Offerings",
    description:
      "Solutions tailored to your site, industry, compliance needs, and project objectives.",
  },
  {
    number: "02",
    title: "Most Cost Effective & Client Centric Approach",
    description:
      "Practical, value-driven recommendations that keep your interests at the forefront.",
  },
  {
    number: "03",
    title: "Quality of Service & Flexibility",
    description:
      "Consistent delivery standards with the flexibility to adapt as project needs evolve.",
  },
  {
    number: "04",
    title: "Customer Responsiveness and Commitment",
    description:
      "Clear communication, quick response, and a committed team from first contact to completion.",
  },
  {
    number: "05",
    title: "On-Time Delivery with Quality as Committed",
    description:
      "Disciplined planning and execution to meet target schedules without compromising quality.",
  },
  {
    number: "06",
    title: "Domain Expertise & One-Stop Solution",
    description:
      "Safety, electrical, mechanical, and civil capabilities under one accountable partner.",
  },
  {
    number: "07",
    title: "Timely Information to Customers",
    description:
      "Regular updates on progress, compliance, and market dynamics affecting your project.",
  },
  {
    number: "08",
    title: "Continuous Support & Ancillary Services",
    description:
      "Ongoing maintenance, inspections, and support even after project handover.",
  },
] as const;

export function WhySection({ onOpenInquiry }: WhySectionProps) {
  return (
    <section
      id="why-koncept"
      aria-labelledby="why-heading"
      className="w-full bg-white py-8 sm:py-10"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="mb-5 sm:mb-6">
          <h2
            id="why-heading"
            data-reveal
            className="text-[28px] sm:text-[34px] lg:text-[38px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#152849]"
          >
            Key Differentiators
          </h2>
          <p className="mt-2.5 max-w-[700px] text-[14.5px] sm:text-[15.5px] text-[#5B5550]">
            An energetic team offering quality, knowledge, and deep client
            servicing skills — with safety and accountability built into every
            engagement.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DIFFERENTIATORS.map((item) => (
            <article
              key={item.number}
              data-reveal
              className="group flex flex-col rounded-[20px] border border-[#EDE1D5] bg-[#FFF9F4] p-6 transition-all duration-300 hover:border-[#E2BFA2] hover:shadow-[0_12px_32px_rgba(21,40,73,0.06)]"
            >
              <span className="text-[13px] font-bold tracking-[0.12em] text-brand-orange">
                {item.number}
              </span>
              <h3 className="mt-3 text-[17px] sm:text-[18px] font-semibold leading-[1.35] tracking-[-0.01em] text-[#152849]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#5B5550]">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => onOpenInquiry("Safety Solutions")}
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-orange px-7 py-2.5 text-[14.5px] font-semibold text-white shadow-[0_6px_18px_rgba(252,101,3,0.28)] transition-all hover:bg-brand-orange-hover active:scale-[0.98] cursor-pointer"
          >
            <span>Discuss Your Requirement</span>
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
          </button>
        </div>
      </div>
    </section>
  );
}
