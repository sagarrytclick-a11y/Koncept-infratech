import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";
import { JsonLd } from "@/components/JsonLd";
import {
  buildMetadata,
  faqPageSchema,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
  webPageSchema,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `${SITE_NAME} | ${SITE_TAGLINE}`,
  description: SITE_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
  keywords: [
    "Koncept Infratech",
    "industrial safety consulting India",
    "safety audit services",
    "fire safety management company",
    "electrical mechanical civil contractor",
    "infrastructure development India",
    "EHS safety training",
  ],
});

export default function Home() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: `${SITE_NAME} | ${SITE_TAGLINE}`,
            description: SITE_DESCRIPTION,
            path: "/",
          }),
          faqPageSchema(),
        ]}
      />
      <HomeClient />
    </>
  );
}
