"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { HoverArrow } from "./HoverArrow";
import { useTheme } from "./ThemeProvider";
import { INDUSTRIES, SERVICES } from "@/frontend/data";
import { ServiceItem } from "@/types";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services", dropdown: "services" as const },
  { label: "Industries", href: "/industries", dropdown: "industries" as const },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export function Navbar({ services = SERVICES }: { services?: ServiceItem[] }) {
  const serviceItems = services.length > 0 ? services : SERVICES;
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<"services" | "industries" | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const handleHomeClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);
    setOpenDropdown(null);
    if (pathname === "/") {
      event.preventDefault();
      if (window.location.hash) {
        window.history.replaceState(null, "", "/");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 z-50 px-3 transition-all duration-500 ease-out sm:px-6 ${
        scrolled ? "top-2.5 sm:top-3" : "top-4 sm:top-5"
      }`}
    >
      <div
        className={`nav-pill mx-auto flex w-full max-w-[1380px] items-center justify-between gap-2 rounded-2xl border border-[var(--line)] px-3.5 transition-all duration-500 ease-out sm:gap-3 sm:rounded-3xl sm:px-7 ${
          scrolled
            ? "h-[56px] shadow-[0_8px_24px_rgba(0,0,0,0.10)] sm:h-[62px]"
            : "h-[62px] shadow-[0_4px_14px_rgba(0,0,0,0.06)] sm:h-[74px]"
        }`}
      >
        <Link
          href="/"
          scroll
          aria-label="Zentrix Global Technologies home"
          onClick={handleHomeClick}
          className={`shrink-0 transition-transform duration-500 ease-out ${
            scrolled ? "origin-left scale-95" : ""
          }`}
        >
          <BrandLogo size={32} />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul className="flex items-center gap-0.5 xl:gap-1.5">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              if (!item.dropdown) {
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      scroll
                      onClick={item.href === "/" ? handleHomeClick : undefined}
                      className={`relative block whitespace-nowrap px-2.5 py-2 text-[0.84rem] font-medium uppercase tracking-[0.06em] transition-colors xl:px-3 xl:text-[0.9rem] ${
                        active
                          ? "text-[var(--text)] font-semibold"
                          : "text-[var(--text)]/80 hover:text-[var(--text)]"
                      }`}
                    >
                      {item.label}
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-2.5 bottom-0.5 h-[2px] rounded-full"
                          style={{ background: "var(--grad)" }}
                        />
                      )}
                    </Link>
                  </li>
                );
              }

              const subItems =
                item.dropdown === "services"
                  ? serviceItems.map((s) => ({
                      label: s.name,
                      href: `/services/${s.slug}`,
                    }))
                  : INDUSTRIES.map((ind) => ({
                      label: ind.name,
                      href: `/industries#${ind.slug}`,
                    }));

              const isDropdownOpen = openDropdown === item.dropdown;

              return (
                <li
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.dropdown)}
                  onMouseLeave={() => setOpenDropdown(null)}
                  onFocus={() => setOpenDropdown(item.dropdown)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setOpenDropdown(null);
                    }
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      setOpenDropdown(null);
                    }
                  }}
                >
                  <Link
                    href={item.href}
                    aria-expanded={isDropdownOpen}
                    onClick={() => setOpenDropdown(null)}
                    className={`relative inline-flex items-center gap-1 whitespace-nowrap px-2.5 py-2 text-[0.84rem] font-medium uppercase tracking-[0.06em] transition-colors xl:px-3 xl:text-[0.9rem] ${
                      active
                        ? "text-[var(--text)] font-semibold"
                        : "text-[var(--text)]/80 hover:text-[var(--text)]"
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 opacity-75 transition-transform ${
                        isDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-2.5 bottom-0.5 h-[2px] rounded-full"
                        style={{ background: "var(--grad)" }}
                      />
                    )}
                  </Link>

                  <div
                    className={`absolute left-0 top-full pt-2.5 transition-all duration-150 ${
                      isDropdownOpen
                        ? "pointer-events-auto visible translate-y-0 opacity-100"
                        : "pointer-events-none invisible translate-y-1.5 opacity-0"
                    }`}
                  >
                    <ul className="glass-surface min-w-[215px] rounded-xl border p-1.5">
                      {subItems.map((sub) => (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            onClick={(event) => {
                              setOpenDropdown(null);
                              event.currentTarget.blur();
                            }}
                            className="block rounded-lg px-3 py-2 text-[0.9rem] font-medium text-[var(--text)]/85 transition-colors hover:bg-[var(--bg2)] hover:text-[var(--text)]"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Actions: Circular Theme Toggle + Pill CTA */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light or dark theme"
            className={`glass-surface glass-surface-hover grid shrink-0 cursor-pointer place-items-center rounded-full border text-[var(--text)] transition-all duration-500 ease-out ${
              scrolled ? "h-8 w-8 sm:h-9 sm:w-9" : "h-9 w-9 sm:h-10 sm:w-10"
            }`}
          >
            {theme === "dark" ? (
              <Sun className="h-[16px] w-[16px] sm:h-[17px] sm:w-[17px]" />
            ) : (
              <Moon className="h-[16px] w-[16px] sm:h-[17px] sm:w-[17px]" />
            )}
          </button>

          <Link
            href="/contact"
            className={`btn-primary group hidden items-center gap-1.5 whitespace-nowrap rounded-full font-semibold uppercase tracking-[0.06em] transition-all duration-500 ease-out lg:inline-flex ${
              scrolled
                ? "px-4 py-2 text-[0.76rem]"
                : "px-5 py-2.5 text-[0.82rem]"
            }`}
          >
            Book a Consultation <HoverArrow />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={`glass-surface glass-surface-hover grid shrink-0 cursor-pointer place-items-center rounded-full border text-[var(--text)] transition-all duration-500 ease-out lg:hidden ${
              scrolled ? "h-8 w-8" : "h-9 w-9"
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Floating Drawer */}
      {mobileOpen && (
        <div className="mobile-nav-drawer mx-auto mt-2.5 max-h-[80vh] w-full max-w-[1380px] overflow-y-auto rounded-2xl border px-5 pb-5 pt-2 lg:hidden">
          <ul className="divide-y divide-[var(--line)]">
            {NAV_LINKS.map((item) => {
              if (!item.dropdown) {
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      scroll
                      onClick={
                        item.href === "/"
                          ? handleHomeClick
                          : () => setMobileOpen(false)
                      }
                      className={`block py-3.5 text-[0.94rem] font-semibold uppercase tracking-[0.06em] ${
                        isActive(item.href)
                          ? "text-[var(--cyan)]"
                          : "text-[var(--text)]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }

              const isOpen = mobileSub === item.dropdown;
              const subItems =
                item.dropdown === "services"
                  ? serviceItems.map((s) => ({
                      label: s.name,
                      href: `/services/${s.slug}`,
                    }))
                  : INDUSTRIES.map((ind) => ({
                      label: ind.name,
                      href: `/industries#${ind.slug}`,
                    }));

              return (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSub(isOpen ? null : item.dropdown ?? null)
                    }
                    className="flex w-full items-center justify-between py-3.5 text-left text-[0.94rem] font-semibold uppercase tracking-[0.06em] text-[var(--text)]"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <ul className="mb-3 space-y-1 pl-3">
                      <li>
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-lg px-3 py-2 text-[0.88rem] font-semibold text-[var(--cyan)]"
                        >
                          All {item.label}
                        </Link>
                      </li>
                      {subItems.map((sub) => (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg px-3 py-2 text-[0.88rem] text-[var(--mute)] hover:text-[var(--text)]"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="btn-primary mobile-drawer-cta group mt-4 flex w-full items-center justify-center gap-1.5 rounded-full py-3 text-[0.84rem] font-bold uppercase tracking-[0.06em]"
          >
            Book a Consultation <HoverArrow />
          </Link>
        </div>
      )}
    </header>
  );
}
