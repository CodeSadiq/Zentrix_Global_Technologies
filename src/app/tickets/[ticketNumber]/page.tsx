import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getEnquiryByTicketNumber } from "@/backend/services/store";
import { TicketChatClient } from "@/frontend/components/TicketChatClient";
import { TicketLookupBox } from "@/frontend/components/TicketLookupBox";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ ticketNumber: string }>;
}): Promise<Metadata> {
  const { ticketNumber } = await params;
  return {
    title: `Ticket ${ticketNumber.toUpperCase()}`,
  };
}

export default async function TicketDetailPage({
  params,
}: {
  params: Promise<{ ticketNumber: string }>;
}) {
  const { ticketNumber } = await params;
  const decoded = decodeURIComponent(ticketNumber);
  const ticket = await getEnquiryByTicketNumber(decoded);

  if (!ticket) {
    return (
      <div className="mx-auto w-full max-w-[900px] px-4 py-10 sm:px-6 lg:py-16">
        <div className="rounded-[36px] bg-[#F2EFE6] px-6 py-10 text-[#0C0C0C] sm:px-10 lg:px-14 lg:py-14">
          <Link
            href="/#contact"
            className="group inline-flex items-center gap-1.5 text-[0.88rem] font-semibold text-[#5B5B55] transition-colors hover:text-[#0C0C0C]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-x-1" />
            <span>Back to Contact</span>
          </Link>

          <h1 className="mt-5 font-display text-[1.9rem] font-bold text-[#0C0C0C]">
            Ticket Not Found
          </h1>
          <p className="mt-2 text-[0.95rem] text-[#5B5B55]">
            We could not find a project ticket matching{" "}
            <strong>{decoded.toUpperCase()}</strong>. Please check your ticket
            number and try again.
          </p>

          <div className="mt-6 rounded-[24px] border border-[#CFCAB9] bg-[#E6E2D7] p-6">
            <TicketLookupBox />
          </div>
        </div>
      </div>
    );
  }

  const displayTicketNumber = ticket.ticketNumber || ticket.id;

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-8 sm:px-6 lg:py-12">
      <div className="rounded-[36px] bg-[#F2EFE6] px-6 py-10 text-[#0C0C0C] sm:px-10 lg:px-14 lg:py-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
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
              {displayTicketNumber}
            </span>
          </div>

          <span className="rounded-full border border-[#CFCAB9] bg-[#E6E2D7] px-3.5 py-1 text-[0.78rem] font-bold uppercase tracking-[0.08em] text-[#0C0C0C]">
            Status: {ticket.status}
          </span>
        </div>

        <h1 className="mt-5 font-display text-[clamp(1.8rem,3.6vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#0C0C0C]">
          {ticket.serviceInterestedIn}
        </h1>
        <p
          suppressHydrationWarning
          className="mt-2 text-[0.95rem] font-medium text-[#5B5B55]"
        >
          Submitted by <strong className="text-[#0C0C0C]">{ticket.fullName}</strong>
          {ticket.companyName ? ` (${ticket.companyName})` : ""} ·{" "}
          {new Date(ticket.createdAt).toLocaleDateString()}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[0.95fr_1.35fr]">
          <div className="rounded-[28px] border border-[#CFCAB9] bg-[#E6E2D7] p-6 self-start">
            <h2 className="font-display text-[1.1rem] font-bold text-[#0C0C0C]">
              Initial Project Brief
            </h2>
            <p className="mt-3 whitespace-pre-wrap text-[0.94rem] leading-relaxed text-[#3F3F3A]">
              {ticket.projectDescription}
            </p>
            <div className="mt-6 space-y-1.5 border-t border-[#CFCAB9] pt-4 text-[0.82rem] text-[#5B5B55]">
              <div>
                Ticket ID:{" "}
                <strong className="text-[#0C0C0C]">{displayTicketNumber}</strong>
              </div>
              {ticket.email && (
                <div>
                  Email: <strong className="text-[#0C0C0C]">{ticket.email}</strong>
                </div>
              )}
            </div>
          </div>

          <TicketChatClient
            ticketNumber={displayTicketNumber}
            clientName={ticket.fullName}
            initialMessages={ticket.messages ?? []}
          />
        </div>
      </div>
    </div>
  );
}
