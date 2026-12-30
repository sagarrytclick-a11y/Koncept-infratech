import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";

interface DetailHeroProps {
  breadcrumb: readonly { label: string; href?: string }[];
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export function DetailHero({
  breadcrumb,
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  secondaryLabel,
  secondaryHref,
}: DetailHeroProps) {
  return (
    <section className="w-full border-b border-[#EDE1D5] bg-[#FFF9F4] py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Breadcrumb items={breadcrumb} />

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-orange">
              {eyebrow}
            </p>
            <h1 className="max-w-[820px] text-[30px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#152849] sm:text-[42px]">
              {title}
            </h1>
            <p className="mt-4 max-w-[680px] text-[15.5px] leading-[1.7] text-[#5B5550]">
              {description}
            </p>
            <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-brand-orange px-6 text-[14.5px] font-semibold text-white shadow-[0_6px_16px_rgba(252,101,3,0.25)] transition-all hover:bg-brand-orange-hover sm:px-7"
              >
                <span>Discuss Your Requirement</span>
                <span aria-hidden="true">&rsaquo;</span>
              </Link>
              <Link
                href={secondaryHref}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-[#D4C7BA] bg-white px-6 text-[14.5px] font-semibold text-[#152849] transition-colors hover:border-brand-orange hover:text-brand-orange"
              >
                <span>{secondaryLabel}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] border border-[#E5D7C9] bg-white p-3 shadow-[0_14px_38px_rgba(21,40,73,0.08)]">
              <div className="relative h-full w-full overflow-hidden rounded-[14px]">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
