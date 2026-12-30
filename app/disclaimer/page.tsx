import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, webPageSchema } from "@/lib/seo";

const description =
  "Legal disclaimer regarding content, service information, and technical references on the Koncept Infratech website.";

export const metadata: Metadata = buildMetadata({
  title: "Disclaimer",
  description,
  path: "/disclaimer",
});

const SECTIONS = [
  {
    heading: "General Information Only",
    body: "Information published on this website—including articles, guides, and FAQs—is intended for general awareness and planning purposes and does not constitute statutory, safety, engineering, legal, or financial advice.",
  },
  {
    heading: "Service Scope & Site Conditions",
    body: "Final recommendations for safety audits, fire safety systems, electrical, mechanical, or civil works depend on site-specific conditions, applicable standards, statutory requirements, and the formal scope agreed with Koncept Infratech Private Limited.",
  },
  {
    heading: "Indicative References",
    body: "Any timelines, service descriptions, or compliance references shown on this website are indicative and may change based on project requirements and prevailing regulations. Confirm exact deliverables in your signed work order or contract.",
  },
  {
    heading: "External Links",
    body: "Where this website references third-party standards, tools, or resources, those are provided for convenience only and do not imply endorsement or responsibility for third-party content.",
  },
] as const;

export default function DisclaimerPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          title: "Disclaimer | Koncept Infratech",
          description,
          path: "/disclaimer",
        })}
      />
      <LegalPageLayout
        eyebrow="Legal"
        title="Disclaimer"
        updatedAt="December 2026"
        intro="Please note the limitations and scope of information published on the Koncept Infratech website."
        sections={SECTIONS}
      />
    </>
  );
}
