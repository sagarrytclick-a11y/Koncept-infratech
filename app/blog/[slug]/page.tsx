import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { JsonLd } from "@/components/JsonLd";
import { BLOG_POSTS, getBlogPost } from "@/lib/blog-data";
import {
  blogPostingSchema,
  breadcrumbSchema,
  buildMetadata,
  publishedIsoDate,
  SITE_URL,
  webPageSchema,
} from "@/lib/seo";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) {
    return {
      title: { absolute: "Article Not Found | Koncept Infratech" },
      robots: { index: false, follow: false },
    };
  }
  const publishedDate = publishedIsoDate(post.date);
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.imageSrc,
    imageAlt: post.imageAlt,
    type: "article",
    keywords: [
      post.title,
      post.category,
      "industrial safety",
      "infrastructure",
      "Koncept Infratech",
    ],
    publishedTime: publishedDate,
    modifiedTime: publishedDate,
    authors: [`${SITE_URL}/about`],
    section: post.category,
    tags: [post.category, "Safety", "Infrastructure"],
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: `${post.title} | Koncept Infratech`,
            description: post.excerpt,
            path: `/blog/${post.slug}`,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          blogPostingSchema(post),
        ]}
      />
      <SiteShell>
      <article className="w-full bg-white py-8 sm:py-12">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr,300px] lg:gap-12">
            <div>
              <Link
                href="/blog"
                className="link-underline mb-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand-orange"
              >
                <span aria-hidden="true">&lsaquo;</span>
                <span>Back to Blog</span>
              </Link>

              <div className="mb-3 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[#FFF5EE] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-orange">
                  {post.category}
                </span>
                <span className="text-[13px] text-[#7A736C]">
                  {post.date} &middot; {post.readTime}
                </span>
              </div>

              <h1 className="text-[26px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#152849] sm:text-[38px]">
                {post.title}
              </h1>

              <div className="relative mt-7 aspect-[16/9] w-full overflow-hidden rounded-[22px] bg-neutral-100">
                <Image
                  src={post.imageSrc}
                  alt={post.imageAlt}
                  fill
                  sizes="(max-width: 820px) 100vw, 820px"
                  className="object-cover object-center"
                />
              </div>

              <div className="mt-8 space-y-5 text-[16px] leading-[1.78] text-[#3B3530]">
                {post.content.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[20px] border border-[#EDE1D5] bg-[#FFF9F4] p-6 sm:flex-row sm:items-center sm:p-8">
                <div>
                  <h2 className="text-[19px] font-semibold text-[#152849]">
                    Need expert advice on safety or infrastructure works?
                  </h2>
                  <p className="mt-1 text-[14px] text-[#5B5550]">
                    Speak with Koncept Infratech for safety audits, consultancy,
                    and project execution guidance.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-brand-orange px-6 text-[14px] font-semibold text-white hover:bg-brand-orange-hover"
                >
                  <span>Contact Us</span>
                  <span aria-hidden="true">&rsaquo;</span>
                </Link>
              </div>
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-24 rounded-[20px] border border-[#EDE1D5] bg-neutral-50 p-6">
                <h3 className="mb-4 text-[18px] font-semibold text-[#152849]">
                  Quick Inquiry
                </h3>
                <p className="mb-6 text-[14px] text-[#5B5550]">
                  Ready to discuss your safety or infrastructure requirement?
                </p>
                <Link
                  href="/contact"
                  className="block h-10 w-full rounded-full bg-brand-orange text-center text-[14px] font-semibold leading-10 text-white hover:bg-brand-orange-hover"
                >
                  Get a Consultation
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <section className="w-full bg-white pb-12">
        <div className="mx-auto w-full max-w-[1200px] border-t border-[#EBE4DD] px-5 pt-8 sm:px-8">
          <h2 className="mb-5 text-[20px] font-semibold text-[#152849]">
            More Articles
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="rounded-[18px] border border-[#EDE1D5] bg-white p-5 transition-colors hover:border-[#E2BFA2]"
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-brand-orange">
                  {item.category}
                </p>
                <h3 className="mt-1.5 text-[16px] font-semibold leading-snug text-[#152849]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[12px] text-[#7A736C]">
                  {item.date} &middot; {item.readTime}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      </SiteShell>
    </>
  );
}
