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

export function getWhatsAppUrl(message?: string) {
  const defaultMsg =
    "Hello Koncept Infratech, I would like to discuss a safety, electrical, mechanical or civil works requirement.";
  const encoded = encodeURIComponent(message ?? defaultMsg);
  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encoded}`;
}
