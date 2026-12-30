import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { BLOG_POSTS, getBlogPost } from "@/lib/blog-data";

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
    return { title: "Article Not Found | Koncept Infratech" };
  }
  return {
    title: `${post.title} | Koncept Infratech`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BlogDetailContent slug={slug} />
    </Suspense>
  );
}

async function BlogDetailContent({ slug }: { slug: string }) {
  const post = getBlogPost(slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(
    0,
    2
  );

  return (
    <SiteShell>
      <article className="w-full bg-white py-8 sm:py-12">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr,300px] gap-12">
            <div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand-orange link-underline mb-6"
              >
                <span aria-hidden="true">&lsaquo;</span>
                <span>Back to Blog</span>
              </Link>

              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="rounded-full bg-[#FFF5EE] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-orange">
                  {post.category}
                </span>
                <span className="text-[13px] text-[#7A736C]">
                  {post.date} &middot; {post.readTime}
                </span>
              </div>

              <h1 className="text-[28px] sm:text-[38px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#152849]">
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

              <div className="mt-10 rounded-[20px] border border-[#EDE1D5] bg-[#FFF9F4] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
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
                <h3 className="text-[18px] font-semibold text-[#152849] mb-4">
                  Quick Inquiry
                </h3>
                <p className="text-[14px] text-[#5B5550] mb-6">
                  Ready to discuss your safety or infrastructure requirement?
                </p>
                <Link
                  href="/contact"
                  className="block w-full text-center h-10 leading-10 rounded-full bg-brand-orange text-[14px] font-semibold text-white hover:bg-brand-orange-hover"
                >
                  Get a Consultation
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <section className="w-full bg-white pb-12">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 border-t border-[#EBE4DD] pt-8">
          <h2 className="text-[20px] font-semibold text-[#152849] mb-5">
            More Articles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="rounded-[18px] border border-[#EDE1D5] bg-white p-5 hover:border-[#E2BFA2] transition-colors"
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-brand-orange">
                  {item.category}
                </p>
                <h3 className="mt-1.5 text-[16px] font-semibold text-[#152849] leading-snug">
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
  );
}
