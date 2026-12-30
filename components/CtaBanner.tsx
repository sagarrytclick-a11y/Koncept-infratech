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
        <div className="flex flex-col items-start justify-between gap-6 rounded-[20px] bg-[#152849] px-5 py-8 text-white sm:rounded-[24px] sm:px-12 sm:py-12 md:flex-row md:items-center">
          <div>
            <h2 className="text-[22px] font-semibold leading-tight sm:text-[30px]">
              {heading}
            </h2>
            <p className="mt-2 max-w-[620px] text-[14.5px] text-white/75 sm:text-[15px]">
              {description}
            </p>
          </div>
          <Link
            href={href}
            className="inline-flex h-11 w-full shrink-0 items-center justify-center gap-1.5 rounded-full bg-brand-orange px-7 text-[14.5px] font-semibold text-white transition-colors hover:bg-brand-orange-hover sm:w-auto"
          >
            <span>{actionLabel}</span>
            <span aria-hidden="true">&rsaquo;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
