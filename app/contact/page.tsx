import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, webPageSchema } from "@/lib/seo";

const description =
  "Contact Koncept Infratech for safety audits, fire safety management, electrical, mechanical, and civil works, or to request a site consultation in India.";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description,
  path: "/contact",
  keywords: [
    "Contact Koncept Infratech",
    "safety audit consultation India",
    "fire safety consultation",
    "industrial safety consultant contact",
    "Koncept Infratech office address",
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          title: "Contact Koncept Infratech",
          description,
          path: "/contact",
          type: "ContactPage",
        })}
      />
      <ContactClient />
    </>
  );
}
