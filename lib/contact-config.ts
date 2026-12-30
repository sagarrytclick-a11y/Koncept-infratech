export const CONTACT_CONFIG = {
  // Update these via .env.local or replace the fallback values below
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+919999616911",
  phoneDisplay: process.env.NEXT_PUBLIC_CONTACT_PHONE_DISPLAY ?? "+91 99996 16911",
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919999616911",
  email:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ??
    "konceptinfratechindia@gmail.com",
} as const;

export const OFFICES = [
  {
    title: "Registered Office",
    address:
      "Pandey Niwas, Near Bablu Petroleum, Banjari, Gopalganj, Bihar – 841428",
  },
  {
    title: "Branch Office — Kolkata",
    address:
      "14th Floor, 22 Module, Bengal Eco, Intelligent Park, Sector V, Salt Lake, Kolkata – 700091",
  },
  {
    title: "Branch Office — Noida",
    address:
      "Wave One, Office No. 20 & 21, Silver Wing, 24th Floor, Sector 18, Noida – 201301",
  },
] as const;

export const REGISTERED_OFFICE = OFFICES[0].address;

export function getWhatsAppUrl(message?: string) {
  const defaultMsg =
    "Hello Koncept Infratech, I would like to discuss a safety, electrical, mechanical or civil works requirement.";
  const encoded = encodeURIComponent(message ?? defaultMsg);
  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encoded}`;
}
