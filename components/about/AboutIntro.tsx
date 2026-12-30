import Image from "next/image";
import Link from "next/link";

const TAGS = [
  "Safety Program Management",
  "Audits & Inspection",
  "Fire Safety Management",
] as const;

export function AboutIntro() {
  return (
    <section
      id="who-we-are"
      className="w-full scroll-mt-24 border-b border-[#EDE1D5] bg-[#FFF9F4] py-10 sm:py-14"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-brand-orange">
            Who We Are
          </p>
          <h1 className="text-[30px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#152849] sm:text-[42px] lg:text-[46px]">
            Safety, Electrical, Mechanical &amp; Civil Solutions for
            Infrastructure
          </h1>
          <p className="mt-4 max-w-[620px] text-[15.5px] leading-[1.68] text-[#5B5550]">
            Koncept Infratech Private Limited is a dynamic and innovative firm
            specializing in Safety, Electrical, Mechanical, and Civil works.
            Established in 2021, we deliver comprehensive solutions with a
            commitment to excellence, safety, and sustainability across
            infrastructure and industrial projects.
          </p>
          <p className="mt-3 max-w-[620px] text-[15.5px] leading-[1.68] text-[#5B5550]">
            Our primary focus remains on infrastructure projects and industrial
            safety — including audits, training, fire safety management, and
            end-to-end engineering services — supported by a dedicated in-house
            equipment suite.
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
          <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-brand-orange px-7 text-[14.5px] font-semibold text-white shadow-[0_6px_16px_rgba(252,101,3,0.25)] transition-all hover:bg-brand-orange-hover"
            >
              <span>Talk to Our Team</span>
              <span aria-hidden="true">&rsaquo;</span>
            </Link>
            <Link
              href="/industries"
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-[#D4C7BA] bg-white px-6 text-[14.5px] font-semibold text-[#152849] transition-colors hover:border-brand-orange hover:text-brand-orange"
            >
              <span>Industries We Serve</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] border border-[#E5D7C9] bg-white p-3 shadow-[0_14px_38px_rgba(21,40,73,0.08)]">
            <div className="relative h-full w-full overflow-hidden rounded-[14px]">
              <Image
                src="https://i.pinimg.com/1200x/b0/79/c8/b079c800204c9319b27a8a31cfe2cf11.jpg"
                alt="Koncept Infratech industrial safety and infrastructure works"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
