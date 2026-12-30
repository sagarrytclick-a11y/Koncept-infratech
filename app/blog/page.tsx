import type { Metadata } from "next";
import { BlogListClient } from "@/components/BlogListClient";
import { JsonLd } from "@/components/JsonLd";
import { blogSchema, buildMetadata, webPageSchema } from "@/lib/seo";

const description =
  "Read practical insights on industrial safety, fire safety management, electrical systems, and civil infrastructure from Koncept Infratech.";

export const metadata: Metadata = buildMetadata({
  title: "Safety & Infrastructure Blog",
  description,
  path: "/blog",
  keywords: [
    "industrial safety blog",
    "safety audit guides",
    "fire safety management articles",
    "electrical safety tips",
    "civil infrastructure insights",
    "Koncept Infratech blog",
  ],
});

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: "Koncept Infratech Safety & Infrastructure Blog",
            description,
            path: "/blog",
            type: "CollectionPage",
          }),
          blogSchema(),
        ]}
      />
      <BlogListClient />
    </>
  );
}
