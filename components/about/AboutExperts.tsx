import { ABOUT_EQUIPMENT, ABOUT_EXPERT_PILLARS } from "@/lib/about-data";

export function AboutExperts() {
  return (
    <section
      id="our-experts"
      className="w-full scroll-mt-24 bg-white py-10 sm:py-12"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="rounded-[24px] border border-[#EDE1D5] bg-[#FFF9F4] p-5 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-orange">
                Our Experts
              </p>
              <h2 className="mt-3 text-[26px] font-semibold leading-tight tracking-[-0.02em] text-[#152849] sm:text-[32px]">
                An energetic team with quality, knowledge, and client servicing
                skills
              </h2>
              <p className="mt-3.5 text-[14.5px] leading-[1.68] text-[#5B5550]">
                Our multidisciplinary team brings together safety professionals,
                engineers, and inspection specialists. We also collaborate
                through a tie-up with UFS Safety Security Protection to
                strengthen our service capability.
              </p>

              <div className="mt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7A736C]">
                  In-house inspection equipment
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {ABOUT_EQUIPMENT.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#E2D6CB] bg-white px-3 py-1 text-[12px] font-medium text-[#152849]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:col-span-7">
              {ABOUT_EXPERT_PILLARS.map((pillar) => (
                <article
                  key={pillar.title}
                  className="rounded-[18px] border border-[#EDE1D5] bg-white p-5 sm:p-6"
                >
                  <h3 className="text-[17px] font-semibold text-[#152849]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-[#5B5550]">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
