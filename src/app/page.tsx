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
import { TicketLookupBox } from "@/frontend/components/TicketLookupBox";
import { INDUSTRIES } from "@/frontend/data";
import {
  getProjects,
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

function pickRandom<T>(items: T[], count: number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

export default async function HomePage() {
  const [projects, services, settings] = await Promise.all([
    getProjects(true),
    getServices(),
    getSettings(),
  ]);

  const completedProjects = projects.filter((p) => p.status === "Completed");
  const activeProjects = projects.filter((p) => p.status !== "Completed");
  const selectedHero = (settings.heroProjectIds ?? [])
    .map((id) => projects.find((p) => p.id === id))
    .filter((p): p is (typeof projects)[number] => Boolean(p));
  const heroCards = [...selectedHero];
  for (const p of projects) {
    if (heroCards.length >= 2) break;
    if (!heroCards.some((h) => h.id === p.id)) heroCards.push(p);
  }
  const homeServices = pickRandom(services, 3);
  const homeIndustries = pickRandom(INDUSTRIES, 3);
  const workCards = pickRandom(
    completedProjects.length > 0 ? completedProjects : projects,
    3
  );
  const buildingCards = pickRandom(
    activeProjects.length > 0 ? activeProjects : projects,
    3
  );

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
            {homeServices.map((service, idx) => {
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

          <div className="mt-10 flex justify-center">
            <Link href="/services" className="btn">
              <span>View All Services</span>
              <i>→</i>
            </Link>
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
              {workCards.map((project) => (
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

          <div className="mt-10 flex justify-center">
            <Link href="/projects" className="btn k">
              <span>View All Projects</span>
              <i>→</i>
            </Link>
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

          <LiveBuildingGrid projects={buildingCards} />

          <p className="mt-5 text-center text-[0.8rem] text-[#9B9B96]">
            Titles, statuses, and delivery deadlines sync live from the Gentrix
            Admin Database.
          </p>

          <div className="mt-7 flex justify-center">
            <Link href="/projects" className="btn">
              <span>View All Projects</span>
              <i>→</i>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 05 — INDUSTRIES */}
      <section
        id="industries"
        className="mx-4 rounded-[40px] bg-[#E6E2D7] py-20 text-[#0C0C0C]"
      >
        <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
          <div>
            <span className="inline-block rounded-full bg-[#0C0C0C] px-3.5 py-1.5 text-[0.78rem] font-semibold tracking-[0.04em] text-[#C8F03C]">
              Industries
            </span>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,4.4vw,3.4rem)] font-bold uppercase leading-[1.05] tracking-[-0.025em] text-[#0C0C0C]">
              Industries we serve
            </h2>
            <p className="mt-3 max-w-xl text-[0.98rem] leading-relaxed text-[#5B5B55]">
              Practical websites, internal tools, and software systems tailored
              to how each business operates.
            </p>
          </div>

          <div className="mt-12 border-t border-[#CFCAB9]">
            {homeIndustries.map((ind, idx) => {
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
                  href={`/industries/${ind.slug}`}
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
                    <p className="text-[0.96rem] leading-relaxed text-[#3F3F3A]">
                      {ind.summary}
                    </p>
                    <p className="mt-2 text-[0.82rem] font-semibold tracking-[0.01em] text-[#0C0C0C]/75">
                      {ind.solutions.join("  ·  ")}
                    </p>
                  </div>

                  <span className="hidden h-11 w-11 shrink-0 place-items-center rounded-full bg-[#0C0C0C] text-[1rem] text-[#C8F03C] transition-transform duration-200 group-hover:-rotate-45 group-hover:bg-[#F28A2E] group-hover:text-[#0C0C0C] md:grid">
                    →
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-10 flex justify-center">
            <Link href="/industries" className="btn k">
              <span>View All Industries</span>
              <i>→</i>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 06 — ABOUT GENTRIX */}
      <section id="about" className="py-24">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
            {/* Left: Editorial Overview, Mission/Vision, Dynamic Stats */}
            <div>
              <span className="tag">About Gentrix</span>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,4.2vw,3.2rem)] font-bold uppercase leading-[1.04] tracking-[-0.025em] text-white">
                Practical technology for growing businesses
              </h2>
              <p className="mt-4 max-w-[36em] text-[0.98rem] leading-relaxed text-[#9B9B96]">
                Based in Mumbai, Gentrix Global Technologies builds web
                platforms, mobile apps, and internal dashboards for businesses
                and founders who want dependable engineering without agency
                bloat.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#2B2B2B] pt-6 sm:grid-cols-2">
                <div>
                  <div className="flex items-center gap-2 font-display text-[0.74rem] font-bold uppercase tracking-[0.14em] text-[#C8F03C]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C8F03C]" />
                    <span>Mission</span>
                  </div>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-[#E6E2D7]">
                    {mission}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 font-display text-[0.74rem] font-bold uppercase tracking-[0.14em] text-[#F28A2E]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F28A2E]" />
                    <span>Vision</span>
                  </div>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-[#E6E2D7]">
                    {vision}
                  </p>
                </div>
              </div>

              <div className="my-8 grid grid-cols-2 divide-y divide-[#2B2B2B] border-y border-[#2B2B2B] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                {[
                  {
                    value: settings.stats.projectsDelivered,
                    label: "Projects Done",
                  },
                  {
                    value: settings.stats.industriesServed,
                    label: "Industries",
                  },
                  {
                    value: settings.stats.clientSatisfaction,
                    label: "Satisfaction",
                  },
                  {
                    value: settings.stats.yearsOfExperience,
                    label: "Years Exp.",
                  },
                ].map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={`py-4 ${idx > 0 ? "sm:pl-5" : ""} ${idx < 3 ? "sm:pr-4" : ""}`}
                  >
                    <div className="font-display text-[1.85rem] font-bold leading-none text-white tabular-nums">
                      {stat.value}
                    </div>
                    <div className="mt-1.5 text-[0.76rem] font-medium text-[#9B9B96]">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <Link href="/about" className="btn">
                Know More <i>→</i>
              </Link>
            </div>

            {/* Right: Founder & Leadership */}
            <aside className="overflow-hidden rounded-[28px] border border-[#2B2B2B] bg-[#141414] p-5 sm:p-6">
              <div className="overflow-hidden rounded-[20px] bg-[#0C0C0C]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/founder-amardip.jpg"
                  alt="Amardip Kumar — Founder, Gentrix Global Technologies"
                  className="aspect-[4/4] w-full object-cover object-top"
                />
              </div>

              <div className="mt-5 flex items-end justify-between gap-4 border-t border-[#2B2B2B] pt-4">
                <div>
                  <div className="font-display text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[#C8F03C]">
                    Founder &amp; Lead Engineer
                  </div>
                  <h3 className="mt-1 font-display text-[1.4rem] font-bold uppercase tracking-[-0.015em] text-white">
                    Amardip Kumar
                  </h3>
                  <p className="mt-0.5 text-[0.84rem] text-[#9B9B96]">
                    Data Science, AI &amp; Software · Mumbai
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 08 — CONTACT (CREAM) */}
      <section id="contact" className="cr-section py-20">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row md:items-start">
            <div className="text-center md:text-left">
              <span className="tag">Contact</span>
              <h2 className="mt-4 max-w-[14em] font-display text-[clamp(1.9rem,4.4vw,3.4rem)] font-bold uppercase leading-[1.05] tracking-[-0.025em] text-[#0C0C0C]">
                Let&apos;s build something great
              </h2>
              <p className="mt-3 text-[#5B5B55]">
                Turn your ideas into real solutions.
              </p>
            </div>
            <TicketLookupBox compact />
          </div>
          <ContactForm services={services} variant="cream" />
        </div>
      </section>
    </>
  );
}
