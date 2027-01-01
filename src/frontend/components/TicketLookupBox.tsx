"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Ticket } from "lucide-react";

export function TicketLookupBox({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [ticketInput, setTicketInput] = useState("");

  const handleOpen = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = ticketInput.trim().toUpperCase();
    if (!cleaned) {
      router.push("/tickets");
      return;
    }
    router.push(`/tickets/${encodeURIComponent(cleaned)}`);
  };

  if (compact) {
    return (
      <form
        onSubmit={handleOpen}
        className="flex w-full items-center gap-2 rounded-2xl border border-[#CFCAB9] bg-[#E6E2D7] p-2 sm:w-auto"
      >
        <div className="flex shrink-0 items-center gap-1.5 pl-1.5 text-[0.74rem] font-bold uppercase tracking-[0.06em] text-[#5B5B55] sm:pl-2 sm:text-[0.76rem]">
          <Ticket className="h-3.5 w-3.5 text-[#0C0C0C]" />
          <span className="hidden xs:inline sm:inline">View Ticket</span>
        </div>
        <input
          type="text"
          value={ticketInput}
          onChange={(e) => setTicketInput(e.target.value)}
          placeholder="GTX-000000"
          aria-label="Ticket number"
          className="min-w-0 flex-1 rounded-xl border border-[#CFCAB9] bg-[#F2EFE6] px-3 py-1.5 text-[0.82rem] font-semibold uppercase text-[#0C0C0C] placeholder:text-[#5B5B55]/60 outline-none focus:border-[#0C0C0C] sm:w-32 sm:flex-none"
        />
        <button
          type="submit"
          className="group inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-[#0C0C0C] px-3.5 py-1.5 text-[0.8rem] font-semibold text-white transition-colors hover:bg-[#1E1E1E]"
        >
          <span>Open</span>
          <span className="inline-block text-[#C8F03C] transition-transform duration-200 group-hover:-rotate-45">
            →
          </span>
        </button>
      </form>
    );
  }

  return (
    <form
      onSubmit={handleOpen}
      className="flex flex-col gap-3 sm:flex-row sm:items-center"
    >
      <input
        type="text"
        required
        value={ticketInput}
        onChange={(e) => setTicketInput(e.target.value)}
        placeholder="Enter your Ticket Number (e.g. GTX-123456)"
        className="w-full rounded-2xl border border-[#CFCAB9] bg-[#F2EFE6] px-4 py-3 text-[0.95rem] font-semibold uppercase text-[#0C0C0C] placeholder:normal-case placeholder:font-normal placeholder:text-[#5B5B55]/70 outline-none focus:border-[#0C0C0C]"
      />
      <button
        type="submit"
        className="group inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0C0C0C] px-6 py-3 text-[0.9rem] font-semibold text-white transition-colors hover:bg-[#1E1E1E]"
      >
        <span>View Ticket</span>
        <span className="inline-block text-[#C8F03C] transition-transform duration-200 group-hover:-rotate-45">
          →
        </span>
      </button>
    </form>
  );
}
