import type { Metadata } from "next";
import { BLOG_POSTS, type BlogPost } from "@/lib/blog-data";
import { CONTACT_CONFIG } from "@/lib/contact-config";
import { FAQS } from "@/lib/faq-data";
import type { Industry } from "@/lib/industries";
import { SERVICES, type ServiceDetail } from "@/lib/services";

const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.konceptinfratech.com";

export const SITE_URL = configuredSiteUrl.replace(/\/+$/, "");
export const SITE_NAME = "Koncept Infratech";
export const SITE_LEGAL_NAME = "Koncept Infratech Private Limited";
export const SITE_TAGLINE = "Safety, Electrical, Mechanical & Civil Works";
export const SITE_DESCRIPTION =
  "Koncept Infratech Private Limited delivers industrial safety consulting, statutory audits, fire safety management, and electrical, mechanical & civil works across India.";
export const SITE_OG_IMAGE = "/og-image.jpg";
export const SITE_LOGO = "/logo-mark.png";
export const SITE_LAST_UPDATED = "2026-12-30";
export const SITE_KEYWORDS = [
  "Koncept Infratech",
  "Koncept Infratech Private Limited",
  "industrial safety consulting India",
  "safety audits and inspection",
  "fire safety management",
  "electrical works contractor",
  "mechanical services",
  "civil works contractor",
  "infrastructure development",
  "construction management",
  "EHS systems and safety training",
] as const;

export const DEFAULT_ROBOTS: NonNullable<Metadata["robots"]> = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const OFFICE_SCHEMA = [
  {
    name: "Registered Office",
    streetAddress: "Pandey Niwas, Near Bablu Petroleum, Banjari",
    addressLocality: "Gopalganj",
    addressRegion: "Bihar",
    postalCode: "841428",
    addressCountry: "IN",
  },
  {
    name: "Kolkata Branch Office",
    streetAddress:
      "14th Floor, 22 Module, Bengal Eco, Intelligent Park, Sector V, Salt Lake",
    addressLocality: "Kolkata",
    addressRegion: "West Bengal",
    postalCode: "700091",
    addressCountry: "IN",
  },
  {
    name: "Noida Branch Office",
    streetAddress:
      "Wave One, Office No. 20 & 21, Silver Wing, 24th Floor, Sector 18",
    addressLocality: "Noida",
    addressRegion: "Uttar Pradesh",
    postalCode: "201301",
    addressCountry: "IN",
  },
] as const;

type Schema = Record<string, unknown>;

export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

function toIsoDate(date: string): string {
  const parsed = /^\d{4}-\d{2}-\d{2}/.test(date)
    ? new Date(date)
    : new Date(`${date} 00:00:00 UTC`);
  if (Number.isNaN(parsed.getTime())) return SITE_LAST_UPDATED;
  return parsed.toISOString().slice(0, 10);
}

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  type?: "website" | "article";
  keywords?: readonly string[];
  publishedTime?: string;
  modifiedTime?: string;
  authors?: readonly string[];
  section?: string;
  tags?: readonly string[];
  absoluteTitle?: boolean;
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  description,
  path,
  image = SITE_OG_IMAGE,
  imageAlt,
  imageWidth,
  imageHeight,
  type = "website",
  keywords,
  publishedTime,
  modifiedTime,
  authors,
  section,
  tags,
  absoluteTitle = false,
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const canonical = path === "/" ? `${SITE_URL}/` : path;
  const imageDescriptor = {
    url: image,
    alt: imageAlt ?? fullTitle,
    ...(imageWidth ? { width: imageWidth } : {}),
    ...(imageHeight ? { height: imageHeight } : {}),
  };

  const openGraph: NonNullable<Metadata["openGraph"]> =
    type === "article"
      ? {
          type: "article",
          title: fullTitle,
          description,
          url: canonical,
          siteName: SITE_NAME,
          locale: "en_IN",
          images: [imageDescriptor],
          publishedTime,
          modifiedTime,
          authors: authors ? [...authors] : undefined,
          section,
          tags: tags ? [...tags] : undefined,
        }
      : {
          type: "website",
          title: fullTitle,
          description,
          url: canonical,
          siteName: SITE_NAME,
          locale: "en_IN",
          images: [imageDescriptor],
        };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: [...(keywords ?? SITE_KEYWORDS)],
    alternates: {
      canonical,
    },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageDescriptor],
    },
    robots: noIndex ? { index: false, follow: false } : DEFAULT_ROBOTS,
  };
}

