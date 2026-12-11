import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { SERVICES } from "@/frontend/data";
import { PageHeader } from "@/frontend/components/PageHeader";
import { HoverArrow } from "@/frontend/components/HoverArrow";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.name,
    description: service.shortDesc,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 py-14 sm:px-6 lg:py-20">
      <div className="max-w-3xl">
        <PageHeader
          backHref="/services"
          backLabel="All Services"
          eyebrow="Service Division"
          title={service.name}
          description={service.fullDesc}
        />
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[var(--line)] pt-10 md:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-[1.25rem] font-extrabold text-[var(--text)]">
            Core Capabilities
          </h2>
          <ul className="mt-5 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {service.subServices.map((sub) => (
              <li
                key={sub}
                className="flex items-center gap-3 py-3.5 text-[0.96rem] font-semibold text-[var(--text)]"
              >
                <Check
                  className="h-4 w-4 shrink-0 text-[var(--cyan)]"
                  strokeWidth={2.5}
                />
                <span>{sub}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-[1.25rem] font-extrabold text-[var(--text)]">
            Key Deliverables
          </h2>
          <ul className="mt-5 space-y-3.5 text-[0.96rem] font-medium text-[var(--mute)]">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--cyan)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="btn-primary group mt-8 inline-flex items-center gap-1.5 rounded-full px-7 py-3.5 text-[0.94rem] font-bold"
          >
            Request a Consultation <HoverArrow />
          </Link>
        </div>
      </div>
    </div>
  );
}
