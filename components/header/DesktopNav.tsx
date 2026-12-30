"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDownIcon, ChevronRightIcon } from "@/components/icons";
import { INDUSTRIES } from "@/lib/industries";
import { SERVICE_OPTIONS } from "@/lib/services";
import { ABOUT_LINKS, NAV_LINKS, type MenuKey } from "./nav-data";

interface DropdownRenderProps {
  close: () => void;
}

interface NavDropdownProps {
  menu: MenuKey;
  label: string;
  openMenu: MenuKey | null;
  panelClassName: string;
  onHoverOpen: (menu: MenuKey) => void;
  onHoverClose: () => void;
  onToggle: (menu: MenuKey) => void;
  onClose: () => void;
  children: (props: DropdownRenderProps) => ReactNode;
}

function NavDropdown({
  menu,
  label,
  openMenu,
  panelClassName,
  onHoverOpen,
  onHoverClose,
  onToggle,
  onClose,
  children,
}: NavDropdownProps) {
  const open = openMenu === menu;

  return (
    <div
      className="relative"
      onMouseEnter={() => onHoverOpen(menu)}
      onMouseLeave={onHoverClose}
    >
      <button
        type="button"
        onClick={() => onToggle(menu)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`nav-pill flex cursor-pointer items-center gap-1.5 py-2 text-[15.5px] font-semibold ${
          open ? "is-active" : ""
        }`}
      >
        <span>{label}</span>
        <ChevronDownIcon
          className={`h-4 w-4 text-current opacity-70 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className={`animate-fade-in absolute top-full mt-2 rounded-2xl border border-neutral-100 bg-white p-2 shadow-[0_14px_40px_rgba(21,40,73,0.12)] ${panelClassName}`}
        >
          {children({ close: onClose })}
        </div>
      )}
    </div>
  );
}

export function DesktopNav() {
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);

  const navRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMenuOnHover = (menu: MenuKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(menu);
  };

  const closeMenuOnHover = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 140);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const toggleMenu = (menu: MenuKey) => {
    setOpenMenu((current) => (current === menu ? null : menu));
  };

  const close = () => setOpenMenu(null);

  const dropdownProps = {
    openMenu,
    onHoverOpen: openMenuOnHover,
    onHoverClose: closeMenuOnHover,
    onToggle: toggleMenu,
    onClose: close,
  };

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className="hidden items-center gap-1 lg:flex xl:gap-2"
    >
      <NavDropdown
        {...dropdownProps}
        menu="about"
        label="About"
        panelClassName="left-0 w-64"
      >
        {({ close: closeMenu }) => (
          <>
            {ABOUT_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                role="menuitem"
                onClick={closeMenu}
                className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-[#152849] transition-colors hover:bg-brand-orange hover:text-white"
              >
                <span>{link.label}</span>
                <ChevronRightIcon className="h-3.5 w-3.5 opacity-60" />
              </Link>
            ))}
            <div className="mt-1 border-t border-neutral-100 pt-1">
              <Link
                href="/about"
                role="menuitem"
                onClick={closeMenu}
                className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-brand-orange transition-colors hover:bg-brand-orange hover:text-white"
              >
                <span>About Koncept Infratech</span>
                <ChevronRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </>
        )}
      </NavDropdown>

      <NavDropdown
        {...dropdownProps}
        menu="services"
        label="Services"
        panelClassName="left-0 w-80"
      >
        {({ close: closeMenu }) => (
          <>
            {SERVICE_OPTIONS.map((service) => (
              <Link
                key={service.label}
                href={`/services/${service.slug}`}
                role="menuitem"
                onClick={closeMenu}
                className="group flex w-full cursor-pointer flex-col rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-brand-orange"
              >
                <span className="text-sm font-semibold text-[#152849] group-hover:text-white">
                  {service.label}
                </span>
                <span className="mt-0.5 text-xs text-neutral-500 group-hover:text-white/85">
                  {service.description}
                </span>
              </Link>
            ))}
            <div className="mt-1 border-t border-neutral-100 pt-1">
              <Link
                href="/services"
                role="menuitem"
                onClick={closeMenu}
                className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-brand-orange transition-colors hover:bg-brand-orange hover:text-white"
              >
                <span>View All Services</span>
                <ChevronRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </>
        )}
      </NavDropdown>

      <NavDropdown
        {...dropdownProps}
        menu="industries"
        label="Industries"
        panelClassName="left-1/2 w-[460px] -translate-x-1/2"
      >
        {({ close: closeMenu }) => (
          <>
            <div className="grid grid-cols-2 gap-0.5">
              {INDUSTRIES.map((industry) => (
                <Link
                  key={industry.slug}
                  href={`/industries/${industry.slug}`}
                  role="menuitem"
                  onClick={closeMenu}
                  className="rounded-xl px-3.5 py-2 text-left text-[13.5px] font-medium text-[#152849] transition-colors hover:bg-brand-orange hover:text-white"
                >
                  {industry.name}
                </Link>
              ))}
            </div>
            <div className="mt-1 border-t border-neutral-100 pt-1">
              <Link
                href="/industries"
                role="menuitem"
                onClick={closeMenu}
                className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-brand-orange transition-colors hover:bg-brand-orange hover:text-white"
              >
                <span>Explore All Industries</span>
                <ChevronRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </>
        )}
      </NavDropdown>

      {NAV_LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="nav-pill whitespace-nowrap py-2 text-[15.5px] font-semibold"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
