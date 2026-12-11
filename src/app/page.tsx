import React from "react";
import Link from "next/link";
import {
  CalendarCheck,
  Layers,
  PlayCircle,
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
      <section className="relative -mt-[80px] overflow-hidden bg-[var(--bg)] sm:-mt-[90px] lg:flex lg:min-h-[100svh] lg:flex-col">
        <HeroBackground />

        <div className="relative z-10 flex flex-1 items-center pb-6 pt-[98px] sm:pb-8 sm:pt-[110px] lg:pb-6 lg:pt-[108px]">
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
                  <span className="gradient-text">Technology.</span>
                </h1>

                <p className="mx-auto mt-3.5 max-w-[460px] text-[1.0625rem] font-medium leading-[1.6] text-[var(--text)]/90 sm:mt-4 lg:mx-0">
                  Software, AI, cloud, and automation built to scale.
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-3.5 sm:mt-6 lg:justify-start">
                  <Link
                    href="#services"
                    className="btn-primary group inline-flex w-full items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[0.95rem] font-semibold sm:w-auto"
                  >
                    Explore Services{" "}
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1.5"
                    >
                      →
                    </span>
                  </Link>
                  <Link
                    href="#about"
                    className="btn-outline inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[0.95rem] font-semibold sm:w-auto"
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
            <div className="hero-stats-dock relative grid grid-cols-2 gap-x-4 gap-y-5 overflow-hidden rounded-2xl px-5 py-5 sm:px-8 sm:py-6 lg:flex lg:items-center lg:justify-between lg:gap-8">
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
                  className="hero-stat-item relative flex cursor-default items-center justify-start gap-3 sm:gap-3.5"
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
            <div className="eyebrow hidden justify-center sm:inline-flex">
              Our Services
            </div>
            <h2 className="text-[clamp(1.75rem,3.6vw,2.7rem)] font-bold tracking-[-0.02em] text-[var(--text)] sm:mt-3">
              <span className="sm:hidden">
                Our <span className="gradient-text">Services</span>
              </span>
              <span className="hidden sm:inline">
                Complete <span className="gradient-text">Technology</span> Ecosystem
              </span>
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-[0.98rem] font-medium text-[var(--text)]/88 sm:mt-3 sm:text-[1.0625rem]">
              <span className="sm:hidden">
                Build, automate and grow your business.
              </span>
              <span className="hidden sm:inline">
                End-to-end digital solutions to build, automate and grow your
                business.
              </span>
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
            <h2 className="text-[clamp(1.85rem,3.6vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[var(--text)]">
              Why Choose <span className="gradient-text">Zentrix.</span>
            </h2>
            <p className="mt-3 text-[1.0625rem] font-medium text-[var(--text)]/88 sm:text-[1.1rem]">
              Reliable technology built around your goals.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-[1080px] grid-cols-1 gap-8 sm:mt-12 sm:gap-10 md:grid-cols-2 lg:gap-x-14 lg:gap-y-10">
            {WHY_CHOOSE_GENTRIX.map((item, idx) => (
              <div
                key={item.title}
                className="flex items-start gap-5 border-t border-[var(--line)] pt-6 text-left"
              >
                <span className="shrink-0 text-[1.75rem] font-extrabold leading-none tracking-tight tabular-nums text-[var(--blue)] sm:text-[2rem]">
                  0{idx + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[1.22rem] font-bold leading-snug text-[var(--text)] sm:text-[1.32rem]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[1rem] font-medium leading-relaxed text-[var(--text)]/88 sm:text-[1.0625rem]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 09 — CONTACT CTA */}
      <section className="border-b border-[var(--line)] bg-[var(--bg)] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-6">
          <div className="glass-surface mx-auto max-w-[1080px] rounded-[24px] border px-6 py-10 text-center sm:px-12 sm:py-14">
            <div className="text-[0.8rem] font-bold uppercase tracking-[0.22em] text-[var(--blue)]">
              Ready to Start?
            </div>
            <h2 className="mt-3 text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[var(--text)]">
              Let&apos;s Build{" "}
              <span className="gradient-text">Something Great.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-[1.0625rem] font-medium leading-relaxed text-[var(--text)]/88 sm:text-[1.14rem]">
              Tell us what you want to build and our team will map out the
              right solution.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5 sm:mt-8">
              <Link
                href="/contact"
                className="btn-primary inline-flex w-full items-center justify-center gap-2.5 rounded-full px-8 py-4 text-[1rem] font-bold sm:w-auto"
              >
                Start a Project <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/services"
                className="btn-outline inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-4 text-[1rem] font-semibold sm:w-auto"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
