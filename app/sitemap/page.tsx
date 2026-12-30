import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { INDUSTRIES } from "@/lib/industries";
import { SERVICES } from "@/lib/services";
import { BLOG_POSTS } from "@/lib/blog-data";

export const metadata: Metadata = {
  title: "Sitemap | Koncept Infratech",
  description:
    "Browse all pages, services, industries, and insights available on the Koncept Infratech website.",
};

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

export default function SitemapPage() {
  return (
    <SiteShell>
      <section className="w-full bg-[#FFF9F4] border-b border-[#EDE1D5] py-10 sm:py-14">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-orange mb-2.5">
            Sitemap
          </p>
          <h1 className="text-[32px] sm:text-[42px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#152849]">
            Everything on Koncept Infratech
          </h1>
          <p className="mt-3 max-w-[640px] text-[15.5px] leading-[1.65] text-[#5B5550]">
            Quickly find the page, service, industry, or article you are looking
            for.
          </p>
        </div>
      </section>

      <section className="w-full bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Company */}
          <div className="rounded-[20px] border border-[#EDE1D5] bg-[#FFF9F4] p-6">
            <h2 className="text-[19px] font-semibold text-[#152849]">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-[#5B5550] hover:text-brand-orange transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="rounded-[20px] border border-[#EDE1D5] bg-[#FFF9F4] p-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-[19px] font-semibold text-[#152849]">
                Services &amp; Solutions
              </h2>
              <Link
                href="/services"
                className="text-[13px] font-semibold text-brand-orange hover:text-brand-orange-hover"
              >
                View all
              </Link>
            </div>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-[14px] text-[#5B5550] hover:text-brand-orange transition-colors"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-[#E7DCD2] pt-4">
              <ul className="space-y-2.5">
                {SERVICE_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[13.5px] text-[#5B5550] hover:text-brand-orange transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Legal */}
          <div className="rounded-[20px] border border-[#EDE1D5] bg-[#FFF9F4] p-6">
            <h2 className="text-[19px] font-semibold text-[#152849]">
              Legal &amp; Information
            </h2>
            <ul className="mt-4 space-y-2.5">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-[#5B5550] hover:text-brand-orange transition-colors"
                  >
                    {link.label}
                  </Link>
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
          </div>

          {/* Industries */}
          <div className="rounded-[20px] border border-[#EDE1D5] bg-white p-6 md:col-span-2">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-[19px] font-semibold text-[#152849]">
                Industries We Serve
              </h2>
              <Link
                href="/industries"
                className="text-[13px] font-semibold text-brand-orange hover:text-brand-orange-hover"
              >
                View all
              </Link>
            </div>
            <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2.5">
              {INDUSTRIES.map((industry) => (
                <li key={industry.slug}>
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="text-[13.5px] text-[#5B5550] hover:text-brand-orange transition-colors"
                  >
                    {industry.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Insights */}
          <div className="rounded-[20px] border border-[#EDE1D5] bg-white p-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-[19px] font-semibold text-[#152849]">
                Insights
              </h2>
              <Link
                href="/blog"
                className="text-[13px] font-semibold text-brand-orange hover:text-brand-orange-hover"
              >
                View all
              </Link>
            </div>
            <ul className="mt-4 space-y-2.5">
              {BLOG_POSTS.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-[13.5px] leading-snug text-[#5B5550] hover:text-brand-orange transition-colors"
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
