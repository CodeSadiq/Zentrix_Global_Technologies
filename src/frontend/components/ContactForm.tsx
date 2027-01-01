"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SERVICES } from "@/frontend/data";
import { ServiceItem } from "@/types";

export function ContactForm({
  services = SERVICES,
  variant = "dark",
}: {
  services?: ServiceItem[];
  variant?: "cream" | "dark";
}) {
  const serviceOptions = services.length > 0 ? services : SERVICES;
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    companyName: "",
    serviceInterestedIn:
      serviceOptions[0]?.subServices?.[0]
        ? `${serviceOptions[0].name} — ${serviceOptions[0].subServices[0]}`
        : serviceOptions[0]?.name ?? "Software Development",
    projectDescription: "",
    website: "", // honeypot
  });
  const [customService, setCustomService] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");
  const [createdTicket, setCreatedTicket] = useState<{
    ticketNumber: string;
    emailSent: boolean;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");
    setCreatedTicket(null);

    const resolvedService =
      form.serviceInterestedIn === "Other"
        ? customService.trim()
        : form.serviceInterestedIn;

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          serviceInterestedIn: resolvedService,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(
          data.error || "Unable to submit enquiry. Please check your inputs."
        );
        return;
      }
      setStatus("success");
      setMessage(
        "Thank you! Your project enquiry has been received."
      );
      if (data.ticketNumber) {
        setCreatedTicket({
          ticketNumber: String(data.ticketNumber),
          emailSent: Boolean(data.emailSent),
        });
      }
      setForm({
        fullName: "",
        email: "",
        phone: "",
        companyName: "",
        serviceInterestedIn:
          serviceOptions[0]?.subServices?.[0]
            ? `${serviceOptions[0].name} — ${serviceOptions[0].subServices[0]}`
            : serviceOptions[0]?.name ?? "Software Development",
        projectDescription: "",
        website: "",
      });
      setCustomService("");
    } catch {
      setStatus("error");
      setMessage(
        "Network error while submitting your enquiry. Please try again."
      );
    }
  };

  const isCream = variant === "cream";
  const labelClass = isCream
    ? "mb-1.5 block text-[0.8rem] font-bold text-[#0C0C0C]"
    : "mb-1.5 block text-[0.8rem] font-bold text-white";
  const fieldClass = isCream
    ? "w-full rounded-[16px] border border-[#CFCAB9] bg-white px-4 py-3.5 text-[1rem] text-[#0C0C0C] outline-none focus:outline-2 focus:outline-[#0C0C0C]"
    : "w-full rounded-[16px] border border-[#2B2B2B] bg-[#161616] px-4 py-3.5 text-[1rem] text-white outline-none focus:border-[#C8F03C]";

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-9 grid grid-cols-1 gap-3.5 text-left sm:grid-cols-2"
    >
      {/* Honeypot */}
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={(e) => setForm({ ...form, website: e.target.value })}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div>
        <label className={labelClass}>Full name *</label>
        <input
          type="text"
          required
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          placeholder="Your full name"
          className={fieldClass}
        />
      </div>

      <div>
        <label className={labelClass}>Email address *</label>
        <input
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="you@company.com"
          className={fieldClass}
        />
      </div>

      <div>
        <label className={labelClass}>Phone number *</label>
        <input
          type="tel"
          required
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder="+91 98765 43210"
          className={fieldClass}
        />
      </div>

      <div>
        <label className={labelClass}>Company (optional)</label>
        <input
          type="text"
          value={form.companyName}
          onChange={(e) => setForm({ ...form, companyName: e.target.value })}
          placeholder="Your organization"
          className={fieldClass}
        />
      </div>

      <div className="sm:col-span-2">
        <label className={labelClass}>Service interested in *</label>
        <select
          value={form.serviceInterestedIn}
          onChange={(e) => {
            const val = e.target.value;
            setForm({ ...form, serviceInterestedIn: val });
            if (val !== "Other") {
              setCustomService("");
            }
          }}
          className={fieldClass}
        >
          {serviceOptions.map((s) => (
            <optgroup key={s.slug} label={s.name}>
              {s.subServices.length > 0 ? (
                s.subServices.map((sub) => (
                  <option key={`${s.slug}-${sub}`} value={`${s.name} — ${sub}`}>
                    {sub}
                  </option>
                ))
              ) : (
                <option value={s.name}>{s.name}</option>
              )}
            </optgroup>
          ))}
          <option value="Other">Other (Write your own)</option>
        </select>
      </div>

      {form.serviceInterestedIn === "Other" && (
        <div className="sm:col-span-2">
          <label className={labelClass}>What do you need? *</label>
          <input
            type="text"
            required
            value={customService}
            onChange={(e) => setCustomService(e.target.value)}
            placeholder="Write the service or solution you are looking for..."
            className={fieldClass}
          />
        </div>
      )}

      <div className="sm:col-span-2">
        <label className={labelClass}>Project description *</label>
        <textarea
          required
          rows={4}
          value={form.projectDescription}
          onChange={(e) =>
            setForm({ ...form, projectDescription: e.target.value })
          }
          placeholder="Tell us about your goals, timeline, and requirements..."
          className={fieldClass}
        />
      </div>

      <div className="sm:col-span-2 pt-2 text-center">
        <button
          type="submit"
          disabled={status === "submitting"}
          className={`btn ${isCream ? "k" : ""} disabled:opacity-60`}
        >
          <span>{status === "submitting" ? "Sending..." : "Start a Project"}</span>
          <i>→</i>
        </button>
      </div>

      {message && (
        <div
          role="status"
          className={`sm:col-span-2 rounded-2xl border p-4 text-center ${
            status === "success"
              ? isCream
                ? "border-[#CFCAB9] bg-[#E6E2D7] text-[#0C0C0C]"
                : "border-[#2B2B2B] bg-[#161616] text-white"
              : "border-rose-500/40 bg-rose-500/10 text-rose-500"
          }`}
        >
          <p className="text-[0.92rem] font-semibold">{message}</p>
          {status === "success" && createdTicket && (
            <div className="mt-3 flex flex-col items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0C0C0C] px-4 py-1.5 text-[0.86rem] font-bold text-[#C8F03C]">
                <span>Ticket Number:</span>
                <span>{createdTicket.ticketNumber}</span>
              </div>
              <p className="text-[0.8rem] text-[#5B5B55]">
                {createdTicket.emailSent
                  ? "A copy of this ticket number has been sent to your email."
                  : "Save this ticket number to view updates and chat with our team."}
              </p>
              <Link
                href={`/tickets/${encodeURIComponent(createdTicket.ticketNumber)}`}
                className="group mt-1 inline-flex items-center gap-1.5 text-[0.86rem] font-bold underline"
              >
                <span>Open Project Ticket &amp; Chat</span>
                <span className="inline-block transition-transform duration-200 group-hover:-rotate-45">
                  →
                </span>
              </Link>
            </div>
          )}
        </div>
      )}
    </form>
  );
}
