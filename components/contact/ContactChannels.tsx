import { CONTACT_CONFIG } from "@/lib/contact-config";

const CONTACT_CHANNELS = [
  {
    title: "Project Consultation",
    detail:
      "Safety audits, electrical & mechanical systems, civil works, and fire safety solutions",
    meta: "Mon – Sat · 9:30 AM – 6:30 PM",
  },
  {
    title: "Email Inquiries",
    detail: "Send project briefs, tender documents, or audit requirements",
    meta: CONTACT_CONFIG.email,
  },
  {
    title: "Phone Support",
    detail: "Speak directly with Mr. Rajeev Ranjan",
    meta: CONTACT_CONFIG.phoneDisplay,
  },
] as const;

export function ContactChannels() {
  return (
    <div className="space-y-4 sm:space-y-5 lg:col-span-5">
      {CONTACT_CHANNELS.map((item) => (
        <div
          key={item.title}
          className="rounded-[20px] border border-[#EDE1D5] bg-[#FFF9F4] p-5 sm:p-6"
        >
          <h2 className="text-[17px] font-semibold text-[#152849]">
            {item.title}
          </h2>
          <p className="mt-1.5 text-[14px] text-[#5B5550]">{item.detail}</p>
          <p className="mt-3 break-words text-[13.5px] font-semibold text-brand-orange">
            {item.meta}
          </p>
        </div>
      ))}
    </div>
  );
}
