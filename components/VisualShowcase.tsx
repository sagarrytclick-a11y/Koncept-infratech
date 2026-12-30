import Image from "next/image";

const DEFAULT_ITEMS = [
  {
    src: "https://i.pinimg.com/1200x/19/44/56/194456c992e5eeb99c266f66a0856abd.jpg",
    alt: "Industrial and infrastructure project",
    label: "Industrial & Infrastructure",
  },
  {
    src: "https://i.pinimg.com/1200x/39/df/a4/39dfa41d3563f27fa056f90f67fcf693.jpg",
    alt: "Institutional and public facilities project",
    label: "Institutional & Public Facilities",
  },
  {
    src: "https://i.pinimg.com/1200x/ad/94/47/ad944700a64af775ef3fa4f84a3c3fd4.jpg",
    alt: "Commercial and institutional project",
    label: "Commercial & Institutional Projects",
  },
] as const;

interface VisualShowcaseProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
}

export function VisualShowcase({
  eyebrow = "On the Ground",
  heading = "Engineering Expertise Across Infrastructure & Industry",
  description = "From industrial facilities and public institutions to commercial developments, our teams work where safety, compliance, and reliability matter most.",
}: VisualShowcaseProps) {
  return (
    <section
      aria-labelledby="visual-showcase-heading"
      className="w-full bg-white py-8 sm:py-10"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="mb-5 sm:mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-orange">
              {eyebrow}
            </p>
            <h2
              id="visual-showcase-heading"
              data-reveal
              className="mt-2 max-w-[620px] text-[26px] sm:text-[32px] lg:text-[34px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#152849]"
            >
              {heading}
            </h2>
          </div>
          <p className="max-w-[420px] text-[14px] leading-[1.65] text-[#5B5550] sm:text-right">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {DEFAULT_ITEMS.map((item) => (
            <figure
              key={item.label}
              data-reveal
              className="group relative aspect-[16/10] sm:aspect-[4/3] overflow-hidden rounded-[20px] border border-[#EDE1D5] bg-[#152849]"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, 380px"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0d1b33]/85 via-[#0d1b33]/15 to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-white/85 backdrop-blur-sm">
                  {item.label}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
