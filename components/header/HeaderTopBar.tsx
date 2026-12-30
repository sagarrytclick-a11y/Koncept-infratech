import { MailIcon, PhoneIcon, PinIcon } from "@/components/icons";
import { CONTACT_CONFIG, REGISTERED_OFFICE } from "@/lib/contact-config";

export function HeaderTopBar() {
  return (
    <div className="w-full bg-[#152849] text-white">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-3 px-4 py-2 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-semibold text-white/90 sm:gap-x-4 sm:text-[13.5px]">
          <a
            href={`tel:${CONTACT_CONFIG.phone}`}
            className="flex items-center gap-1.5 transition-colors hover:text-brand-gold"
          >
            <PhoneIcon className="h-3.5 w-3.5 text-brand-orange sm:h-4 sm:w-4" />
            <span className="whitespace-nowrap">{CONTACT_CONFIG.phoneDisplay}</span>
          </a>
          <a
            href={`mailto:${CONTACT_CONFIG.email}`}
            className="flex min-w-0 items-center gap-1.5 transition-colors hover:text-brand-gold"
          >
            <MailIcon className="h-3.5 w-3.5 shrink-0 text-brand-orange sm:h-4 sm:w-4" />
            <span className="break-all">{CONTACT_CONFIG.email}</span>
          </a>
        </div>

        <div className="hidden min-w-0 items-center gap-1.5 text-[13.5px] font-semibold text-white/80 lg:flex">
          <PinIcon className="h-4 w-4 shrink-0 text-brand-orange" />
          <span className="truncate">{REGISTERED_OFFICE}</span>
        </div>
      </div>
    </div>
  );
}
