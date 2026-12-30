import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: readonly BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-4 flex flex-wrap items-center gap-1.5 text-[12.5px] font-medium text-[#7A736C]"
    >
      {items.map((item, index) => (
        <span key={item.label} className="contents">
          {index > 0 && <span aria-hidden="true">/</span>}
          {item.href ? (
            <Link
              href={item.href}
              className="transition-colors hover:text-brand-orange"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-[#152849]">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
