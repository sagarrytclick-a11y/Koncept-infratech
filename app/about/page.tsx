import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { JsonLd } from "@/components/JsonLd";
import { VisualShowcase } from "@/components/VisualShowcase";
import { CtaBanner } from "@/components/CtaBanner";
import { AboutExperts } from "@/components/about/AboutExperts";
import { AboutIntro } from "@/components/about/AboutIntro";
import { AboutProcess } from "@/components/about/AboutProcess";
import { AboutVisionValues } from "@/components/about/AboutVisionValues";
import { buildMetadata, webPageSchema } from "@/lib/seo";

const description =
  "Learn about Koncept Infratech Private Limited — an infrastructure and industrial safety firm specializing in Safety, Electrical, Mechanical, and Civil works across India.";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description,
  path: "/about",
  keywords: [
    "About Koncept Infratech",
    "Koncept Infratech Private Limited",
    "industrial safety company India",
    "infrastructure engineering firm",
    "safety consultants Bihar",
  ],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          title: "About Koncept Infratech",
          description,
          path: "/about",
          type: "AboutPage",
        })}
      />
      <SiteShell>
        <AboutIntro />
        <AboutVisionValues />
        <VisualShowcase
          eyebrow="On the Ground"
          heading="Practical Engineering for Real-World Operations"
          description="Our teams support industrial facilities, public institutions, and commercial developments with safety-first execution and dependable engineering."
        />
        <AboutExperts />
        <AboutProcess />
        <CtaBanner
          heading="Looking for a safety or infrastructure partner?"
          description="Talk to us about audits, fire safety, electrical, mechanical, or civil works requirements."
          actionLabel="Contact Us"
        />
      </SiteShell>
    </>
  );
}
