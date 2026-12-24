"use client";

import React, { useState } from "react";
import { SERVICES } from "@/frontend/data";
import { ServiceItem } from "@/types";
import { HoverArrow } from "./HoverArrow";

export function ContactForm({ services = SERVICES }: { services?: ServiceItem[] }) {
  const serviceOptions = services.length > 0 ? services : SERVICES;
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    companyName: "",
    serviceInterestedIn: serviceOptions[0].name,
    projectDescription: "",
    website: "", // honeypot
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Unable to submit enquiry. Please check your inputs.");
        return;
      }
      setStatus("success");
      setMessage("Thank you! Your enquiry has been received by Zentrix Global Technologies.");
      setForm({
        fullName: "",
        email: "",
        phone: "",
        companyName: "",
        serviceInterestedIn: serviceOptions[0].name,
        projectDescription: "",
        website: "",
      });
    } catch {
      setStatus("error");
      setMessage("Network error while submitting your enquiry. Please try again.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-surface space-y-4 rounded-[20px] border p-6 sm:p-8"
    >
      {/* Honeypot for spam protection */}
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[0.85rem] font-semibold text-[var(--text)]">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
            className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-3 text-[0.92rem] text-[var(--text)] outline-none focus:border-[var(--cyan)]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[0.85rem] font-semibold text-[var(--text)]">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-3 text-[0.92rem] text-[var(--text)] outline-none focus:border-[var(--cyan)]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[0.85rem] font-semibold text-[var(--text)]">
            Phone Number *
          </label>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98765 43210"
            className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-3 text-[0.92rem] text-[var(--text)] outline-none focus:border-[var(--cyan)]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[0.85rem] font-semibold text-[var(--text)]">
            Company Name (optional)
          </label>
          <input
            type="text"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            placeholder="Your organization"
            className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-3 text-[0.92rem] text-[var(--text)] outline-none focus:border-[var(--cyan)]"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-[0.85rem] font-semibold text-[var(--text)]">
          Service Interested In *
        </label>
        <select
          value={form.serviceInterestedIn}
          onChange={(e) =>
            setForm({ ...form, serviceInterestedIn: e.target.value })
          }
          className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-3 text-[0.92rem] text-[var(--text)] outline-none focus:border-[var(--cyan)]"
        >
          {serviceOptions.map((s) => (
            <optgroup key={s.slug} label={s.name}>
              <option value={s.name}>{s.name} (Full Suite)</option>
              {s.subServices.map((sub) => (
                <option key={`${s.slug}-${sub}`} value={`${s.name} — ${sub}`}>
                  {sub}
                </option>
              ))}
            </optgroup>
          ))}
          <optgroup label="General & Custom">
            <option value="General Consultation">General Consultation</option>
            <option value="Multiple Services">Multiple Services</option>
            <option value="Other / Custom Requirement">Other / Custom Requirement</option>
          </optgroup>
        </select>
      </div>

      <div>
        <label className="mb-1.5 block text-[0.85rem] font-semibold text-[var(--text)]">
          Project Description *
        </label>
        <textarea
          required
          rows={4}
          value={form.projectDescription}
          onChange={(e) =>
            setForm({ ...form, projectDescription: e.target.value })
          }
          placeholder="Tell us about your goals, timeline, and requirements..."
          className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-3 text-[0.92rem] text-[var(--text)] outline-none focus:border-[var(--cyan)]"
        />
      </div>

      {status === "success" && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-[0.9rem] text-emerald-400">
          {message}
        </div>
      )}

      {status === "error" && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-[0.9rem] text-rose-400">
          {message}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-primary group inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl py-3.5 text-[0.95rem] font-semibold disabled:opacity-60"
      >
        {status === "submitting" ? (
          "Submitting..."
        ) : (
          <>
            Send Enquiry <HoverArrow />
          </>
        )}
      </button>
    </form>
  );
}
