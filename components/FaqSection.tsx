"use client";

import { useState } from "react";

const ALL_FAQS = [
  {
    q: "What does Koncept Infratech do?",
    a: "Koncept Infratech Private Limited is a firm specializing in Safety, Electrical, Mechanical, and Civil works. We offer safety consulting, audits, training, fire safety management, electrical and mechanical system design and installation, structural design, infrastructure development, and construction management.",
  },
  {
    q: "What safety services do you provide?",
    a: "We provide Safety Program Management covering hazard identification, risk assessment, safety culture and perception gap analysis, EHS systems and manuals, and implementation of safety standards — along with safety training, consultancy, equipment supply, and emergency response planning.",
  },
  {
    q: "What types of audits and inspections do you carry out?",
    a: "Our inspection services cover lifts and hoists, lifting tools such as EOT cranes, mobile cranes, hydras, forklifts, wire rope slings, D-shackles, lifting beams, chain pulley blocks and hydraulic jacks, pressure vessels, dangerous machines, and structural stability of buildings.",
  },
  {
    q: "Do you handle fire safety management?",
    a: "Yes. Our fire safety scope includes fire hazard identification, fire detection and alarm systems, fire fighting systems, gas suppression systems, fire extinguishers, emergency management, passive fire protection, and life safety systems.",
  },
  {
    q: "Which industries do you serve?",
    a: "We serve infrastructure companies with a focus on construction and infrastructure, mining, transportation and logistics, and industrial sectors. Our corporate clients include leading oil and gas companies and industrial firms.",
  },
  {
    q: "Where are Koncept Infratech's offices located?",
    a: "Our registered office is at Pandey Niwas, Near Bablu Petroleum, Banjari, Gopalganj, Bihar – 841428. Branch offices are located at 14th Floor, 22 Module, Bengal Eco, Intelligent Park, Sector V, Salt Lake, Kolkata – 700091 and Wave One, Office No. 20 & 21, Silver Wing, 24th Floor, Sector 18, Noida – 201301.",
  },
  {
    q: "How can I contact Koncept Infratech?",
    a: "You can reach us by phone at +91 99996 16911 (Mr. Rajeev Ranjan), by email at konceptinfratechindia@gmail.com, or through the contact form on this website. We will respond to your inquiry as soon as possible.",
  },
] as const;

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const visibleFaqs = showAll ? ALL_FAQS : ALL_FAQS.slice(0, 4);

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
            <svg
              className={`h-3.5 w-3.5 stroke-[2.4] transition-transform ${
                showAll ? "-rotate-90" : ""
              }`}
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
