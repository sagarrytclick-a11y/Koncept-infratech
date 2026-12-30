import {
  ABOUT_COMPANY_DETAILS,
  ABOUT_OBJECTIVES,
  ABOUT_WORK_STEPS,
} from "@/lib/about-data";

export function AboutProcess() {
  return (
    <>
      <section
        id="how-we-work"
        className="w-full scroll-mt-24 bg-white py-10 sm:pb-12"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <h2 className="mb-2 text-[26px] font-semibold tracking-[-0.02em] text-[#152849] sm:text-[32px]">
            How We Work
          </h2>
          <p className="mb-6 max-w-[640px] text-[14.5px] text-[#5B5550] sm:text-[15.5px]">
            A clear, collaborative process keeps every engagement focused on
            safety, compliance, and measurable outcomes.
          </p>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_WORK_STEPS.map((item) => (
              <article
                key={item.step}
                className="flex flex-col rounded-[20px] border border-[#EDE1D5] bg-white p-5 transition-all duration-300 hover:border-[#E2BFA2] hover:shadow-[0_12px_30px_rgba(21,40,73,0.06)] sm:p-6"
              >
                <span className="text-[13px] font-bold tracking-[0.12em] text-brand-orange">
                  {item.step}
                </span>
                <h3 className="mt-3 text-[18px] font-semibold leading-snug text-[#152849]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#5B5550]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-white pb-10 sm:pb-12">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="rounded-[24px] border border-[#EDE1D5] bg-[#FFF9F4] p-5 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-orange">
                  Company Details
                </p>
                <h2 className="mt-3 text-[24px] font-semibold leading-tight text-[#152849] sm:text-[28px]">
                  Registered Identity
                </h2>
                <dl className="mt-5 space-y-3">
                  {ABOUT_COMPANY_DETAILS.map((detail) => (
                    <div
                      key={detail.label}
                      className="flex flex-col gap-0.5 border-b border-[#EADCD0] pb-2.5 last:border-b-0"
                    >
                      <dt className="text-[12px] uppercase tracking-[0.08em] text-[#7A736C]">
                        {detail.label}
                      </dt>
                      <dd className="break-words text-[14.5px] font-medium text-[#152849]">
                        {detail.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="lg:col-span-7 lg:border-l lg:border-[#EADCD0] lg:pl-8">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-orange">
                  Business Objectives
                </p>
                <h2 className="mt-3 text-[24px] font-semibold leading-tight text-[#152849] sm:text-[28px]">
                  What Drives Us
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {ABOUT_OBJECTIVES.map((objective) => (
                    <li
                      key={objective}
                      className="flex items-start gap-3 text-[14.5px] leading-[1.65] text-[#5B5550]"
                    >
                      <span className="mt-[8px] h-2 w-2 shrink-0 rounded-full bg-brand-orange" />
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
