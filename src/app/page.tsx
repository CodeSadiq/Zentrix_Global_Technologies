import React from "react";
import Link from "next/link";
import {
  CalendarCheck,
  Headphones,
  Layers,
  Lightbulb,
  PlayCircle,
  ShieldCheck,
  Star,
  Users,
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
  Lightbulb: <Lightbulb className="h-5 w-5" strokeWidth={2} />,
  ShieldCheck: <ShieldCheck className="h-5 w-5" strokeWidth={2} />,
  Layers: <Layers className="h-5 w-5" strokeWidth={2} />,
  Headphones: <Headphones className="h-5 w-5" strokeWidth={2} />,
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
      value: settings.stats.projectsDelivered,
      icon: <Layers className="h-5 w-5" strokeWidth={2} />,
    },
    {
      label: "Industries Served",
      value: settings.stats.industriesServed,
      icon: <Users className="h-5 w-5" strokeWidth={2} />,
    },
    {
      label: "Client Satisfaction",
      value: settings.stats.clientSatisfaction,
      icon: <Star className="h-5 w-5" strokeWidth={2} />,
    },
    {
      label: "Years of Experience",
      value: settings.stats.yearsOfExperience,
      icon: <CalendarCheck className="h-5 w-5" strokeWidth={2} />,
    },
  ];

  return (
    <>
      {/* SECTION 01 — HERO */}
      <section className="relative -mt-[70px] overflow-hidden bg-[var(--bg)] sm:-mt-[78px] lg:flex lg:min-h-[100svh] lg:flex-col">
        <HeroBackground />

        <div className="relative z-10 flex flex-1 items-center pb-6 pt-[88px] sm:pb-8 sm:pt-[98px] lg:pb-6 lg:pt-[96px]">
          <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-6">
            <div className="grid grid-cols-1 items-center gap-5 sm:gap-6 lg:grid-cols-[1.06fr_0.98fr]">
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center gap-2 text-[0.74rem] font-bold uppercase tracking-[0.18em] sm:gap-2.5 sm:text-[0.78rem] sm:tracking-[0.2em]">
                  <span className="text-[var(--blue)]">Zentrix</span>
                  <span aria-hidden="true" className="text-[var(--text)]/60">/</span>
                  <span className="text-[var(--text)]/90">Digital Engineering</span>
                </div>

                <h1 className="mt-3 text-[clamp(2.3125rem,4.5vw,4.125rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[var(--text)] sm:mt-4">
                  Building Smart
                  <br />
                  Digital{" "}
                  <span className="gradient-text">Technology.</span>
                </h1>

                <p className="mx-auto mt-3.5 max-w-[460px] text-[1.0625rem] font-normal leading-[1.6] text-[var(--text)]/90 sm:mt-4 lg:mx-0">
                  Software, AI, cloud, and automation built to scale.
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-3.5 sm:mt-6 lg:justify-start">
                  <Link
                    href="#services"
                    className="btn-primary inline-flex w-full items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[0.95rem] font-semibold sm:w-auto"
                  >
                    Explore Services <span aria-hidden="true">→</span>
                  </Link>
                  <Link
                    href="#about"
                    className="btn-outline inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--card)]/75 px-6 py-3.5 text-[0.95rem] font-semibold sm:w-auto"
                  >
                    <PlayCircle className="h-[18px] w-[18px] text-[var(--blue)]" strokeWidth={2} />
                    Watch Our Story
                  </Link>
                </div>
              </div>

              <div className="order-first lg:order-none">
                <HeroGlobe />
              </div>
            </div>
          </div>
        </div>

        {/* Seamless Bottom Fade & Formatted Highlights Dock */}
        <div
          aria-label="Company highlights"
          className="relative z-10 pb-8 pt-4 sm:pb-10 sm:pt-5"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, var(--bg) 35%, var(--bg2) 100%)",
          }}
        >
          <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-6">
            <div className="hero-stats-dock relative grid grid-cols-2 gap-x-4 gap-y-5 overflow-hidden rounded-2xl border px-5 py-5 sm:px-8 sm:py-6 lg:flex lg:items-center lg:justify-between lg:gap-8">
              {/* Top specular glass shine edge (Dark Mode only) */}
              <span
                aria-hidden="true"
                className="show-in-dark pointer-events-none absolute inset-x-10 top-0 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.65) 35%, rgba(0,200,255,0.7) 65%, transparent 100%)",
                }}
              />
              {statItems.map((item) => (
                <div
                  key={item.label}
                  className="relative flex items-center justify-start gap-3 sm:gap-3.5"
                >
                  <span className="hero-stat-icon grid h-11 w-11 shrink-0 place-items-center rounded-full">
                    {item.icon}
                  </span>
                  <div className="min-w-0 text-left">
                    <b className="block text-[1.45rem] font-bold leading-none tracking-tight text-[var(--text)] sm:text-[1.7rem]">
                      {item.value}
                    </b>
                    <span className="mt-1 block text-[0.82rem] font-medium text-[var(--mute)] sm:text-[0.86rem]">
                      {item.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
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
            <h2 className="mt-3 text-[clamp(1.85rem,3.6vw,2.7rem)] font-bold tracking-[-0.02em] text-[var(--text)]">
              Complete <span className="gradient-text">Technology</span> Ecosystem
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[1.0625rem] font-normal text-[var(--text)]/85">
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
              <h2 className="mt-3 text-[clamp(1.75rem,3.6vw,2.7rem)] font-bold tracking-[-0.02em] text-[var(--text)]">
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
      <section
        id="industries"
        className="bg-[var(--bg2)] py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1280px] px-5 text-center sm:px-6">
          <h2 className="text-[clamp(1.65rem,3.4vw,2.45rem)] font-bold tracking-[-0.02em] text-[var(--text)]">
            Industries We Serve
          </h2>

          <IndustriesSlideshow />
        </div>
      </section>

      {/* SECTION 05 — ABOUT ZENTRIX */}
      <AboutSection />

      {/* SECTION 08 — THE ZENTRIX ADVANTAGE */}
      <section className="border-b border-[var(--line)] bg-[var(--bg2)] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <div className="eyebrow justify-center">Why Choose Us</div>
            <h2 className="mt-3 text-[clamp(1.75rem,3.6vw,2.7rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[var(--text)]">
              Why Businesses Choose{" "}
              <span className="gradient-text">Zentrix.</span>
            </h2>
            <p className="mt-3 text-[1.0625rem] font-normal text-[var(--text)]/85">
              Simple, reliable technology built around your goals.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {WHY_CHOOSE_GENTRIX.map((item) => (
              <div key={item.title} className="flex items-start gap-3.5 text-left">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--blue)]/14 text-[var(--blue)]">
                  {WHY_ICONS[item.iconName]}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[1.06rem] font-semibold leading-snug text-[var(--text)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[0.88rem] font-normal leading-relaxed text-[var(--text)]/82">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 09 — CONTACT CTA */}
      <section className="border-b border-[var(--line)] bg-[var(--bg)] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-6">
          <div
            className="cta-banner-shell flex flex-wrap items-center justify-between gap-6 rounded-[22px] p-6 text-center text-[#F7F9F6] sm:rounded-[24px] sm:p-12 sm:text-left"
          >
            <div className="mx-auto max-w-xl sm:mx-0">
              <div className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#F7F9F6]/85 sm:text-[0.74rem]">
                Ready to Start?
              </div>
              <h2 className="mt-2 text-[clamp(1.6rem,3.2vw,2.4rem)] font-bold tracking-[-0.02em]">
                Let&apos;s Build Something Great.
              </h2>
              <p className="mt-2 text-[1rem] font-normal text-[#F7F9F6]/90 sm:text-[1.0625rem]">
                Tell us what you want to build and our team will map out the
                right solution.
              </p>
            </div>
            <Link
              href="/contact"
              className="cta-button-contrast inline-flex w-full items-center justify-center gap-2 rounded-full border px-7 py-3.5 text-[0.95rem] font-semibold transition-all duration-200 hover:-translate-y-0.5 sm:w-auto"
            >
              Start a Project <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
