import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { SiteShell } from "@/components/SiteShell";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { BLOG_POSTS } from "@/lib/blog-data";
import { INDUSTRIES } from "@/lib/industries";
import { SERVICES } from "@/lib/services";
import { buildMetadata, webPageSchema } from "@/lib/seo";

const description =
  "Browse all pages, services, industries, and insights available on the Koncept Infratech website.";

export const metadata: Metadata = buildMetadata({
  title: "Sitemap",
  description,
  path: "/sitemap",
  keywords: [
    "Koncept Infratech sitemap",
    "website pages",
    "services and industries directory",
  ],
});

const COMPANY_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Experts", href: "/about#our-experts" },
  { label: "How We Work", href: "/about#how-we-work" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
] as const;

const SERVICE_LINKS = [
  { label: "What We Do", href: "/#what-we-build" },
  { label: "Fire Safety Management", href: "/#fire-safety" },
  { label: "Safety & Audits", href: "/#audits" },
  { label: "Quality Control & Equipment", href: "/#quality-checks" },
  { label: "Key Differentiators", href: "/#why-koncept" },
  { label: "FAQs", href: "/#faq" },
] as const;

const LEGAL_LINKS = [
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Disclaimer", href: "/disclaimer" },
] as const;

function SitemapLink({
  href,
  children,
  className = "text-[14px]",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`${className} leading-snug text-[#5B5550] transition-colors hover:text-brand-orange`}
    >
      {children}
    </Link>
  );
}

function SitemapCard({
  title,
  href,
  className = "",
  children,
}: {
  title: string;
  href?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`rounded-[20px] border border-[#EDE1D5] p-5 sm:p-6 ${className}`}
    >
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-[19px] font-semibold text-[#152849]">{title}</h2>
        {href && (
          <Link
            href={href}
            className="text-[13px] font-semibold text-brand-orange hover:text-brand-orange-hover"
          >
            View all
          </Link>
        )}
      </div>
      {children}
    </div>
  );
}

export default function SitemapPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          title: "Sitemap | Koncept Infratech",
          description,
          path: "/sitemap",
        })}
      />
      <SiteShell>
      <PageHero
        eyebrow="Sitemap"
        title="Everything on Koncept Infratech"
        description="Quickly find the page, service, industry, or article you are looking for."
      />

      <section className="w-full bg-white py-10 sm:py-12">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-5 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-3">
          <SitemapCard title="Company" className="bg-[#FFF9F4]">
            <ul className="mt-4 space-y-2.5">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <SitemapLink href={link.href}>{link.label}</SitemapLink>
                </li>
              ))}
            </ul>
          </SitemapCard>

          <SitemapCard
            title="Services & Solutions"
            href="/services"
            className="bg-[#FFF9F4]"
          >
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <SitemapLink href={`/services/${service.slug}`}>
                    {service.label}
                  </SitemapLink>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-[#E7DCD2] pt-4">
              <ul className="space-y-2.5">
                {SERVICE_LINKS.map((link) => (
                  <li key={link.href}>
                    <SitemapLink href={link.href} className="text-[13.5px]">
                      {link.label}
                    </SitemapLink>
                  </li>
                ))}
              </ul>
            </div>
          </SitemapCard>

          <SitemapCard title="Legal & Information" className="bg-[#FFF9F4]">
            <ul className="mt-4 space-y-2.5">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <SitemapLink href={link.href}>{link.label}</SitemapLink>
                </li>
              ))}
              <li>
                <Link
                  href="/sitemap"
                  className="text-[14px] font-medium text-brand-orange"
                >
                  Sitemap
                </Link>
              </li>
            </ul>
          </SitemapCard>

          <SitemapCard
            title="Industries We Serve"
            href="/industries"
            className="bg-white md:col-span-2"
          >
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-3">
              {INDUSTRIES.map((industry) => (
                <li key={industry.slug}>
                  <SitemapLink
                    href={`/industries/${industry.slug}`}
                    className="text-[13.5px]"
                  >
                    {industry.name}
                  </SitemapLink>
                </li>
              ))}
            </ul>
          </SitemapCard>

          <SitemapCard title="Insights" href="/blog" className="bg-white">
            <ul className="mt-4 space-y-2.5">
              {BLOG_POSTS.map((post) => (
                <li key={post.slug}>
                  <SitemapLink
                    href={`/blog/${post.slug}`}
                    className="text-[13.5px]"
                  >
                    {post.title}
                  </SitemapLink>
                </li>
              ))}
            </ul>
          </SitemapCard>
        </div>
      </section>
      </SiteShell>
    </>
  );
}
