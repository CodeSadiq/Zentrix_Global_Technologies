import type { Metadata } from "next";
import { ContactForm } from "@/frontend/components/ContactForm";
import { PageHeader } from "@/frontend/components/PageHeader";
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
    <div className="mx-auto w-full max-w-[1280px] px-5 py-14 sm:px-6 lg:py-20">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <PageHeader
            eyebrow="Contact Us"
            title="Let's Build Something Great."
            description="Share your project requirements or request a consultation with our engineering team."
          />

          <div className="mt-10 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            <div className="py-4">
              <div className="text-[0.74rem] font-extrabold uppercase tracking-wider text-[var(--cyan)]">
                Email
              </div>
              <div className="mt-1 font-semibold text-[var(--text)]">
                {settings.company.email}
              </div>
            </div>
            <div className="py-4">
              <div className="text-[0.74rem] font-extrabold uppercase tracking-wider text-[var(--cyan)]">
                Phone
              </div>
              <div className="mt-1 font-semibold text-[var(--text)]">
                {settings.company.phone}
              </div>
            </div>
            <div className="py-4">
              <div className="text-[0.74rem] font-extrabold uppercase tracking-wider text-[var(--cyan)]">
                Address
              </div>
              <div className="mt-1 font-semibold text-[var(--text)]">
                {settings.company.address}
              </div>
            </div>
          </div>
        </div>

        <ContactForm services={services} />
      </div>
    </div>
  );
}
