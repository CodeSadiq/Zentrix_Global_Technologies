import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, MapPin, Phone } from "lucide-react";
import { getSettings } from "@/backend/services/store";
import { WHY_CHOOSE_GENTRIX } from "@/frontend/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Gentrix Global Technologies, our mission, vision, values, and integrated technology approach.",
};

export default async function AboutPage() {
  const settings = await getSettings();
  const mission =
    settings.company.mission && !settings.company.mission.startsWith("[Editable")
      ? settings.company.mission
      : "Deliver practical, reliable software, AI, cloud, and automation solutions tailored to real business goals.";
  const vision =
    settings.company.vision && !settings.company.vision.startsWith("[Editable")
      ? settings.company.vision
      : "Be a trusted global technology partner helping businesses build smarter digital systems.";
  const address = settings.company.address?.trim();
  const email = settings.company.email?.trim();
  const phone = settings.company.phone?.trim();

  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:py-12">
      <div className="rounded-[36px] bg-[#F2EFE6] px-6 py-10 text-[#0C0C0C] sm:px-10 lg:px-14 lg:py-14">
        <div className="max-w-2xl">
          <div className="mb-5 flex flex-wrap items-center gap-3">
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
              About Gentrix
            </span>
          </div>

          <h1 className="font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#0C0C0C]">
            A Technology Company for the Digital Era.
          </h1>
          <p className="mt-4 max-w-2xl text-[1.02rem] font-medium leading-relaxed text-[#5B5B55]">
            We build scalable software, practical automation, cloud platforms,
            and smart systems for modern businesses.
          </p>
        </div>

        {/* Stats */}
        <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#CFCAB9] pt-8 sm:grid-cols-4">
          {[
            {
              value: settings.stats.projectsDelivered,
              label: "Projects Delivered",
            },
            {
              value: settings.stats.industriesServed,
              label: "Industries Served",
            },
            {
              value: settings.stats.clientSatisfaction,
              label: "Client Satisfaction",
            },
            {
              value: settings.stats.yearsOfExperience,
              label: "Years of Experience",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#CFCAB9] bg-[#E6E2D7] px-5 py-4"
            >
              <div className="font-display text-[1.75rem] font-bold leading-none text-[#0C0C0C] tabular-nums">
                {stat.value}
              </div>
              <div className="mt-1.5 text-[0.8rem] font-semibold text-[#5B5B55]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#CFCAB9] pt-8 md:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="font-display text-[1.2rem] font-bold text-[#0C0C0C]">
              Our Mission
            </h2>
            <p className="mt-2.5 text-[1rem] font-medium leading-relaxed text-[#3F3F3A]">
              {mission}
            </p>
          </div>
          <div>
            <h2 className="font-display text-[1.2rem] font-bold text-[#0C0C0C]">
              Our Vision
            </h2>
            <p className="mt-2.5 text-[1rem] font-medium leading-relaxed text-[#3F3F3A]">
              {vision}
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mt-12 border-t border-[#CFCAB9] pt-10">
          <h2 className="font-display text-[1.35rem] font-bold text-[#0C0C0C]">
            Our Core Values
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
            {WHY_CHOOSE_GENTRIX.map((val, idx) => (
              <div
                key={val.title}
                className="flex items-start gap-4 border-t border-[#CFCAB9] pt-5"
              >
                <span className="inline-flex h-8 w-10 shrink-0 items-center justify-center rounded-full bg-[#0C0C0C] font-display text-[0.82rem] font-bold tabular-nums text-[#C8F03C]">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="text-[1.08rem] font-bold text-[#0C0C0C]">
                    {val.title}
                  </h3>
                  <p className="mt-1.5 text-[0.95rem] font-medium leading-relaxed text-[#5B5B55]">
                    {val.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Office & Contact Details */}
        <div className="mt-12 border-t border-[#CFCAB9] pt-10">
          <h2 className="font-display text-[1.35rem] font-bold text-[#0C0C0C]">
            Office &amp; Contact
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="flex items-start gap-3.5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0C0C0C]" />
              <div>
                <div className="text-[0.76rem] font-bold uppercase tracking-wider text-[#5B5B55]">
                  Address
                </div>
                <p className="mt-1 text-[0.95rem] font-medium leading-relaxed text-[#0C0C0C]">
                  {address || "Configure address in Admin Panel"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0C0C0C]" />
              <div>
                <div className="text-[0.76rem] font-bold uppercase tracking-wider text-[#5B5B55]">
                  Email
                </div>
                <p className="mt-1 text-[0.95rem] font-medium text-[#0C0C0C]">
                  {email || "Configure email in Admin Panel"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0C0C0C]" />
              <div>
                <div className="text-[0.76rem] font-bold uppercase tracking-wider text-[#5B5B55]">
                  Phone
                </div>
                <p className="mt-1 text-[0.95rem] font-medium text-[#0C0C0C]">
                  {phone || "Configure phone in Admin Panel"}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#CFCAB9] pt-8">
          <Link href="/#contact" className="btn k">
            <span>Partner With Us</span>
            <i>→</i>
          </Link>
        </div>
      </div>
    </div>
  );
}
