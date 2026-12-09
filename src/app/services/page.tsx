import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/lib/data";
import { ServiceTree } from "@/components/ServiceTree";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Zentrix Global Technologies' six service divisions: Software Development, AI & Automation, Smart Home & IoT, Cloud Solutions, Digital Marketing, and IT Infrastructure.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 py-14 sm:px-6 lg:py-20">
      <PageHeader
        eyebrow="Services Catalogue"
        title="Complete Technology Ecosystem"
        description="Explore our six core divisions or select any service below for full deliverables."
        centered
      />

      <ServiceTree />

      <div className="mt-16 grid grid-cols-1 border-t border-[var(--line)] md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <article
            key={service.slug}
            className="flex flex-col border-b border-[var(--line)] py-8 md:pr-8 lg:px-6"
          >
            <h2 className="text-[1.22rem] font-extrabold text-[var(--text)]">
              {service.name}
            </h2>
            <p className="mt-2 text-[0.94rem] font-medium text-[var(--mute)]">
              {service.shortDesc}
            </p>
            <ul className="mt-4 space-y-1.5 text-[0.9rem] font-semibold text-[var(--text)]/85">
              {service.subServices.map((sub) => (
                <li key={sub} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--cyan)]" />
                  {sub}
                </li>
              ))}
            </ul>
            <Link
              href={`/services/${service.slug}`}
              className="mt-5 inline-flex items-center gap-1.5 self-start text-[0.9rem] font-bold text-[var(--cyan)] hover:underline"
            >
              View Details →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
