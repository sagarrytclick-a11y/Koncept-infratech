import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";

interface LegalSection {
  heading: string;
  body: string;
}

interface LegalPageLayoutProps {
  eyebrow: string;
  title: string;
  updatedAt: string;
  intro: string;
  sections: readonly LegalSection[];
}

export function LegalPageLayout({
  eyebrow,
  title,
  updatedAt,
  intro,
  sections,
}: LegalPageLayoutProps) {
  return (
    <SiteShell>
      <section className="w-full bg-[#FFF9F4] border-b border-[#EDE1D5] py-10 sm:py-12">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-orange mb-2.5">
            {eyebrow}
          </p>
          <h1 className="text-[30px] sm:text-[40px] font-semibold leading-[1.18] tracking-[-0.02em] text-[#152849]">
            {title}
          </h1>
          <p className="mt-2.5 text-[13.5px] text-[#7A736C]">
            Last updated: {updatedAt}
          </p>
        </div>
      </section>

      <section className="w-full bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <p className="text-[15.5px] leading-[1.75] text-[#46403B] mb-8">
            {intro}
          </p>

          <div className="space-y-7">
            {sections.map((section, idx) => (
              <div
                key={section.heading}
                className="border-b border-[#EFE8E1] pb-6 last:border-b-0"
              >
                <h2 className="text-[19px] font-semibold text-[#152849]">
                  {idx + 1}. {section.heading}
                </h2>
                <p className="mt-2 text-[15px] leading-[1.72] text-[#5B5550]">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-[#EBE4DD] pt-6 text-[13.5px]">
            <Link
              href="/terms"
              className="font-medium text-[#152849] hover:text-brand-orange"
            >
              Terms &amp; Conditions
            </Link>
            <span className="text-neutral-300">|</span>
            <Link
              href="/privacy"
              className="font-medium text-[#152849] hover:text-brand-orange"
            >
              Privacy Policy
            </Link>
            <span className="text-neutral-300">|</span>
            <Link
              href="/disclaimer"
              className="font-medium text-[#152849] hover:text-brand-orange"
            >
              Disclaimer
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
