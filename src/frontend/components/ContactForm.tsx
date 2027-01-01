"use client";

import React, { useState } from "react";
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
    serviceInterestedIn: serviceOptions[0].name,
    projectDescription: "",
    website: "", // honeypot
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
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
        setMessage(
          data.error || "Unable to submit enquiry. Please check your inputs."
        );
        return;
      }
      setStatus("success");
      setMessage(
        "Thank you! Your enquiry has been received by Gentrix Global Technologies."
      );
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
          onChange={(e) =>
            setForm({ ...form, serviceInterestedIn: e.target.value })
          }
          className={fieldClass}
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
            <option value="Other / Custom Requirement">
              Other / Custom Requirement
            </option>
          </optgroup>
        </select>
      </div>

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
        <p
          role="status"
          className={`sm:col-span-2 text-center text-[0.9rem] font-medium ${
            status === "success"
              ? isCream
                ? "text-emerald-800"
                : "text-[#C8F03C]"
              : "text-rose-500"
          }`}
        >
          {message}
        </p>
      )}
    </form>
  );
}
