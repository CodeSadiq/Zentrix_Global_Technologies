import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TicketLookupBox } from "@/frontend/components/TicketLookupBox";

export const metadata: Metadata = {
  title: "View Project Ticket",
  description:
    "Enter your Gentrix Global Technologies ticket number to view project details and chat with our team.",
};

export default function TicketsLookupPage() {
  return (
    <div className="mx-auto w-full max-w-[900px] px-4 py-10 sm:px-6 lg:py-16">
      <div className="rounded-[36px] bg-[#F2EFE6] px-6 py-10 text-[#0C0C0C] sm:px-10 lg:px-14 lg:py-14">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <Link
            href="/#contact"
            className="group inline-flex items-center gap-1.5 text-[0.88rem] font-semibold text-[#5B5B55] transition-colors hover:text-[#0C0C0C]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-x-1" />
            <span>Back to Contact</span>
          </Link>
          <span aria-hidden="true" className="text-[#CFCAB9]">
            /
          </span>
          <span className="inline-block rounded-full bg-[#0C0C0C] px-3 py-1 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[#C8F03C]">
            Project Ticket
          </span>
        </div>

        <h1 className="font-display text-[clamp(1.9rem,4vw,2.8rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#0C0C0C]">
          View Your Project Ticket.
        </h1>
        <p className="mt-3 max-w-xl text-[0.98rem] font-medium leading-relaxed text-[#5B5B55]">
          Enter the ticket number you received after submitting your project
          enquiry to open your project workspace and chat directly with our
          team.
        </p>

        <div className="mt-8 rounded-[24px] border border-[#CFCAB9] bg-[#E6E2D7] p-6">
          <TicketLookupBox />
        </div>
      </div>
    </div>
  );
}
