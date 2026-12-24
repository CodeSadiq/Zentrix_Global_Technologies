import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { getSettings } from "@/backend/services/store";
import { WHY_CHOOSE_GENTRIX } from "@/frontend/data";
import { PageHeader } from "@/frontend/components/PageHeader";
import { HoverArrow } from "@/frontend/components/HoverArrow";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Zentrix Global Technologies, our mission, vision, values, and integrated technology approach.",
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
    <div className="mx-auto w-full max-w-[1120px] px-5 py-12 sm:px-6 lg:py-16">
      <div className="max-w-2xl">
        <PageHeader
          eyebrow="About Zentrix"
          title={
            <>
              A Technology Company for the{" "}
              <span className="gradient-text">Digital Era.</span>
            </>
          }
          description="We build scalable software, AI automation, cloud platforms, and smart systems for modern businesses."
        />
      </div>

      {/* Mission & Vision */}
      <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[var(--line)] pt-8 md:grid-cols-2 lg:gap-14">
        <div>
          <h2 className="text-[1.2rem] font-bold text-[var(--text)]">
            Our Mission
          </h2>
          <p className="mt-2.5 text-[1rem] font-medium leading-relaxed text-[var(--text)]/85">
            {mission}
          </p>
        </div>
        <div>
          <h2 className="text-[1.2rem] font-bold text-[var(--text)]">
            Our Vision
          </h2>
          <p className="mt-2.5 text-[1rem] font-medium leading-relaxed text-[var(--text)]/85">
            {vision}
          </p>
        </div>
      </div>

      {/* Core Values */}
      <div className="mt-12 border-t border-[var(--line)] pt-10">
        <h2 className="text-[1.35rem] font-bold text-[var(--text)]">
          Our Core Values
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {WHY_CHOOSE_GENTRIX.map((val, idx) => (
            <div
              key={val.title}
              className="flex items-start gap-4 border-t border-[var(--line)] pt-5"
            >
              <span className="shrink-0 text-[1.35rem] font-extrabold leading-none tabular-nums text-[var(--blue)]">
                0{idx + 1}
              </span>
              <div>
                <h3 className="text-[1.08rem] font-bold text-[var(--text)]">
                  {val.title}
                </h3>
                <p className="mt-1.5 text-[0.95rem] font-medium leading-relaxed text-[var(--text)]/85">
                  {val.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Office & Contact Details */}
      <div className="mt-12 border-t border-[var(--line)] pt-10">
        <h2 className="text-[1.35rem] font-bold text-[var(--text)]">
          Office &amp; Contact
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="flex items-start gap-3.5">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--cyan)]" />
            <div>
              <div className="text-[0.76rem] font-bold uppercase tracking-wider text-[var(--cyan)]">
                Address
              </div>
              <p className="mt-1 text-[0.95rem] font-medium leading-relaxed text-[var(--text)]/85">
                {address || "Configure address in Admin Panel"}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[var(--cyan)]" />
            <div>
              <div className="text-[0.76rem] font-bold uppercase tracking-wider text-[var(--cyan)]">
                Email
              </div>
              <p className="mt-1 text-[0.95rem] font-medium text-[var(--text)]/85">
                {email || "Configure email in Admin Panel"}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[var(--cyan)]" />
            <div>
              <div className="text-[0.76rem] font-bold uppercase tracking-wider text-[var(--cyan)]">
                Phone
              </div>
              <p className="mt-1 text-[0.95rem] font-medium text-[var(--text)]/85">
                {phone || "Configure phone in Admin Panel"}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-[var(--line)] pt-8">
        <Link
          href="/contact"
          className="btn-primary group inline-flex items-center gap-1.5 rounded-full px-7 py-3.5 text-[0.95rem] font-bold"
        >
          Partner With Us <HoverArrow />
        </Link>
      </div>
    </div>
  );
}
