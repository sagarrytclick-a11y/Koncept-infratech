export const ABOUT_LINKS = [
  { label: "Who We Are", href: "/about#who-we-are" },
  { label: "Vision & Mission", href: "/about#vision-mission" },
  { label: "Core Values", href: "/about#core-values" },
  { label: "Our Experts", href: "/about#our-experts" },
  { label: "How We Work", href: "/about#how-we-work" },
] as const;

export const NAV_LINKS = [
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export type MenuKey = "about" | "services" | "industries";
