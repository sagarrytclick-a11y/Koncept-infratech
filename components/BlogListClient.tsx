"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SiteShell } from "@/components/SiteShell";
import { BLOG_POSTS } from "@/lib/blog-data";

const CATEGORIES = ["All", "Safety", "Fire Safety", "Electrical", "Civil Works"] as const;

export function BlogListClient() {
  const [selected, setSelected] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    selected === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selected);

  return (
    <SiteShell>
      <section className="w-full bg-[#FFF9F4] border-b border-[#EDE1D5] py-10 sm:py-14">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-orange mb-2.5">
            Koncept Infratech Blog
          </p>
          <h1 className="text-[32px] sm:text-[42px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#152849]">
            Safety &amp; Infrastructure Insights
          </h1>
          <p className="mt-3 max-w-[620px] text-[15.5px] leading-[1.65] text-[#5B5550]">
            Practical articles on industrial safety, fire safety management,
            electrical systems, and civil infrastructure development.
          </p>

          {/* Category Filters */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            {CATEGORIES.map((category) => {
              const active = selected === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelected(category)}
                  className={`rounded-full px-5 py-2 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-brand-orange text-white shadow-sm"
                      : "border border-[#E2D6CB] bg-white text-[#152849] hover:border-brand-orange hover:text-brand-orange"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-[20px] border border-[#EDE1D5] bg-white transition-all duration-300 hover:border-[#E2BFA2] hover:shadow-[0_12px_32px_rgba(21,40,73,0.07)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                  <Image
                    src={post.imageSrc}
                    alt={post.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 370px"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#152849] shadow-sm">
                    {post.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[12px] text-[#7A736C]">
                      {post.date} &middot; {post.readTime}
                    </p>
                    <h2 className="mt-2 text-[18px] font-semibold leading-[1.35] text-[#152849] group-hover:text-brand-orange transition-colors">
                      {post.title}
                    </h2>
                    <p className="mt-2.5 text-[14px] leading-[1.6] text-[#5B5550]">
                      {post.excerpt}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1 text-[13.5px] font-semibold text-brand-orange">
                    <span>Read Article</span>
                    <span aria-hidden="true">&rsaquo;</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
