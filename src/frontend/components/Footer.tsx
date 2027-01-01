import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { SiteSettings } from "@/types";

export function Footer({ settings }: { settings?: SiteSettings }) {
  const email = settings?.company.email?.trim() || "";
  const phone = settings?.company.phone?.trim() || "";
  const address = settings?.company.address?.trim() || "";

  return (
    <footer className="pb-6 pt-10 sm:pb-7 sm:pt-16">
      <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
        <div className="grid grid-cols-1 gap-7 text-[0.9rem] sm:grid-cols-2 sm:gap-8 sm:text-[0.92rem] lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" aria-label="Gentrix Global Technologies home">
              <BrandLogo size={36} />
            </Link>
            <p className="mt-2.5 text-[#9B9B96]">Innovating Beyond Boundaries.</p>
          </div>

          <div>
            <h4 className="mb-2.5 text-[0.74rem] font-bold uppercase tracking-[0.16em] text-[#9B9B96] sm:mb-3">
              Quick links
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 sm:grid-cols-1">
              {[
                { label: "Home", href: "/#home" },
                { label: "Services", href: "/#services" },
                { label: "Projects", href: "/#work" },
                { label: "Industries", href: "/#industries" },
                { label: "About Us", href: "/#about" },
                { label: "Contact", href: "/#contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-[#C8F03C]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden sm:block">
            <h4 className="mb-3 text-[0.74rem] font-bold uppercase tracking-[0.16em] text-[#9B9B96]">
              Services
            </h4>
            <ul className="space-y-1.5 text-[#9B9B96]">
              <li>
                <Link href="/#services" className="hover:text-[#C8F03C]">
                  Software Development
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-[#C8F03C]">
                  AI Solutions
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-[#C8F03C]">
                  Smart Home &amp; IoT
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-[#C8F03C]">
                  Cloud Solutions
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-[#C8F03C]">
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-[#C8F03C]">
                  IT Infrastructure
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-2.5 text-[0.74rem] font-bold uppercase tracking-[0.16em] text-[#9B9B96] sm:mb-3">
              Contact
            </h4>
            <ul className="space-y-1.5 text-[#9B9B96]">
              {email && <li>{email}</li>}
              {phone && <li>{phone}</li>}
              {address && <li className="leading-relaxed">{address}</li>}
              <li className="pt-1">
                <Link
                  href="/admin"
                  className="group inline-flex items-center gap-1 font-semibold text-[#C8F03C] no-underline transition-opacity hover:opacity-85"
                >
                  <span>Admin Portal</span>
                  <span className="inline-block transition-transform duration-200 group-hover:-rotate-45">
                    →
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2.5 border-t border-[#2B2B2B] pt-4.5 text-center text-[0.8rem] text-[#9B9B96] sm:mt-10 sm:flex-row sm:text-left sm:text-[0.82rem]">
          <span>
            &copy; {new Date().getFullYear()} Gentrix Global Technologies. All
            rights reserved.
          </span>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-[#C8F03C]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#C8F03C]">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
