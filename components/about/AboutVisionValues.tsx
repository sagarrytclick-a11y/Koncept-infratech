import { ABOUT_PHILOSOPHY, ABOUT_VALUES } from "@/lib/about-data";

export function AboutVisionValues() {
  return (
    <>
      <section
        id="vision-mission"
        className="w-full scroll-mt-24 bg-white py-10 sm:py-12"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <h2 className="mb-6 text-[26px] font-semibold tracking-[-0.02em] text-[#152849] sm:text-[32px]">
            Vision &amp; Mission
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <article className="rounded-[20px] border border-[#EDE1D5] bg-[#FFF9F4] p-5 sm:p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-orange">
                Our Vision
              </p>
              <h3 className="mt-3 text-[21px] font-semibold leading-snug text-[#152849] sm:text-[23px]">
                To be a trusted one-stop partner for safety, engineering, and
                infrastructure solutions across India.
              </h3>
              <p className="mt-3.5 text-[14.5px] leading-[1.68] text-[#5B5550]">
                We aim to build long-term relationships by adding measurable
                value to every client&apos;s operations — helping industries and
                infrastructure projects achieve the highest standards of safety,
                compliance, quality, and sustainability.
              </p>
            </article>

            <article className="rounded-[20px] border border-[#E7D8CB] bg-gradient-to-br from-[#152849] via-[#1b3a66] to-[#0d1b33] p-5 text-white sm:p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-gold">
                Our Mission
              </p>
              <h3 className="mt-3 text-[21px] font-semibold leading-snug sm:text-[23px]">
                To deliver practical, cost-effective, and compliant solutions
                through domain expertise and unwavering commitment.
              </h3>
              <p className="mt-3.5 text-[14.5px] leading-[1.68] text-white/80">
                We work to understand each client&apos;s specific risks and
                objectives, then design and execute safety, fire safety,
                electrical, mechanical, and civil solutions that protect people,
                assets, and continuity of operations.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section
        id="core-values"
        className="w-full scroll-mt-24 bg-white py-10 sm:pb-12"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <h2 className="mb-2 text-[26px] font-semibold tracking-[-0.02em] text-[#152849] sm:text-[32px]">
            Core Values
          </h2>
          <p className="mb-6 max-w-[640px] text-[14.5px] text-[#5B5550] sm:text-[15.5px]">
            Our values guide how we advise clients, deliver projects, and build
            relationships.
          </p>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_VALUES.map((item, index) => (
              <article
                key={item.title}
                className="rounded-[20px] border border-[#EDE1D5] bg-[#FFF9F4] p-5 sm:p-6"
              >
                <span className="text-[12px] font-bold tracking-[0.14em] text-brand-orange">
                  0{index + 1}
                </span>
                <h3 className="mt-2.5 text-[19px] font-semibold text-[#152849]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#5B5550]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-6 rounded-[20px] border border-[#E7D8CB] bg-white p-5 sm:p-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-orange">
              Our Philosophy
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2.5 md:grid-cols-2">
              {ABOUT_PHILOSOPHY.map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-[#5B5550]"
                >
                  <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
