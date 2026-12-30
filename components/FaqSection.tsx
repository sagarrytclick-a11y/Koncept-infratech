"use client";

import { useState } from "react";
import { ChevronRightIcon } from "@/components/icons";
import { FAQS } from "@/lib/faq-data";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const visibleFaqs = showAll ? FAQS : FAQS.slice(0, 4);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full bg-white py-4 sm:py-5"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <h2
          id="faq-heading"
          data-reveal
          className="text-[28px] sm:text-[34px] lg:text-[36px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#152849] mb-5 sm:mb-6"
        >
          Frequently Asked Questions
        </h2>

        <div className="divide-y divide-[#EBE4DD] border-y border-[#EBE4DD]">
          {visibleFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.q} data-reveal>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 sm:py-6 text-left cursor-pointer group"
                >
                  <span className="text-[16px] sm:text-[17.5px] font-medium text-[#152849] group-hover:text-brand-orange transition-colors">
                    {faq.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center text-[#152849] text-xl font-normal"
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="pb-6 pr-8 text-[14.5px] sm:text-[15px] leading-[1.65] text-[#5B5550]">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E5B89B] bg-white px-7 py-2.5 text-[14px] font-semibold text-brand-orange transition-all hover:border-brand-orange hover:bg-brand-orange hover:text-white active:scale-[0.98] cursor-pointer"
          >
            <span>{showAll ? "Show Less" : "Load More"}</span>
            <ChevronRightIcon
              className={`h-3.5 w-3.5 stroke-[2.4] transition-transform ${
                showAll ? "-rotate-90" : ""
              }`}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
