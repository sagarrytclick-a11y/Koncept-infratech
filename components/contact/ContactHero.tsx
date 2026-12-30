import Image from "next/image";

const TAGS = [
  "Safety Audits",
  "Fire Safety Management",
  "Electrical & Mechanical",
  "Civil Works",
] as const;

export function ContactHero() {
  return (
    <section className="w-full border-b border-[#EDE1D5] bg-[#FFF9F4] py-10 sm:py-14">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-orange">
            Contact Us
          </p>
          <h1 className="text-[32px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#152849] sm:text-[42px]">
            Let&apos;s Discuss Your Next Project
          </h1>
          <p className="mt-3 max-w-[640px] text-[15.5px] leading-[1.65] text-[#5B5550]">
            Share your audit requirements, project scope, or infrastructure
            needs and our team will get back to you.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {TAGS.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#E2D6CB] bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-[#152849]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] border border-[#E5D7C9] bg-white p-3 shadow-[0_14px_38px_rgba(21,40,73,0.08)]">
            <div className="relative h-full w-full overflow-hidden rounded-[14px]">
              <Image
                src="https://i.pinimg.com/736x/f1/54/2b/f1542b651427c02bbf031658a2c3cc46.jpg"
                alt="Infrastructure and industrial project site"
                fill
                sizes="(max-width: 1024px) 100vw, 460px"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
