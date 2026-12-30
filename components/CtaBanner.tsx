import Link from "next/link";

interface CtaBannerProps {
  heading: string;
  description: string;
  actionLabel: string;
  href?: string;
}

export function CtaBanner({
  heading,
  description,
  actionLabel,
  href = "/contact",
}: CtaBannerProps) {
  return (
    <section className="w-full bg-white pb-10 sm:pb-14">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[24px] bg-[#152849] px-7 py-10 text-white sm:px-12 sm:py-12 md:flex-row md:items-center">
          <div>
            <h2 className="text-[24px] font-semibold leading-tight sm:text-[30px]">
              {heading}
            </h2>
            <p className="mt-2 max-w-[620px] text-[15px] text-white/75">
              {description}
            </p>
          </div>
          <Link
            href={href}
            className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-brand-orange px-7 text-[14.5px] font-semibold text-white transition-colors hover:bg-brand-orange-hover"
          >
            <span>{actionLabel}</span>
            <span aria-hidden="true">&rsaquo;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
