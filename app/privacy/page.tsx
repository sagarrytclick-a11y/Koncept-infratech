import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy | Koncept Infratech",
  description:
    "How Koncept Infratech collects, uses, and protects personal information submitted through our website.",
};

const SECTIONS = [
  {
    heading: "Information We Collect",
    body: "When you fill out consultation or contact forms, we may collect your name, phone number, email address, preferred city, project category, and any optional notes you choose to share.",
  },
  {
    heading: "How We Use Your Information",
    body: "We use submitted details to respond to inquiries, schedule consultations or site visits, prepare indicative estimates, and improve our website experience and communication quality.",
  },
  {
    heading: "Data Sharing & Protection",
    body: "Koncept Infratech does not sell personal contact details to third parties. Information may be shared strictly with authorized internal teams or project advisors needed to fulfill your inquiry, protected with reasonable technical and organizational safeguards.",
  },
  {
    heading: "Cookies & Analytics",
    body: "Basic cookies or essential browser storage may be used to remember preferences such as your selected city and to understand overall site performance.",
  },
  {
    heading: "Your Choices & Contact",
    body: "You may request access, correction, or deletion of your submitted contact information at any time by reaching out to us through the Contact page or official support email.",
  },
] as const;

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal"
      title="Privacy Policy"
      updatedAt="December 29, 2026"
      intro="Your privacy matters to Koncept Infratech. This policy outlines how inquiry details are handled on this website. (Sample draft — review with legal counsel before production launch.)"
      sections={SECTIONS}
    />
  );
}
