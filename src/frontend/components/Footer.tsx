import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { HoverArrow } from "./HoverArrow";
import { SiteSettings } from "@/types";

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: "#contact",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "#contact",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "#contact",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "#contact",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
        <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45a2.75 2.75 0 0 0-1.94 1.94A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15V9l5.2 3-5.2 3z" />
      </svg>
    ),
  },
];

export function Footer({ settings }: { settings?: SiteSettings }) {
  const email = settings?.company.email || "contact@zentrixglobal.com";
  const phone = settings?.company.phone || "+1 (000) 000-0000";

  return (
    <footer className="site-footer pb-7 pt-10 sm:pt-12">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <Link href="/" aria-label="Zentrix Global Technologies home">
              <BrandLogo size={34} lightVariant="cream" />
            </Link>
            <p className="mt-3 max-w-xs text-[0.94rem] font-medium text-[var(--mute)]">
              Innovating Beyond Boundaries.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3.5">
              {SOCIAL_LINKS.map(({ name, href, icon }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  title={name}
                  className="inline-flex items-center justify-center p-1 text-[var(--text)]/80 transition-all duration-200 hover:-translate-y-0.5 hover:text-[var(--cyan)]"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-12 sm:gap-16">
            <div>
              <h4 className="mb-3 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-[var(--text)]">
                Explore
              </h4>
              <ul className="grid gap-2 text-[0.92rem] font-normal text-[var(--mute)]">
                {[
                  { label: "About", href: "/about" },
                  { label: "Services", href: "/services" },
                  { label: "Projects", href: "/projects" },
                  { label: "Contact", href: "/contact" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-[var(--cyan)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-3 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-[var(--text)]">
                Contact
              </h4>
              <ul className="grid gap-2 text-[0.92rem] font-normal text-[var(--mute)]">
                <li>{email}</li>
                <li>{phone}</li>
                <li className="pt-1">
                  <Link
                    href="/admin"
                    className="group inline-flex items-center gap-1 text-[0.84rem] font-semibold text-[var(--cyan)] underline-offset-4 hover:underline"
                  >
                    Admin Portal <HoverArrow />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[var(--line)] pt-5 text-center text-[0.84rem] font-normal text-[var(--mute)] sm:flex-row sm:text-left">
          <span>
            © {new Date().getFullYear()} Zentrix Global Technologies.
          </span>
          <div className="flex flex-wrap justify-center gap-5">
            <Link href="/privacy" className="hover:text-[var(--cyan)]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[var(--cyan)]">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
