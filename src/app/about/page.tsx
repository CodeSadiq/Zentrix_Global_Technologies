import type { Metadata } from "next";
import Link from "next/link";
import { getSettings } from "@/lib/store";
import { WHY_CHOOSE_GENTRIX } from "@/lib/data";
import { PageHeader } from "@/components/PageHeader";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Zentrix Global Technologies, our mission, vision, values, and integrated technology approach.",
};

export default async function AboutPage() {
  const settings = await getSettings();

  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 py-14 sm:px-6 lg:py-20">
      <div className="max-w-3xl">
        <PageHeader
          eyebrow="About Zentrix"
          title={
            <>
              A Technology Company for the{" "}
              <span className="gradient-text">Digital Era.</span>
            </>
          }
          description="Zentrix Global Technologies is a multidisciplinary technology partner delivering software engineering, AI automation, smart home & IoT, cloud infrastructure, digital marketing, and IT services under one roof."
        />
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[var(--line)] pt-10 md:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-[1.25rem] font-extrabold text-[var(--text)]">
            Our Mission
          </h2>
          <p className="mt-3 font-medium leading-relaxed text-[var(--mute)]">
            {settings.company.mission}
          </p>
        </div>
        <div>
          <h2 className="text-[1.25rem] font-extrabold text-[var(--text)]">
            Our Vision
          </h2>
          <p className="mt-3 font-medium leading-relaxed text-[var(--mute)]">
            {settings.company.vision}
          </p>
        </div>
      </div>

      <div className="mt-14 border-t border-[var(--line)] pt-12">
        <h2 className="text-[1.5rem] font-extrabold text-[var(--text)]">
          Our Core Values
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[var(--line)]">
          {WHY_CHOOSE_GENTRIX.map((val, idx) => (
            <div
              key={val.title}
              className={`${idx === 0 ? "lg:pr-6" : idx === 3 ? "lg:pl-6" : "lg:px-6"}`}
            >
              <h3 className="text-[1.1rem] font-extrabold text-[var(--text)]">
                {val.title}
              </h3>
              <p className="mt-2 text-[0.92rem] font-medium leading-relaxed text-[var(--mute)]">
                {val.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14 border-t border-[var(--line)] pt-10">
        <h2 className="text-[1.25rem] font-extrabold text-[var(--text)]">
          Leadership &amp; Engineering Team
        </h2>
        <p className="mt-2 max-w-2xl font-medium text-[var(--mute)]">
          Verified team profiles and credentials will be published here once
          provided by Zentrix Global Technologies.
        </p>
        <Link
          href="/contact"
          className="btn-primary mt-6 inline-flex rounded-full px-7 py-3.5 text-[0.92rem] font-bold"
        >
          Partner With Us →
        </Link>
      </div>
    </div>
  );
}
