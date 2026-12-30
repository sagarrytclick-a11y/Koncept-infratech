"use client";

import { CheckIcon, ChevronRightIcon } from "@/components/icons";

interface StoriesSectionProps {
  onOpenInquiry: (projectType?: string) => void;
}

const SAFETY_PROGRAM_ITEMS = [
  "Hazard Identification",
  "Risk Assessment",
  "Safety Culture / Safety Perception Gap Analysis and Benchmarking",
  "EHS Systems and Manual",
  "Implementation of Safety Standards",
] as const;

const AUDIT_ITEMS = [
  "Lift and Hoists",
  "Lifting Tools — EOT Cranes, Mobile Crane, Hydra, Forklifts, Wire Rope Slings, D-Shackles, Lifting Beams, Chain Pulley Blocks, Hydraulic Jacks etc.",
  "Pressure Vessels",
  "Dangerous Machines",
  "Structural stability of buildings",
] as const;

function AuditCard({
  badge,
  title,
  items,
}: {
  badge: string;
  title: string;
  items: readonly string[];
}) {
  return (
    <article
      data-reveal
      className="rounded-[20px] border border-[#E7D8CB] bg-[#FFF9F4] p-6 sm:p-8"
    >
      <span className="inline-flex rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-brand-orange">
        {badge}
      </span>
      <h3 className="mt-4 text-[22px] font-semibold leading-tight text-[#152849] sm:text-[24px]">
        {title}
      </h3>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 rounded-xl border border-[#EDE1D5] bg-white px-4 py-3 text-[14.5px] leading-[1.55] text-[#3B3530]"
          >
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFF5EE] text-brand-orange">
              <CheckIcon className="h-3 w-3 stroke-[3]" />
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function StoriesSection({ onOpenInquiry }: StoriesSectionProps) {
  return (
    <section
      id="audits"
      aria-labelledby="audits-heading"
      className="w-full bg-white pb-8 pt-4 sm:pb-9 sm:pt-5"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="mb-5 sm:mb-6">
          <h2
            id="audits-heading"
            data-reveal
            className="text-[26px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#152849] sm:text-[34px] lg:text-[36px]"
          >
            Safety Program Management &amp; Audits
          </h2>
          <p className="mt-2.5 text-[14.5px] text-[#5B5550] sm:text-[15.5px]">
            We help you identify risks, build stronger EHS systems, and verify
            the safety of critical equipment and structures.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
          <AuditCard
            badge="Safety Program Management"
            title="We help in identifying the following"
            items={SAFETY_PROGRAM_ITEMS}
          />
          <AuditCard
            badge="Audits"
            title="We carry out inspection services for"
            items={AUDIT_ITEMS}
          />
        </div>

        <div className="mt-6 flex justify-center sm:mt-7">
          <button
            type="button"
            onClick={() => onOpenInquiry("Audits & Inspection")}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#E5B89B] bg-white px-5 py-2.5 text-center text-[14.5px] font-semibold text-brand-orange transition-all hover:border-brand-orange hover:bg-brand-orange hover:text-white active:scale-[0.98] sm:w-auto sm:px-7"
          >
            <span>Book an Audit &amp; Safety Consultation</span>
            <ChevronRightIcon className="h-3.5 w-3.5 stroke-[2.4]" />
          </button>
        </div>
      </div>
    </section>
  );
}
