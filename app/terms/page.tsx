import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, webPageSchema } from "@/lib/seo";

const description =
  "Terms and conditions governing the use of the Koncept Infratech website and inquiry services.";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description,
  path: "/terms",
});

const SECTIONS = [
  {
    heading: "Use of Website",
    body: "By accessing this website, you agree to use its content solely for informational purposes regarding safety consulting, audits, fire safety management, and electrical, mechanical, and civil works services offered by Koncept Infratech Private Limited.",
  },
  {
    heading: "Proposals & Scope of Work",
    body: "Any service descriptions, timelines, or scope summaries displayed online are indicative. Final scope, commercials, deliverables, and schedules are governed strictly by the executed service agreement or work order issued by Koncept Infratech Private Limited.",
  },
  {
    heading: "Intellectual Property",
    body: "All branding, logos, layouts, written content, and visual media displayed on this website belong to Koncept Infratech Private Limited or their respective licensed owners and may not be reproduced without written permission.",
  },
  {
    heading: "Limitation of Liability",
    body: "Information on this website is provided on an as-is basis. Koncept Infratech Private Limited shall not be liable for any loss arising from reliance on general website content without a formal engagement or site-specific assessment.",
  },
  {
    heading: "Governing Law",
    body: "These terms are governed by the laws of India, and any disputes are subject to the jurisdiction of the competent courts in Bihar, India.",
  },
] as const;

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          title: "Terms & Conditions | Koncept Infratech",
          description,
          path: "/terms",
        })}
      />
      <LegalPageLayout
        eyebrow="Legal"
        title="Terms & Conditions"
        updatedAt="December 2026"
        intro="Please read these terms carefully before using the Koncept Infratech website or submitting an inquiry."
        sections={SECTIONS}
      />
    </>
  );
}
