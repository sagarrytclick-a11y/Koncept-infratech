import type { Metadata } from "next";
import { BlogListClient } from "@/components/BlogListClient";

export const metadata: Metadata = {
  title: "Blog & Guides | Koncept Infratech",
  description:
    "Read construction guides on cost planning, structural quality checks, turnkey contracts, and commercial spaces from Koncept Infratech.",
};

export default function BlogPage() {
  return <BlogListClient />;
}
