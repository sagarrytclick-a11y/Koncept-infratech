export const CONTACT_CONFIG = {
  // Update these via .env.local or replace the fallback values below
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+910000000000",
  phoneDisplay: process.env.NEXT_PUBLIC_CONTACT_PHONE_DISPLAY ?? "+91 00000 00000",
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "910000000000",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@konceptinfratech.com",
} as const;

export function getWhatsAppUrl(message?: string) {
  const defaultMsg =
    "Hello Koncept Infratech, I would like to discuss a construction project.";
  const encoded = encodeURIComponent(message ?? defaultMsg);
  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encoded}`;
}
