import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/frontend/components/PageHeader";
import { HoverArrow } from "@/frontend/components/HoverArrow";

export const metadata: Metadata = {
  title: "AI Solutions",
  description:
    "AI assistants, chatbots, intelligent automation, and business workflow automation by Gentrix Global Technologies.",
};

export default function AiSolutionsPage() {
  const capabilities = [
    {
      title: "AI Assistants",
      desc: "Context-aware internal assistants that help teams retrieve knowledge and execute tasks faster.",
    },
    {
      title: "AI Chatbots",
      desc: "24/7 customer support and lead qualification bots integrated with your website and CRM.",
    },
    {
      title: "Intelligent Automation",
      desc: "Automated document extraction, classification, and decision-support pipelines.",
    },
    {
      title: "Business Workflow Automation",
      desc: "End-to-end orchestration connecting email, databases, invoicing, and notifications.",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 py-14 sm:px-6 lg:py-20">
      <div className="max-w-3xl">
        <PageHeader
          backHref="/#services"
          backLabel="All Services"
          eyebrow="AI & Automation"
          title="Practical AI That Works for Your Business."
          description="We build focused AI assistants and automated workflows that eliminate repetitive manual work and integrate cleanly with your existing stack."
        />
      </div>

      <div className="mt-12 grid grid-cols-1 border-t border-[var(--line)] sm:grid-cols-2">
        {capabilities.map((cap, idx) => (
          <div
            key={cap.title}
            className={`border-b border-[var(--line)] py-8 sm:px-6 ${
              idx % 2 === 0 ? "sm:border-r sm:pl-0" : "sm:pr-0"
            }`}
          >
            <h2 className="text-[1.22rem] font-extrabold text-[var(--text)]">
              {cap.title}
            </h2>
            <p className="mt-2 font-medium text-[var(--mute)]">{cap.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <Link
          href="/contact"
          className="btn-primary group inline-flex items-center gap-1.5 rounded-full px-7 py-3.5 text-[0.95rem] font-bold"
        >
          Discuss AI Automation <HoverArrow />
        </Link>
      </div>
    </div>
  );
}
