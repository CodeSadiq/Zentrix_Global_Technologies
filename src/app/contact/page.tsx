import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ContactForm } from "@/frontend/components/ContactForm";
import { TicketLookupBox } from "@/frontend/components/TicketLookupBox";
import { getServices, getSettings } from "@/backend/services/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a consultation or submit a project enquiry to Gentrix Global Technologies.",
};

export default async function ContactPage() {
  const [settings, services] = await Promise.all([getSettings(), getServices()]);

  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:py-12">
      <div className="rounded-[36px] bg-[#F2EFE6] px-6 py-10 text-[#0C0C0C] sm:px-10 lg:px-14 lg:py-14">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#CFCAB9] pb-6">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="group inline-flex items-center gap-1.5 text-[0.88rem] font-semibold text-[#5B5B55] transition-colors hover:text-[#0C0C0C]"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-x-1" />
              <span>Back to Home</span>
            </Link>
            <span aria-hidden="true" className="text-[#CFCAB9]">
              /
            </span>
            <span className="inline-block rounded-full bg-[#0C0C0C] px-3 py-1 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[#C8F03C]">
              Contact Us
            </span>
          </div>
          <TicketLookupBox compact />
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h1 className="font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#0C0C0C]">
              Let&apos;s Build Something Great.
            </h1>

            <p className="mt-4 max-w-xl text-[1.02rem] font-medium leading-relaxed text-[#5B5B55]">
              Share your project requirements or request a consultation with our
              engineering team.
            </p>

            <div className="mt-10 divide-y divide-[#CFCAB9] border-y border-[#CFCAB9]">
              <div className="py-4">
                <div className="text-[0.74rem] font-extrabold uppercase tracking-wider text-[#5B5B55]">
                  Email
                </div>
                <div className="mt-1 font-semibold text-[#0C0C0C]">
                  {settings.company.email}
                </div>
              </div>
              <div className="py-4">
                <div className="text-[0.74rem] font-extrabold uppercase tracking-wider text-[#5B5B55]">
                  Phone
                </div>
                <div className="mt-1 font-semibold text-[#0C0C0C]">
                  {settings.company.phone}
                </div>
              </div>
              <div className="py-4">
                <div className="text-[0.74rem] font-extrabold uppercase tracking-wider text-[#5B5B55]">
                  Address
                </div>
                <div className="mt-1 font-semibold text-[#0C0C0C]">
                  {settings.company.address}
                </div>
              </div>
            </div>
          </div>

          <ContactForm services={services} variant="cream" />
        </div>
      </div>
    </div>
  );
}
