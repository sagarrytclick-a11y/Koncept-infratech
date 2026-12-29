import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Disclaimer | Koncept Infratech",
  description:
    "Legal disclaimer regarding visuals, indicative estimates, and informational content on the Koncept Infratech website.",
};

const SECTIONS = [
  {
    heading: "General Information Only",
    body: "Information published on this website—including blog articles, guides, and FAQs—is intended for general awareness and planning purposes and does not constitute engineering, architectural, legal, or financial advice.",
  },
  {
    heading: "Architectural Visuals & Representations",
    body: "Renders, photographs, videos, floor concepts, and showcase cards may include illustrative representations for visual reference. Actual built output depends on approved structural drawings, site conditions, municipal regulations, and selected material specifications.",
  },
  {
    heading: "Indicative Metrics & Cost Guides",
    body: "Any figures, timelines, or per-sq.ft. ranges referenced on this website vary by city, soil condition, design complexity, and prevailing market rates. Confirm exact deliverables in your signed project contract.",
  },
  {
    heading: "External References & Partners",
    body: "References to financing options, banking partners, or third-party resources do not constitute endorsement or guarantee of loan approval, interest rates, or third-party service terms.",
  },
  {
    heading: "Limitation of Liability",
    body: "Koncept Infratech shall not be held liable for decisions made solely on the basis of general website content without formal site inspection, engineering review, and a written agreement.",
  },
] as const;

export default function DisclaimerPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal"
      title="Disclaimer"
      updatedAt="December 29, 2026"
      intro="This disclaimer explains the scope and limitations of content presented across the Koncept Infratech website. (Sample draft — review with legal counsel before production launch.)"
      sections={SECTIONS}
    />
  );
}
