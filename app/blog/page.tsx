import type { Metadata } from "next";
import { BlogListClient } from "@/components/BlogListClient";

export const metadata: Metadata = {
  title: "Blog & Guides | Koncept Infratech",
  description:
    "Read practical insights on industrial safety, fire safety management, electrical systems, and civil infrastructure from Koncept Infratech.",
};

export default function BlogPage() {
  return <BlogListClient />;
}
