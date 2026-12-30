import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, webPageSchema } from "@/lib/seo";

const description =
  "How Koncept Infratech collects, uses, and protects personal information submitted through our website.";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description,
  path: "/privacy",
});

const SECTIONS = [
  {
    heading: "Information We Collect",
    body: "When you fill out consultation or contact forms, we may collect your name, phone number, email address, service category, organization details, and any optional notes you choose to share.",
  },
  {
    heading: "How We Use Your Information",
    body: "We use submitted details to respond to inquiries, schedule consultations or site assessments, prepare service proposals, and improve our website experience and communication quality.",
  },
  {
    heading: "Data Sharing & Protection",
    body: "Koncept Infratech Private Limited does not sell personal contact details to third parties. Information may be shared strictly with authorized internal teams or project partners needed to fulfil your inquiry, and only to the extent required.",
  },
  {
    heading: "Cookies & Essential Storage",
    body: "Basic cookies or essential browser storage may be used to ensure proper site functionality and understand overall site performance. We do not use intrusive tracking for advertising.",
  },
  {
    heading: "Your Choices",
    body: "You may request access, correction, or deletion of your submitted contact information by writing to konceptinfratechindia@gmail.com.",
  },
] as const;

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          title: "Privacy Policy | Koncept Infratech",
          description,
          path: "/privacy",
        })}
      />
      <LegalPageLayout
        eyebrow="Legal"
        title="Privacy Policy"
        updatedAt="December 2026"
        intro="This policy explains how Koncept Infratech Private Limited handles information shared through this website."
        sections={SECTIONS}
      />
    </>
  );
}
