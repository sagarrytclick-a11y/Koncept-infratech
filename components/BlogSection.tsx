import Image from "next/image";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blog-data";

export function BlogSection() {
  const featured = BLOG_POSTS.slice(0, 3);

  return (
    <section
      id="blog"
      aria-labelledby="home-blog-heading"
      className="w-full bg-white py-4 sm:py-5"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4 mb-5 sm:mb-6">
          <div>
            <h2
              id="home-blog-heading"
              data-reveal
              className="text-[28px] sm:text-[34px] lg:text-[36px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#152849]"
            >
              Latest from Our Blog
            </h2>
            <p className="mt-2 text-[14.5px] sm:text-[15.5px] text-[#5B5550]">
              Practical insights on industrial safety, fire safety, electrical
              systems, and civil infrastructure.
            </p>
          </div>

          <Link
            href="/blog"
            className="hidden sm:inline-flex items-center gap-1 rounded-full border border-[#E5B89B] bg-white px-5 py-2 text-[14px] font-semibold text-brand-orange transition-all hover:border-brand-orange hover:bg-brand-orange hover:text-white whitespace-nowrap shrink-0"
          >
            <span>View All</span>
            <svg
              className="h-3.5 w-3.5 stroke-[2.4]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {featured.map((post) => (
            <Link
              key={post.slug}
              data-reveal
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-[20px] border border-[#EDE1D5] bg-white transition-all duration-300 hover:border-[#E2BFA2] hover:shadow-[0_12px_32px_rgba(21,40,73,0.07)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                <Image
                  src={post.imageSrc}
                  alt={post.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 370px"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#152849] shadow-sm">
                  {post.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <p className="text-[12px] text-[#7A736C]">
                    {post.date} &middot; {post.readTime}
                  </p>
                  <h3 className="mt-2 text-[17.5px] font-semibold leading-[1.35] text-[#152849] group-hover:text-brand-orange transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.6] text-[#5B5550] line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1 text-[13.5px] font-semibold text-brand-orange">
                  <span>Read Article</span>
                  <svg
                    className="h-3.5 w-3.5 stroke-[2.4] transition-transform duration-200 group-hover:translate-x-0.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 flex justify-center sm:hidden">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E5B89B] bg-white px-6 py-2 text-[14px] font-semibold text-brand-orange hover:border-brand-orange hover:bg-brand-orange hover:text-white"
          >
            <span>View All Blogs</span>
            <svg
              className="h-3.5 w-3.5 stroke-[2.4]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
