import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { getServiceBySlug } from "@/backend/services/store";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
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
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:py-12">
      <div className="rounded-[36px] bg-[#F2EFE6] px-6 py-10 text-[#0C0C0C] sm:px-10 lg:px-14 lg:py-14">
        <div className="max-w-3xl">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <Link
              href="/#services"
              className="group inline-flex items-center gap-1.5 text-[0.88rem] font-semibold text-[#5B5B55] transition-colors hover:text-[#0C0C0C]"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-x-1" />
              <span>All Services</span>
            </Link>
            <span aria-hidden="true" className="text-[#CFCAB9]">
              /
            </span>
            <span className="inline-block rounded-full bg-[#0C0C0C] px-3 py-1 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[#C8F03C]">
              Service Division
            </span>
          </div>

          <h1 className="font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#0C0C0C]">
            {service.name}
          </h1>

          {service.fullDesc && (
            <p className="mt-4 max-w-2xl text-[1.02rem] font-medium leading-relaxed text-[#5B5B55]">
              {service.fullDesc}
            </p>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 border-t border-[#CFCAB9] pt-10 md:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-display text-[1.25rem] font-bold text-[#0C0C0C]">
              Core Capabilities
            </h2>
            <ul className="mt-5 divide-y divide-[#CFCAB9] border-y border-[#CFCAB9]">
              {service.subServices.map((sub) => (
                <li
                  key={sub}
                  className="flex items-center gap-3 py-3.5 text-[0.96rem] font-semibold text-[#0C0C0C]"
                >
                  <Check
                    className="h-4 w-4 shrink-0 text-[#0C0C0C]"
                    strokeWidth={2.5}
                  />
                  <span>{sub}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-[1.25rem] font-bold text-[#0C0C0C]">
              Key Deliverables
            </h2>
            <ul className="mt-5 space-y-3.5 text-[0.96rem] font-medium text-[#3F3F3A]">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#F28A2E]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link href="/#contact" className="btn k mt-8">
              <span>Request a Consultation</span>
              <i>→</i>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
