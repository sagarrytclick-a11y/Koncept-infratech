import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions | Koncept Infratech",
  description:
    "Terms and conditions governing the use of the Koncept Infratech website and inquiry services.",
};

const SECTIONS = [
  {
    heading: "Use of Website",
    body: "By accessing this website, you agree to use its content solely for informational purposes regarding residential and commercial construction services offered by Koncept Infratech.",
  },
  {
    heading: "Estimates & Project Proposals",
    body: "Any budgets, area references, timelines, or package descriptions displayed online are indicative. Final pricing, scope, material brands, and delivery schedules are governed strictly by the executed project agreement and Bill of Quantities (BOQ).",
  },
  {
    heading: "Intellectual Property",
    body: "All branding, logos, layouts, written guides, and visual media displayed on this website belong to Koncept Infratech or their respective licensed owners and may not be reproduced or redistributed without prior written permission.",
  },
  {
    heading: "User Submissions",
    body: "When submitting contact forms or callback requests, you agree to provide accurate details and authorize Koncept Infratech representatives to reach out regarding your requested construction inquiry.",
  },
  {
    heading: "Changes to Terms",
    body: "Koncept Infratech may update these Terms & Conditions periodically to reflect service or regulatory updates. Continued use of the website constitutes acceptance of the revised terms.",
  },
] as const;

export default function TermsPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal"
      title="Terms & Conditions"
      updatedAt="December 29, 2026"
      intro="Please review these terms carefully before using the Koncept Infratech website or submitting project inquiries. (Sample draft — review with legal counsel before production launch.)"
      sections={SECTIONS}
    />
  );
}
