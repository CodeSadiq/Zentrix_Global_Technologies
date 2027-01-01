"use client";

import React, { useCallback, useEffect, useState } from "react";
import { RefreshCw, Send } from "lucide-react";
import { TicketMessage } from "@/types";

interface TicketChatClientProps {
  ticketNumber: string;
  clientName: string;
  initialMessages: TicketMessage[];
}

export function TicketChatClient({
  ticketNumber,
  clientName,
  initialMessages,
}: TicketChatClientProps) {
  const [messages, setMessages] = useState<TicketMessage[]>(initialMessages);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchLatest = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await fetch(`/api/tickets/${encodeURIComponent(ticketNumber)}`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.ticket?.messages)) {
          setMessages(data.ticket.messages);
        }
      }
    } finally {
      setRefreshing(false);
    }
  }, [ticketNumber]);

  useEffect(() => {
    const timer = setInterval(fetchLatest, 8000);
    return () => clearInterval(timer);
  }, [fetchLatest]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    setSending(true);
    setError("");
    try {
      const res = await fetch(`/api/tickets/${encodeURIComponent(ticketNumber)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: trimmed, senderName: clientName }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to send message.");
        return;
      }
      if (Array.isArray(data.messages)) {
        setMessages(data.messages);
      }
      setText("");
    } catch {
      setError("Network error while sending message.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="rounded-[28px] border border-[#CFCAB9] bg-[#E6E2D7] p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-[#CFCAB9] pb-4">
        <div>
          <h2 className="font-display text-[1.15rem] font-bold text-[#0C0C0C]">
            Project Chat &amp; Requirements
          </h2>
          <p className="text-[0.82rem] text-[#5B5B55]">
            Share updates, links, or additional requirements directly with our
            team.
          </p>
        </div>
        <button
          type="button"
          onClick={fetchLatest}
          disabled={refreshing}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#CFCAB9] bg-[#F2EFE6] px-3 py-1.5 text-[0.78rem] font-semibold text-[#0C0C0C] hover:border-[#0C0C0C]"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
      </div>

      <div className="mt-4 max-h-[420px] space-y-3 overflow-y-auto pr-1">
        {messages.length === 0 ? (
          <p className="py-8 text-center text-[0.9rem] text-[#5B5B55]">
            No messages yet. Start the conversation below.
          </p>
        ) : (
          messages.map((msg) => {
            const isAdmin = msg.sender === "admin";
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  isAdmin ? "items-start" : "items-end"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-[0.92rem] leading-relaxed ${
                    isAdmin
                      ? "border border-[#CFCAB9] bg-[#F2EFE6] text-[#0C0C0C]"
                      : "bg-[#0C0C0C] text-white"
                  }`}
                >
                  <div
                    className={`mb-1 text-[0.72rem] font-bold uppercase tracking-[0.08em] ${
                      isAdmin ? "text-[#5B5B55]" : "text-[#C8F03C]"
                    }`}
                  >
                    {isAdmin ? "Gentrix Team" : msg.senderName}
                  </div>
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
                <span
                  suppressHydrationWarning
                  className="mt-1 px-1 text-[0.7rem] text-[#5B5B55]"
                >
                  {new Date(msg.createdAt).toLocaleString()}
                </span>
              </div>
            );
          })
        )}
      </div>

      <form onSubmit={handleSend} className="mt-5 border-t border-[#CFCAB9] pt-4">
        <textarea
          rows={3}
          required
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a message or share additional project requirements..."
          className="w-full rounded-2xl border border-[#CFCAB9] bg-[#F2EFE6] px-4 py-3 text-[0.92rem] text-[#0C0C0C] placeholder:text-[#5B5B55]/70 outline-none focus:border-[#0C0C0C]"
        />
        {error && <p className="mt-2 text-[0.84rem] text-rose-600">{error}</p>}
        <div className="mt-3 flex justify-end">
          <button
            type="submit"
            disabled={sending}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0C0C0C] px-5 py-2.5 text-[0.86rem] font-semibold text-[#C8F03C] transition-colors hover:bg-[#1E1E1E] disabled:opacity-60"
          >
            <Send className="h-3.5 w-3.5" />
            <span>{sending ? "Sending..." : "Send Message"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
