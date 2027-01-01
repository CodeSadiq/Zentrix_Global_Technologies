import React from "react";
import Link from "next/link";
import {
  BarChart3,
  Cloud,
  Cpu,
  Home,
  MonitorCog,
  ShieldCheck,
} from "lucide-react";
import { ContactForm } from "@/frontend/components/ContactForm";
import { LiveBuildingGrid } from "@/frontend/components/LiveBuildingGrid";
import { INDUSTRIES } from "@/frontend/data";
import {
  getProjects,
  getReviews,
  getServices,
  getSettings,
} from "@/backend/services/store";
import { ServiceItem } from "@/types";

export const dynamic = "force-dynamic";

const SERVICE_ICONS: Record<
  ServiceItem["iconName"],
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  MonitorCode: MonitorCog,
  Cpu,
  Home,
  Cloud,
  BarChart3,
  ShieldCheck,
};

export default async function HomePage() {
  const [projects, services, reviews, settings] = await Promise.all([
    getProjects(true),
    getServices(),
    getReviews(true),
    getSettings(),
  ]);

  const completedProjects = projects.filter((p) => p.status === "Completed");
  const activeProjects = projects.filter((p) => p.status !== "Completed");
  const heroCards = projects.slice(0, 2);
  const workCards =
    completedProjects.length > 0 ? completedProjects : projects.slice(0, 5);

  const mission =
    settings.company.mission && !settings.company.mission.startsWith("[Editable")
      ? settings.company.mission
      : "Deliver practical, scalable software, AI, cloud, and automation solutions tailored to real business goals.";
  const vision =
    settings.company.vision && !settings.company.vision.startsWith("[Editable")
      ? settings.company.vision
      : "Be a trusted global technology partner helping businesses build smarter digital systems.";

  const marqueeItems = [...services, ...services];

  return (
    <>
      {/* SECTION 01 — HERO */}
      <section id="home" className="overflow-hidden pb-24 pt-14">
        <div className="mx-auto grid w-[min(1200px,calc(100%-40px))] grid-cols-1 items-center gap-8 lg:grid-cols-2">
          <div>
            <span className="tag">Your technology partner</span>
            <h1 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.8rem)] font-bold uppercase leading-[1.02] tracking-[-0.03em] text-white">
              Building the future through technology.
            </h1>
            <p className="my-6 max-w-[28em] text-[1.1rem] text-[#9B9B96]">
              We empower businesses and individuals with software, AI, smart
              automation and digital solutions.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="#services" className="btn">
                Explore Services <i>→</i>
              </Link>
              <Link href="#contact" className="btn g">
                Contact Us
              </Link>
            </div>
          </div>

          <div className="stage" aria-hidden="true">
            <svg className="lap" viewBox="0 0 420 330">
              <path d="M40 284h340l26 24H14z" fill="#C46A1B" />
              <rect
                x="48"
                y="24"
                width="324"
                height="252"
                rx="16"
                fill="#F28A2E"
              />
              <rect
                x="62"
                y="38"
                width="296"
                height="224"
                rx="8"
                fill="#0C0C0C"
              />
              <g fill="#C8F03C">
                <rect x="82" y="64" width="90" height="8" rx="4" />
                <rect x="82" y="92" width="150" height="8" rx="4" opacity=".55" />
                <rect x="100" y="120" width="120" height="8" rx="4" opacity=".55" />
                <rect x="100" y="148" width="70" height="8" rx="4" />
              </g>
              <g fill="#F28A2E">
                <rect x="82" y="176" width="110" height="8" rx="4" />
                <rect x="82" y="204" width="60" height="8" rx="4" opacity=".6" />
              </g>
              <rect
                x="252"
                y="64"
                width="86"
                height="120"
                rx="10"
                fill="#1C1C1C"
              />
              <path
                d="M262 166l20-30 18 18 16-34 12 46"
                fill="none"
                stroke="#C8F03C"
                strokeWidth="3"
              />
            </svg>

            {heroCards[0] && (
              <div className="fc a">
                <div
                  className="aspect-[16/10] overflow-hidden rounded-[12px] bg-[#0C0C0C]"
                  style={{
                    backgroundImage: heroCards[0].thumbnailUrl
                      ? `url(${heroCards[0].thumbnailUrl})`
                      : undefined,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                <b className="mt-2 block font-display text-[0.9rem] leading-[1.2] text-[#0C0C0C]">
                  {heroCards[0].title}
                </b>
                <p className="mt-0.5 text-[0.72rem] leading-[1.3] text-[#5B5B55]">
                  {heroCards[0].status} · {heroCards[0].servicesUsed[0] ?? "Engineering"}
                </p>
              </div>
            )}

            {heroCards[1] && (
              <div className="fc b">
                <div
                  className="aspect-[16/10] overflow-hidden rounded-[12px] bg-[#0C0C0C]"
                  style={{
                    backgroundImage: heroCards[1].thumbnailUrl
                      ? `url(${heroCards[1].thumbnailUrl})`
                      : undefined,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                <b className="mt-2 block font-display text-[0.9rem] leading-[1.2] text-[#0C0C0C]">
                  {heroCards[1].title}
                </b>
                <p className="mt-0.5 text-[0.72rem] leading-[1.3] text-[#5B5B55]">
                  {heroCards[1].status} · {heroCards[1].servicesUsed[0] ?? "Engineering"}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="mq" aria-hidden="true">
        <div className="mq-track">
          {marqueeItems.map((s, idx) => (
            <span key={`${s.slug}-${idx}`}>{s.name}</span>
          ))}
        </div>
      </div>

      {/* SECTION 02 — WHAT WE OFFER */}
      <section id="services" className="py-24">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))] text-center">
          <span className="tag">Services</span>
          <h2 className="mx-auto mt-4 max-w-[14em] font-display text-[clamp(1.9rem,4.4vw,3.4rem)] font-bold uppercase leading-[1.05] tracking-[-0.025em] text-white">
            What we offer
          </h2>
          <p className="mt-3.5 text-[#9B9B96]">
            Six technology divisions. One accountable team.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-5 text-left md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.iconName] ?? MonitorCog;
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="sc"
                >
                  <span className="font-display text-[0.8rem] font-semibold text-[#5B5B55]">
                    0{idx + 1}
                  </span>
                  <div className="ic">
                    <Icon className="h-9 w-9" strokeWidth={1.6} />
                  </div>
                  <h3 className="mt-1.5 font-display text-[1.4rem] font-semibold uppercase leading-[1.2] tracking-[-0.01em] text-[#0C0C0C]">
                    {service.name}
                  </h3>
                  <p className="text-[0.95rem] text-[#5B5B55]">
                    {service.shortDesc}
                  </p>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-1.5">
                    {service.subServices.slice(0, 4).map((sub) => (
                      <li
                        key={sub}
                        className="rounded-full border border-[#CFCAB9] px-3 py-1.5 text-[0.78rem] font-semibold text-[#0C0C0C]"
                      >
                        {sub}
                      </li>
                    ))}
                  </ul>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 03 — WORK WE HAVE DELIVERED (CREAM) */}
      <section id="work" className="cr-section py-20">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))] text-center">
          <span className="tag">Completed projects</span>
          <h2 className="mx-auto mt-4 max-w-[14em] font-display text-[clamp(1.9rem,4.4vw,3.4rem)] font-bold uppercase leading-[1.05] tracking-[-0.025em] text-[#0C0C0C]">
            Work we have delivered
          </h2>
          <p className="mt-3 text-[#5B5B55]">
            Live portfolio builds managed from the Gentrix Admin Dashboard.
          </p>

          {workCards.length > 0 && (
            <div className="wk text-left">
              {workCards.slice(0, 5).map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="fc-dark block"
                >
                  <div
                    className="aspect-[16/10] overflow-hidden rounded-[12px] bg-[#161616]"
                    style={{
                      backgroundImage: project.thumbnailUrl
                        ? `url(${project.thumbnailUrl})`
                        : undefined,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                  <b className="mt-2.5 block font-display text-[1.05rem] leading-[1.2] text-white">
                    {project.title}
                  </b>
                  <span className="mt-1.5 inline-block rounded-full bg-[#C8F03C] px-2.5 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-[#0C0C0C]">
                    {project.status}
                  </span>
                  <p className="mt-1.5 text-[0.8rem] leading-[1.35] text-[#9B9B96]">
                    {project.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          )}

          <div className="mt-8 rounded-[20px] border border-dashed border-[#BDB8A6] p-6 text-center">
            <h3 className="font-display text-[1.2rem] font-semibold text-[#0C0C0C]">
              Customer reviews
            </h3>
            {reviews.length === 0 ? (
              <p className="mt-1 text-[#5B5B55]">
                Approved reviews from real clients will appear here, linked to
                their projects.
              </p>
            ) : (
              <div className="mt-4 grid grid-cols-1 gap-4 text-left md:grid-cols-3">
                {reviews.slice(0, 3).map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-2xl border border-[#CFCAB9] bg-white p-4"
                  >
                    <p className="text-[0.9rem] font-medium text-[#0C0C0C]">
                      &ldquo;{rev.reviewText}&rdquo;
                    </p>
                    <div className="mt-2 text-[0.78rem] font-bold text-[#5B5B55]">
                      {rev.customerName} · {rev.projectName}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 04 — CURRENTLY BUILDING */}
      <section id="building" className="py-24">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))] text-center">
          <span className="tag">In progress</span>
          <h2 className="mx-auto mt-4 max-w-[14em] font-display text-[clamp(1.9rem,4.4vw,3.4rem)] font-bold uppercase leading-[1.05] tracking-[-0.025em] text-white">
            Currently building
          </h2>

          <LiveBuildingGrid
            projects={activeProjects.length > 0 ? activeProjects : projects}
          />

          <p className="mt-5 text-center text-[0.8rem] text-[#9B9B96]">
            Titles, statuses, and delivery deadlines sync live from the Gentrix
            Admin Database.
          </p>
        </div>
      </section>

      {/* SECTION 05 — INDUSTRIES */}
      <section
        id="industries"
        className="mx-4 rounded-[40px] bg-[#E6E2D7] py-20 text-[#0C0C0C]"
      >
        <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full bg-[#0C0C0C] px-3.5 py-1.5 text-[0.78rem] font-semibold tracking-[0.04em] text-[#C8F03C]">
                Industries
              </span>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,4.4vw,3.4rem)] font-bold uppercase leading-[1.05] tracking-[-0.025em] text-[#0C0C0C]">
                Technology across industries
              </h2>
            </div>
            <p className="max-w-md text-[0.95rem] text-[#5B5B55]">
              Every sector runs on different constraints. Here is how we adapt
              our engineering to fit.
            </p>
          </div>

          <div className="mt-12 border-t border-[#CFCAB9]">
            {INDUSTRIES.map((ind, idx) => {
              const rowAccents = [
                "bg-[#C8F03C] text-[#0C0C0C]",
                "bg-[#F28A2E] text-[#0C0C0C]",
                "bg-[#0C0C0C] text-[#C8F03C]",
                "bg-[#E0B64A] text-[#0C0C0C]",
                "bg-[#2563EB] text-white",
                "bg-[#10B981] text-[#0C0C0C]",
              ];
              const badgeClass = rowAccents[idx % rowAccents.length];

              return (
                <Link
                  key={ind.slug}
                  href="/#contact"
                  className="group grid grid-cols-1 items-center gap-4 border-b border-[#CFCAB9] py-7 transition-colors hover:border-[#0C0C0C]/40 md:grid-cols-[72px_1.1fr_1.4fr_auto] md:gap-6"
                >
                  <span
                    className={`inline-flex h-9 w-12 items-center justify-center rounded-full font-display text-[0.88rem] font-bold tabular-nums ${badgeClass}`}
                  >
                    0{idx + 1}
                  </span>

                  <h3 className="font-display text-[1.45rem] font-bold uppercase tracking-[-0.015em] text-[#0C0C0C] transition-colors group-hover:text-[#5B5B55] sm:text-[1.75rem]">
                    {ind.name}
                  </h3>

                  <div>
                    <p className="text-[0.95rem] leading-relaxed text-[#5B5B55]">
                      {ind.summary}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {ind.solutions.map((sol) => (
                        <span
                          key={sol}
                          className="rounded-full border border-[#CFCAB9] bg-[#F2EFE7] px-3 py-1 text-[0.75rem] font-semibold text-[#0C0C0C]"
                        >
                          {sol}
                        </span>
                      ))}
                    </div>
                  </div>

                  <span className="hidden h-11 w-11 shrink-0 place-items-center rounded-full bg-[#0C0C0C] text-[1rem] text-[#C8F03C] transition-transform duration-200 group-hover:-rotate-45 group-hover:bg-[#F28A2E] group-hover:text-[#0C0C0C] md:grid">
                    ↗
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 06 — ABOUT GENTRIX */}
      <section id="about" className="py-24">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
            {/* Left: Company Overview, Mission/Vision, Why Choose Gentrix */}
            <div>
              <span className="tag">About Gentrix</span>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,4.4vw,3.4rem)] font-bold uppercase leading-[1.05] tracking-[-0.025em] text-white">
                A technology company for the digital era
              </h2>
              <p className="mt-4 max-w-[34em] text-[#9B9B96]">
                Gentrix Global Technologies delivers software, AI, data
                analytics, smart automation, and IT services as a single
                connected partner.
              </p>

              <div className="my-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-[22px] border border-[#2B2B2B] bg-[#161616] p-5">
                  <span className="font-display text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#C8F03C]">
                    Mission
                  </span>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-[#E6E2D7]">
                    {mission}
                  </p>
                </div>
                <div className="rounded-[22px] border border-[#2B2B2B] bg-[#161616] p-5">
                  <span className="font-display text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#F28A2E]">
                    Vision
                  </span>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-[#E6E2D7]">
                    {vision}
                  </p>
                </div>
              </div>

              <Link href="/about" className="btn">
                Know More <i>→</i>
              </Link>
            </div>

            {/* Right: Founder & Leadership Card */}
            <aside className="rounded-[32px] border border-[#2B2B2B] bg-[#161616] p-6 sm:p-7">
              <div className="overflow-hidden rounded-[22px] bg-[#0C0C0C]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/founder-amardip.jpg"
                  alt="Amardip Kumar — Founder, Gentrix Global Technologies"
                  className="aspect-[4/4] w-full object-cover object-top"
                />
              </div>

              <div className="mt-5">
                <span className="inline-block rounded-full bg-[#C8F03C] px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-[#0C0C0C]">
                  Founder &amp; Lead Engineer
                </span>
                <h3 className="mt-2.5 font-display text-[1.45rem] font-bold uppercase tracking-[-0.015em] text-white">
                  Amardip Kumar
                </h3>
                <p className="mt-0.5 text-[0.86rem] font-medium text-[#9B9B96]">
                  Data Science, AI &amp; Software · Mumbai
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 08 — CONTACT (CREAM) */}
      <section id="contact" className="cr-section py-20">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))] text-center">
          <span className="tag">Contact</span>
          <h2 className="mx-auto mt-4 max-w-[14em] font-display text-[clamp(1.9rem,4.4vw,3.4rem)] font-bold uppercase leading-[1.05] tracking-[-0.025em] text-[#0C0C0C]">
            Let&apos;s build something great
          </h2>
          <p className="mt-3 text-[#5B5B55]">
            Turn your ideas into real solutions.
          </p>
          <ContactForm services={services} variant="cream" />
        </div>
      </section>
    </>
  );
}
