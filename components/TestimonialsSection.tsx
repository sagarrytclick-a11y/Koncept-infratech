const VALUES = [
  {
    title: "Trust",
    description:
      "Strive to build long term relationships and provide quality advice in all situations.",
  },
  {
    title: "Value Creation",
    description:
      "Design solutions which are innovative, practical and create value which exceed client expectations.",
  },
  {
    title: "Integrity",
    description:
      "Deliver advisory services by following transparent processes and keep client interests at the forefront.",
  },
  {
    title: "Passion",
    description:
      "What sets us apart is our passion for excellence, our drive to be the best, to work with the best people.",
  },
] as const;

const PHILOSOPHY = [
  "We firmly believe that we need to add value to be of value.",
  "We are resolute to uphold the highest professional standards, integrity and transparency.",
  "For us, the client's interest is supreme.",
  "We endeavor to excel across all aspects of our business at all times.",
  "Our innovative ideas and pragmatic approach aim to create sustainable value for our clients.",
  "We epitomize perpetual enthusiasm and energy in whatever we pursue.",
] as const;

export function TestimonialsSection() {
  return (
    <section
      id="values"
      aria-labelledby="values-heading"
      className="w-full bg-white py-8 sm:py-10"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="mb-6">
          <h2
            id="values-heading"
            data-reveal
            className="text-[28px] sm:text-[34px] lg:text-[36px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#152849]"
          >
            Values &amp; Philosophy
          </h2>
          <p className="mt-2 max-w-[700px] text-[14.5px] sm:text-[15.5px] text-[#5B5550]">
            An energetic team offering quality, knowledge and deep client
            servicing skills.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {VALUES.map((value) => (
              <article
                key={value.title}
                data-reveal
                className="flex flex-col rounded-[20px] border border-[#EDE1D5] bg-[#FFF9F4] p-5 transition-all duration-300 hover:border-[#E2BFA2] hover:shadow-[0_12px_30px_rgba(21,40,73,0.06)] sm:p-6"
              >
                <h3 className="text-[19px] font-semibold text-[#152849]">
                  {value.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#5B5550]">
                  {value.description}
                </p>
              </article>
            ))}
          </div>

          <article
            data-reveal
            className="lg:col-span-7 rounded-[20px] border border-[#E7D8CB] bg-gradient-to-br from-[#152849] via-[#1b3a66] to-[#0d1b33] p-7 sm:p-9 text-white"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-gold">
              Our Philosophy
            </p>
            <ul className="mt-5 space-y-3.5">
              {PHILOSOPHY.map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-3 text-[14.5px] leading-[1.6] text-white/85"
                >
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
