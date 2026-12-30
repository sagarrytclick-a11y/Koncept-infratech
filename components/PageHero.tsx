import type { ReactNode } from "react";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="w-full border-b border-[#EDE1D5] bg-[#FFF9F4] py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-orange">
          {eyebrow}
        </p>
        <h1 className="max-w-[820px] text-[32px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#152849] sm:text-[42px]">
          {title}
        </h1>
        <p className="mt-3 max-w-[680px] text-[15.5px] leading-[1.65] text-[#5B5550]">
          {description}
        </p>
        {children}
      </div>
    </section>
  );
}