export function organizationSchema(): Schema {
  const registeredOffice = OFFICE_SCHEMA[0];

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_LEGAL_NAME,
    legalName: SITE_LEGAL_NAME,
    alternateName: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#logo`,
      url: absoluteUrl(SITE_LOGO),
      contentUrl: absoluteUrl(SITE_LOGO),
      width: 512,
      height: 512,
      caption: SITE_LEGAL_NAME,
    },
    image: {
      "@type": "ImageObject",
      url: absoluteUrl(SITE_OG_IMAGE),
      width: 1200,
      height: 630,
    },
    description: SITE_DESCRIPTION,
    foundingDate: "2021",
    email: CONTACT_CONFIG.email,
    telephone: CONTACT_CONFIG.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: registeredOffice.streetAddress,
      addressLocality: registeredOffice.addressLocality,
      addressRegion: registeredOffice.addressRegion,
      postalCode: registeredOffice.postalCode,
      addressCountry: registeredOffice.addressCountry,
    },
    location: OFFICE_SCHEMA.map((office) => ({
      "@type": "Place",
      name: `${SITE_NAME} — ${office.name}`,
      telephone: CONTACT_CONFIG.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: office.streetAddress,
        addressLocality: office.addressLocality,
        addressRegion: office.addressRegion,
        postalCode: office.postalCode,
        addressCountry: office.addressCountry,
      },
    })),
    contactPoint: [
      {
        "@type": "ContactPoint",
        "@id": `${SITE_URL}/#contact-point`,
        telephone: CONTACT_CONFIG.phone,
        email: CONTACT_CONFIG.email,
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    knowsAbout: [
      "Industrial safety consulting",
      "Safety audits and statutory inspection",
      "Fire safety management",
      "Electrical works",
      "Mechanical services",
      "Civil works",
      "Infrastructure development",
      "Construction management",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      "@id": `${SITE_URL}/#services-catalog`,
      name: "Koncept Infratech Services",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.label,
          description: service.description,
          url: absoluteUrl(`/services/${service.slug}`),
        },
      })),
    },
  };
}

export function websiteSchema(): Schema {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    alternateName: SITE_LEGAL_NAME,
    description: SITE_DESCRIPTION,
    publisher: { "@id": ORGANIZATION_ID },
    inLanguage: "en-IN",
  };
}

export function webPageSchema({
  title,
  description,
  path,
  type = "WebPage",
  mainEntityId,
}: {
  title: string;
  description: string;
  path: string;
  type?:
    | "WebPage"
    | "AboutPage"
    | "ContactPage"
    | "CollectionPage";
  mainEntityId?: string;
}): Schema {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    inLanguage: "en-IN",
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl(SITE_OG_IMAGE),
      width: 1200,
      height: 630,
    },
    ...(mainEntityId ? { mainEntity: { "@id": mainEntityId } } : {}),
  };
}

export function breadcrumbSchema(
  items: readonly { name: string; path: string }[]
): Schema {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function itemListSchema({
  name,
  description,
  path,
  items,
}: {
  name: string;
  description?: string;
  path: string;
  items: readonly { name: string; path: string; description?: string }[];
}): Schema {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${absoluteUrl(path)}#itemlist`,
    name,
    ...(description ? { description } : {}),
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(item.path),
      name: item.name,
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}

export function faqPageSchema(): Schema {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

export function serviceSchema(service: ServiceDetail): Schema {
  const url = absoluteUrl(`/services/${service.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.label,
    serviceType: service.label,
    description: service.overview,
    url,
    image: service.image,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Industrial, infrastructure, and commercial organizations",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.label} Scope of Work`,
      itemListElement: service.offerings.map((offering) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: offering.title,
          description: offering.detail,
        },
      })),
    },
  };
}

export function industrySchema(industry: Industry): Schema {
  const url = absoluteUrl(`/industries/${industry.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: `${industry.name} Industry Solutions`,
    serviceType: `Safety, fire safety, electrical, mechanical and civil solutions for ${industry.name}`,
    description: industry.overview,
    url,
    image: industry.image,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    audience: {
      "@type": "BusinessAudience",
      audienceType: `${industry.name} industry`,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${industry.name} Industry Services`,
      itemListElement: industry.services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service,
        },
      })),
    },
  };
}

export function blogSchema(): Schema {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/blog#blog`,
    url: absoluteUrl("/blog"),
    name: "Koncept Infratech Safety & Infrastructure Blog",
    description:
      "Practical insights on industrial safety, fire safety management, electrical systems, and civil infrastructure from Koncept Infratech.",
    publisher: { "@id": ORGANIZATION_ID },
    inLanguage: "en-IN",
    blogPost: BLOG_POSTS.map((post) => ({
      "@type": "BlogPosting",
      "@id": `${absoluteUrl(`/blog/${post.slug}`)}#article`,
      headline: post.title,
      description: post.excerpt,
      url: absoluteUrl(`/blog/${post.slug}`),
      datePublished: toIsoDate(post.date),
      image: post.imageSrc,
      author: { "@id": ORGANIZATION_ID },
    })),
  };
}

export function blogPostingSchema(post: BlogPost): Schema {
  const url = absoluteUrl(`/blog/${post.slug}`);
  const publishedDate = toIsoDate(post.date);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    name: post.title,
    description: post.excerpt,
    url,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    image: [post.imageSrc],
    datePublished: publishedDate,
    dateModified: publishedDate,
    author: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_LEGAL_NAME,
      url: SITE_URL,
    },
    publisher: { "@id": ORGANIZATION_ID },
    articleSection: post.category,
    keywords: [
      post.category,
      "industrial safety",
      "infrastructure",
      "Koncept Infratech",
    ],
    inLanguage: "en-IN",
    isPartOf: { "@id": `${SITE_URL}/blog#blog` },
    wordCount: post.content.join(" ").split(/\s+/).length,
  };
}

export function publishedIsoDate(date: string): string {
  return toIsoDate(date);
}
