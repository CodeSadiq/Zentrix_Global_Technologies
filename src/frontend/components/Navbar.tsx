"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

const NAV_LINKS = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "Services", href: "/#services", sectionId: "services" },
  { label: "Projects", href: "/#work", sectionId: "work" },
  { label: "Industries", href: "/#industries", sectionId: "industries" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

function mapSectionId(id: string): string {
  return id === "building" ? "work" : id;
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[id]")
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSection(mapSectionId(entry.target.id));
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));

    const handlePointerOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      const section = target?.closest<HTMLElement>("section[id]");
      if (section?.id) {
        setActiveSection(mapSectionId(section.id));
      }
    };

    document.addEventListener("pointerover", handlePointerOver, { passive: true });

    return () => {
      observer.disconnect();
      document.removeEventListener("pointerover", handlePointerOver);
    };
  }, [pathname]);

  const isActive = (item: (typeof NAV_LINKS)[number]) => {
    if (pathname === "/") {
      return activeSection === item.sectionId;
    }
    return pathname.startsWith(`/${item.sectionId}`);
  };

  return (
    <header className="sticky top-0 z-50 pt-3">
      <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
        <div className="nv relative">
          <Link
            href="/"
            aria-label="Gentrix Global Technologies home"
            onClick={() => setMobileOpen(false)}
          >
            <BrandLogo size={36} />
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:block">
            <ul className="flex items-center gap-[26px]">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`text-[0.88rem] font-medium transition-colors ${
                      isActive(item)
                        ? "text-white"
                        : "text-[#9B9B96] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/#contact"
              className="hidden items-center gap-2.5 text-[0.85rem] font-semibold text-white lg:inline-flex"
            >
              <span>Book a Consultation</span>
              <span className="ci">↗</span>
            </Link>
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-[#212121] font-bold text-white lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>

          {/* Mobile Drawer */}
          {mobileOpen && (
            <div className="absolute left-0 right-0 top-[calc(100%+8px)] rounded-[24px] border border-[#2B2B2B] bg-[#161616] px-[22px] py-2 lg:hidden">
              <ul className="divide-y divide-[#2B2B2B]">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block py-3.5 text-[0.92rem] font-medium ${
                        isActive(item) ? "text-[#C8F03C]" : "text-[#9B9B96]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="btn my-3 w-full justify-center"
              >
                Book a Consultation <i>↗</i>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
