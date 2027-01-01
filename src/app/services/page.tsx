import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getServices } from "@/backend/services/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Gentrix Global Technologies' service divisions: Software Development, AI & Automation, Smart Home & IoT, Cloud Solutions, Digital Marketing, and IT Infrastructure.",
};

export default async function ServicesPage() {
  const services = await getServices();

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
              <span>Back to Home</span>
            </Link>
            <span aria-hidden="true" className="text-[#CFCAB9]">
              /
            </span>
            <span className="inline-block rounded-full bg-[#0C0C0C] px-3 py-1 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[#C8F03C]">
              Services
            </span>
          </div>

          <h1 className="font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#0C0C0C]">
            All Services.
          </h1>
          <p className="mt-4 max-w-2xl text-[1.02rem] font-medium leading-relaxed text-[#5B5B55]">
            Explore our technology divisions and select any service to view its
            capabilities, deliverables, and consultation options.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group flex flex-col rounded-[26px] border border-[#CFCAB9] bg-[#E6E2D7] p-6 transition-colors hover:border-[#0C0C0C]"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-8 w-11 items-center justify-center rounded-full bg-[#0C0C0C] font-display text-[0.8rem] font-bold tabular-nums text-[#C8F03C]">
                  0{idx + 1}
                </span>
                <span className="inline-block text-[1rem] font-bold text-[#0C0C0C] transition-transform duration-200 group-hover:-rotate-45">
                  →
                </span>
              </div>

              <h2 className="mt-4 font-display text-[1.3rem] font-bold uppercase tracking-[-0.01em] text-[#0C0C0C]">
                {service.name}
              </h2>
              <p className="mt-2 text-[0.94rem] font-medium leading-relaxed text-[#5B5B55]">
                {service.shortDesc}
              </p>

              <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                {service.subServices.slice(0, 4).map((sub) => (
                  <li
                    key={sub}
                    className="rounded-full border border-[#CFCAB9] bg-[#F2EFE6] px-3 py-1 text-[0.76rem] font-semibold text-[#0C0C0C]"
                  >
                    {sub}
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
