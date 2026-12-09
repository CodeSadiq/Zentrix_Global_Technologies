import React from "react";
import Link from "next/link";
import {
  Headphones,
  Layers,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";
import { HeroGlobe } from "@/components/HeroGlobe";
import { HeroBackground } from "@/components/HeroBackground";
import { ServiceTree } from "@/components/ServiceTree";
import { IndustriesSlideshow } from "@/components/IndustriesSlideshow";
import { ProjectCard } from "@/components/ProjectCard";
import { ReviewsCarousel } from "@/components/ReviewsCarousel";
import { AboutSection } from "@/components/AboutSection";
import { WHY_CHOOSE_GENTRIX } from "@/lib/data";
import { getProjects, getReviews, getSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

const WHY_ICONS = {
  Lightbulb: <Lightbulb className="h-7 w-7 text-[var(--cyan)]" strokeWidth={2} />,
  ShieldCheck: <ShieldCheck className="h-7 w-7 text-[var(--cyan)]" strokeWidth={2} />,
  Layers: <Layers className="h-7 w-7 text-[var(--cyan)]" strokeWidth={2} />,
  Headphones: <Headphones className="h-7 w-7 text-[var(--cyan)]" strokeWidth={2} />,
};

export default async function HomePage() {
  const [projects, reviews, settings] = await Promise.all([
    getProjects(true),
    getReviews(true),
    getSettings(),
  ]);

  const statItems = [
    {
      label: "Projects Delivered",
      sub: "Software, AI & cloud systems",
      value: settings.stats.projectsDelivered,
    },
    {
      label: "Industries Served",
      sub: "Cross-sector expertise",
      value: settings.stats.industriesServed,
    },
    {
      label: "Client Satisfaction",
      sub: "Long-term partnerships",
      value: settings.stats.clientSatisfaction,
    },
    {
      label: "Years of Experience",
      sub: "Engineering excellence",
      value: settings.stats.yearsOfExperience,
    },
  ];

  return (
    <>
      {/* SECTION 01 — HERO */}
      <section className="relative -mt-[70px] overflow-hidden pb-10 pt-[94px] sm:-mt-[78px] sm:pb-12 sm:pt-[112px] lg:pb-14 lg:pt-[124px]">
        <HeroBackground />

        <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-[1.05fr_1fr]">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 text-[0.7rem] font-extrabold uppercase tracking-[0.18em] sm:gap-2.5 sm:text-[0.76rem] sm:tracking-[0.2em]">
                <span className="gradient-text">Zentrix</span>
                <span aria-hidden="true" className="text-[var(--mute)]">/</span>
                <span className="text-[var(--mute)]">Digital Engineering</span>
              </div>

              <h1 className="mt-4 text-[clamp(2.1rem,7.2vw,3.8rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[var(--text)] sm:mt-5">
                Building Smart
                <br />
                Digital{" "}
                <span className="gradient-text">Technology.</span>
              </h1>

              <p className="mx-auto mt-4 max-w-[440px] text-[0.98rem] font-medium leading-[1.6] text-[var(--mute)] sm:mt-5 sm:text-[1.06rem] lg:mx-0">
                Software, AI, cloud, and automation built to scale.
              </p>

              <div className="mt-6 flex flex-wrap justify-center sm:mt-8 lg:justify-start">
                <Link
                  href="#services"
                  className="btn-primary inline-flex w-full items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[0.94rem] font-bold sm:w-auto sm:text-[0.95rem]"
                >
                  Explore Services <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="order-first lg:order-none">
              <HeroGlobe />
            </div>
          </div>

          {/* Company Highlights (Clean Borderless Metric Strip, No Cards) */}
          <div
            aria-label="Company highlights"
            className="mt-10 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-[var(--line)] pt-6 sm:mt-12 sm:pt-7 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-[var(--line)]"
          >
            {statItems.map((item, idx) => (
              <div
                key={item.label}
                className={`text-center lg:px-6 lg:text-left ${
                  idx === 0 ? "lg:pl-0" : ""
                }`}
              >
                <b className="gradient-text block text-[1.65rem] font-extrabold leading-none tracking-tight sm:text-[2rem]">
                  {item.value}
                </b>
                <span className="mt-1.5 block text-[0.84rem] font-bold text-[var(--text)] sm:mt-2 sm:text-[0.9rem]">
                  {item.label}
                </span>
                <span className="mt-0.5 block text-[0.72rem] font-medium text-[var(--mute)] sm:text-[0.76rem]">
                  {item.sub}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 02 — SERVICES: TREE-STYLE INTERACTIVE DIAGRAM */}
      <section
        id="services"
        className="relative overflow-hidden border-b border-[var(--line)] bg-[var(--bg2)] py-14 sm:py-20 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="show-in-dark pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, #176BFF, transparent 70%)" }}
        />
        <div
          aria-hidden="true"
          className="show-in-dark pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, #874BFF, transparent 70%)" }}
        />
        <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-6">
          <div className="text-center">
            <div className="eyebrow justify-center">Our Services</div>
            <h2 className="mt-3 text-[clamp(1.85rem,3.6vw,2.7rem)] font-extrabold tracking-[-0.02em] text-[var(--text)]">
              Complete <span className="gradient-text">Technology</span> Ecosystem
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[1rem] font-medium text-[var(--mute)]">
              End-to-end digital solutions to build, automate and grow your
              business.
            </p>
          </div>

          <ServiceTree />
        </div>
      </section>

      {/* SECTION 03 — FEATURED PROJECTS & CUSTOMER REVIEWS */}
      <section id="projects" className="border-b border-[var(--line)] bg-[var(--bg)] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div>
              <div className="eyebrow justify-center sm:justify-start">Projects</div>
              <h2 className="mt-3 text-[clamp(1.75rem,3.6vw,2.7rem)] font-extrabold tracking-[-0.02em] text-[var(--text)]">
                Featured Projects.
              </h2>
            </div>
            <Link
              href="/projects"
              className="btn-outline rounded-full px-5 py-2.5 text-[0.88rem] font-semibold"
            >
              View All Projects →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 6).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <ReviewsCarousel reviews={reviews} />
        </div>
      </section>

      {/* SECTION 04 — INDUSTRIES WE SERVE */}
      <section id="industries" className="bg-[var(--bg2)] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-5 text-center sm:px-6">
          <h2 className="text-[clamp(1.65rem,3.4vw,2.45rem)] font-extrabold tracking-[-0.02em] text-[var(--text)]">
            Industries We Serve
          </h2>

          <IndustriesSlideshow />
        </div>
      </section>

      {/* SECTION 05 — ABOUT ZENTRIX */}
      <AboutSection />

      {/* SECTION 08 — THE ZENTRIX ADVANTAGE */}
      <section className="border-b border-[var(--line)] bg-[var(--bg2)] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <div className="eyebrow justify-center">Why Choose Us</div>
            <h2 className="mt-3 text-[clamp(1.75rem,3.6vw,2.7rem)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[var(--text)]">
              Why Businesses Choose{" "}
              <span className="gradient-text">Zentrix.</span>
            </h2>
            <p className="mt-3 text-[0.96rem] font-medium text-[var(--mute)] sm:text-[1rem]">
              Simple, reliable technology built around your goals.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-y-8 sm:mt-14 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-[var(--line)]">
            {WHY_CHOOSE_GENTRIX.map((item, idx) => (
              <div
                key={item.title}
                className={`text-center lg:px-7 lg:text-left ${
                  idx === 0 ? "lg:pl-0" : ""
                } ${idx === 3 ? "lg:pr-0" : ""}`}
              >
                <div className="mb-3 flex items-center justify-center gap-3 sm:mb-3.5 lg:justify-start">
                  {WHY_ICONS[item.iconName]}
                  <span
                    aria-hidden="true"
                    className="h-[3px] w-7 rounded-full"
                    style={{ background: "var(--grad)" }}
                  />
                </div>
                <h3 className="text-[1.12rem] font-extrabold text-[var(--text)] sm:text-[1.15rem]">
                  {item.title}
                </h3>
                <p className="mx-auto mt-2 max-w-[320px] text-[0.92rem] font-semibold leading-relaxed text-[var(--text)]/80 sm:text-[0.94rem] lg:mx-0">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 09 — CONTACT CTA */}
      <section className="border-b border-[var(--line)] bg-[var(--bg)] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-6">
          <div
            className="flex flex-wrap items-center justify-between gap-6 rounded-[22px] p-6 text-center text-white shadow-[0_20px_50px_rgba(23,107,255,0.28)] sm:rounded-[24px] sm:p-12 sm:text-left"
            style={{ background: "var(--grad)" }}
          >
            <div className="mx-auto max-w-xl sm:mx-0">
              <div className="text-[0.72rem] font-extrabold uppercase tracking-[0.2em] text-cyan-200 sm:text-[0.74rem]">
                Ready to Start?
              </div>
              <h2 className="mt-2 text-[clamp(1.6rem,3.2vw,2.4rem)] font-extrabold tracking-[-0.02em]">
                Let&apos;s Build Something Great.
              </h2>
              <p className="mt-2 text-[0.96rem] font-medium text-white/95 sm:text-[1.02rem]">
                Tell us what you want to build and our team will map out the
                right solution.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-[#050B18] px-7 py-3.5 text-[0.95rem] font-bold text-white shadow-[0_12px_28px_rgba(5,11,24,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B1428] hover:shadow-[0_14px_32px_rgba(5,11,24,0.48)] sm:w-auto"
            >
              Start a Project <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
