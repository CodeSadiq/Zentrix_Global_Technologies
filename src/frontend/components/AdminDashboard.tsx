"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, AlertCircle, X } from "lucide-react";
import {
  EnquiryItem,
  ProjectItem,
  ProjectStatus,
  ReviewItem,
  ServiceItem,
  SiteSettings,
} from "@/types";

const SERVICE_ICON_OPTIONS: { value: ServiceItem["iconName"]; label: string }[] = [
  { value: "MonitorCode", label: "Software / Code" },
  { value: "Cpu", label: "AI / Automation" },
  { value: "Home", label: "Smart Home / IoT" },
  { value: "Cloud", label: "Cloud Solutions" },
  { value: "BarChart3", label: "Digital Marketing" },
  { value: "ShieldCheck", label: "IT & Cybersecurity" },
];

const STATUS_OPTIONS: ProjectStatus[] = [
  "Upcoming",
  "In Progress",
  "Completed",
  "On Hold",
  "Delayed",
];

function getDefaultDueDate(): string {
  return new Date(Date.now() + 10 * 86_400_000).toISOString().slice(0, 16);
}

export function AdminDashboard({
  initialAuthenticated,
}: {
  initialAuthenticated: boolean;
}) {
  const [authed, setAuthed] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [tab, setTab] = useState<
    "projects" | "services" | "reviews" | "enquiries" | "settings"
  >("projects");

  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [notice, setNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [uploadingThumb, setUploadingThumb] = useState(false);

  const showSuccess = (text: string) => setNotice({ type: "success", text });
  const showError = (text: string) => setNotice({ type: "error", text });

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  // New project form
  const [newProj, setNewProj] = useState(() => ({
    title: "",
    shortDescription: "",
    thumbnailUrl: "",
    status: "In Progress" as ProjectStatus,
    expectedCompletionDate: getDefaultDueDate(),
    published: true,
  }));

  // New service form
  const [newService, setNewService] = useState({
    name: "",
    shortDesc: "",
    fullDesc: "",
    iconName: "MonitorCode" as ServiceItem["iconName"],
    subServicesText: "",
    deliverablesText: "",
  });

  const loadAll = async () => {
    const [pRes, svRes, rRes, eRes, sRes] = await Promise.all([
      fetch("/api/projects"),
      fetch("/api/services"),
      fetch("/api/reviews"),
      fetch("/api/enquiries"),
      fetch("/api/settings"),
    ]);
    if (pRes.ok) setProjects((await pRes.json()).projects || []);
    if (svRes.ok) setServices((await svRes.json()).services || []);
    if (rRes.ok) setReviews((await rRes.json()).reviews || []);
    if (eRes.ok) setEnquiries((await eRes.json()).enquiries || []);
    if (sRes.ok) setSettings((await sRes.json()).settings || null);
  };

  useEffect(() => {
    if (!authed) return;
    let active = true;
    (async () => {
      const [pRes, svRes, rRes, eRes, sRes] = await Promise.all([
        fetch("/api/projects"),
        fetch("/api/services"),
        fetch("/api/reviews"),
        fetch("/api/enquiries"),
        fetch("/api/settings"),
      ]);
      if (!active) return;
      if (pRes.ok) setProjects((await pRes.json()).projects || []);
      if (svRes.ok) setServices((await svRes.json()).services || []);
      if (rRes.ok) setReviews((await rRes.json()).reviews || []);
      if (eRes.ok) setEnquiries((await eRes.json()).enquiries || []);
      if (sRes.ok) setSettings((await sRes.json()).settings || null);
    })();
    return () => {
      active = false;
    };
  }, [authed]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      setAuthError("Invalid password.");
      return;
    }
    setAuthed(true);
  };

  const handleLogout = async () => {
    await fetch("/api/auth", { method: "DELETE" });
    setAuthed(false);
  };

  const createService = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newService.name,
        shortDesc: newService.shortDesc,
        fullDesc: newService.fullDesc || newService.shortDesc,
        iconName: newService.iconName,
        subServices: newService.subServicesText,
        deliverables: newService.deliverablesText,
      }),
    });
    if (res.ok) {
      setNewService({
        name: "",
        shortDesc: "",
        fullDesc: "",
        iconName: "MonitorCode",
        subServicesText: "",
        deliverablesText: "",
      });
      showSuccess("Service saved to database.");
      loadAll();
    } else {
      showError("Failed to save service.");
    }
  };

  const removeService = async (slug: string) => {
    const res = await fetch(`/api/services?slug=${encodeURIComponent(slug)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      showSuccess("Service deleted from database.");
      loadAll();
    } else {
      showError("Failed to delete service.");
    }
  };

  const createProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...newProj,
        expectedCompletionDate: new Date(
          newProj.expectedCompletionDate
        ).toISOString(),
      }),
    });
    if (res.ok) {
      setNewProj({
        title: "",
        shortDescription: "",
        thumbnailUrl: "",
        status: "In Progress",
        expectedCompletionDate: new Date(Date.now() + 10 * 86_400_000)
          .toISOString()
          .slice(0, 16),
        published: true,
      });
      showSuccess("Project saved to database.");
      loadAll();
    } else {
      showError("Failed to save project.");
    }
  };

  const handleThumbnailUpload = async (
    file: File | undefined,
    onUploaded: (url: string) => void
  ) => {
    if (!file) return;
    setUploadingThumb(true);
    setNotice(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        showError(data.error || "Failed to upload thumbnail.");
        return;
      }
      onUploaded(data.url);
      showSuccess("Thumbnail uploaded successfully.");
    } finally {
      setUploadingThumb(false);
    }
  };

  const updateProject = async (project: ProjectItem) => {
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(project),
    });
    if (res.ok) {
      showSuccess(`Updated "${project.title}" in database.`);
      loadAll();
    } else {
      showError(`Failed to update "${project.title}".`);
    }
  };

  const removeProject = async (id: string) => {
    const res = await fetch(`/api/projects?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      showSuccess("Project deleted from database.");
      loadAll();
    } else {
      showError("Failed to delete project.");
    }
  };

  const updateReviewStatus = async (
    review: ReviewItem,
    status: ReviewItem["status"]
  ) => {
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...review, status }),
    });
    if (res.ok) {
      showSuccess(`Review marked as ${status}.`);
      loadAll();
    } else {
      showError("Failed to update review status.");
    }
  };

  const removeReview = async (id: string) => {
    const res = await fetch(`/api/reviews?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      showSuccess("Review deleted from database.");
      loadAll();
    } else {
      showError("Failed to delete review.");
    }
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    if (res.ok) {
      showSuccess("Site settings saved to database.");
    } else {
      showError("Failed to save site settings.");
    }
  };

  if (!authed) {
    return (
      <div className="mx-auto max-w-md rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-8">
        <h1 className="text-[1.6rem] font-bold text-[var(--text)]">
          Admin Sign In
        </h1>
        <p className="mt-1.5 text-[0.9rem] text-[var(--mute)]">
          Manage projects, live countdowns, customer reviews, enquiries, and
          company settings.
        </p>
        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-[0.85rem] font-semibold text-[var(--text)]">
              Administrator Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Default local: gentrix-admin-2026"
              className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-3 text-[0.92rem] text-[var(--text)] outline-none focus:border-[var(--cyan)]"
            />
          </div>
          {authError && (
            <div className="text-[0.86rem] text-rose-400">{authError}</div>
          )}
          <button
            type="submit"
            className="btn-primary w-full cursor-pointer rounded-xl py-3 font-semibold"
          >
            Sign In
          </button>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[2rem] font-extrabold text-[var(--text)]">
            Zentrix Admin Dashboard
          </h1>
          <p className="text-[0.92rem] text-[var(--mute)]">
            Changes sync immediately to the public website and live countdowns.
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="btn-outline cursor-pointer rounded-xl px-4 py-2 text-[0.88rem] font-semibold"
        >
          Sign Out
        </button>
      </div>

      {notice && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl border px-4 py-3 text-[0.9rem] font-semibold shadow-lg transition-all ${
            notice.type === "success"
              ? "border-emerald-600/40 bg-emerald-950/95 text-emerald-100"
              : "border-rose-500/40 bg-rose-950/95 text-rose-100"
          }`}
        >
          {notice.type === "success" ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
          ) : (
            <AlertCircle className="h-5 w-5 shrink-0 text-rose-400" />
          )}
          <span>{notice.text}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss notification"
            className="ml-1 cursor-pointer rounded-md p-0.5 opacity-75 hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className="mt-7 flex flex-wrap gap-2 border-b border-[var(--line)] pb-3">
        {(
          ["projects", "services", "reviews", "enquiries", "settings"] as const
        ).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`cursor-pointer rounded-xl px-4 py-2 text-[0.88rem] font-semibold capitalize transition-colors ${
                tab === t
                  ? "btn-primary"
                  : "border border-[var(--line)] bg-[var(--card)] text-[var(--mute)] hover:text-[var(--text)]"
              }`}
            >
              {t}
            </button>
          )
        )}
      </div>

      {/* SERVICES TAB */}
      {tab === "services" && (
        <div className="mt-8 space-y-8">
          <form
            onSubmit={createService}
            className="grid grid-cols-1 gap-4 rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-6 md:grid-cols-2"
          >
            <h2 className="text-[1.15rem] font-bold text-[var(--text)] md:col-span-2">
              Add New Service
            </h2>
            <input
              type="text"
              required
              placeholder="Service name (e.g. Cybersecurity)"
              value={newService.name}
              onChange={(e) =>
                setNewService({ ...newService, name: e.target.value })
              }
              className="rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-2.5 text-[0.9rem] text-[var(--text)]"
            />
            <select
              value={newService.iconName}
              onChange={(e) =>
                setNewService({
                  ...newService,
                  iconName: e.target.value as ServiceItem["iconName"],
                })
              }
              className="rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-2.5 text-[0.9rem] text-[var(--text)]"
            >
              {SERVICE_ICON_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <input
              type="text"
              required
              placeholder="Short description"
              value={newService.shortDesc}
              onChange={(e) =>
                setNewService({ ...newService, shortDesc: e.target.value })
              }
              className="rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-2.5 text-[0.9rem] text-[var(--text)] md:col-span-2"
            />
            <textarea
              rows={2}
              placeholder="Full description (optional)"
              value={newService.fullDesc}
              onChange={(e) =>
                setNewService({ ...newService, fullDesc: e.target.value })
              }
              className="rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-2.5 text-[0.9rem] text-[var(--text)] md:col-span-2"
            />
            <input
              type="text"
              placeholder="Sub-services (comma-separated)"
              value={newService.subServicesText}
              onChange={(e) =>
                setNewService({ ...newService, subServicesText: e.target.value })
              }
              className="rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-2.5 text-[0.9rem] text-[var(--text)]"
            />
            <input
              type="text"
              placeholder="Key deliverables (comma-separated)"
              value={newService.deliverablesText}
              onChange={(e) =>
                setNewService({
                  ...newService,
                  deliverablesText: e.target.value,
                })
              }
              className="rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-2.5 text-[0.9rem] text-[var(--text)]"
            />
            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                className="btn-primary cursor-pointer rounded-xl px-5 py-2.5 text-[0.9rem] font-semibold"
              >
                + Add Service
              </button>
            </div>
          </form>

          <div className="space-y-4">
            {services.length === 0 ? (
              <p className="text-[var(--mute)]">No services configured yet.</p>
            ) : (
              services.map((svc) => (
                <div
                  key={svc.slug}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5"
                >
                  <div className="min-w-[240px] flex-1">
                    <div className="font-bold text-[var(--text)]">
                      {svc.name}
                    </div>
                    <div className="text-[0.84rem] text-[var(--mute)]">
                      {svc.shortDesc}
                    </div>
                    {svc.subServices.length > 0 && (
                      <div className="mt-1.5 text-[0.78rem] text-[var(--cyan)]">
                        {svc.subServices.join(" · ")}
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeService(svc.slug)}
                    className="cursor-pointer rounded-lg border border-rose-500/40 px-3 py-1.5 text-[0.82rem] font-semibold text-rose-400"
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* PROJECTS TAB */}
      {tab === "projects" && (
        <div className="mt-8 space-y-8">
          <form
            onSubmit={createProject}
            className="grid grid-cols-1 gap-4 rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-6 md:grid-cols-2"
          >
            <h2 className="text-[1.15rem] font-bold text-[var(--text)] md:col-span-2">
              Add New Project
            </h2>
            <input
              type="text"
              required
              placeholder="Project title"
              value={newProj.title}
              onChange={(e) =>
                setNewProj({ ...newProj, title: e.target.value })
              }
              className="rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-2.5 text-[0.9rem] text-[var(--text)]"
            />
            <input
              type="datetime-local"
              required
              value={newProj.expectedCompletionDate}
              onChange={(e) =>
                setNewProj({
                  ...newProj,
                  expectedCompletionDate: e.target.value,
                })
              }
              className="rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-2.5 text-[0.9rem] text-[var(--text)]"
            />
            <input
              type="text"
              required
              placeholder="Short description"
              value={newProj.shortDescription}
              onChange={(e) =>
                setNewProj({ ...newProj, shortDescription: e.target.value })
              }
              className="rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-2.5 text-[0.9rem] text-[var(--text)] md:col-span-2"
            />
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center md:col-span-2">
              <input
                type="text"
                placeholder="Thumbnail URL (e.g. /images/project.jpg or upload)"
                value={newProj.thumbnailUrl}
                onChange={(e) =>
                  setNewProj({ ...newProj, thumbnailUrl: e.target.value })
                }
                className="flex-1 rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-2.5 text-[0.9rem] text-[var(--text)]"
              />
              <label className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-2.5 text-[0.86rem] font-semibold text-[var(--text)] hover:border-[var(--cyan)]">
                {uploadingThumb ? "Uploading..." : "Upload Image"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  disabled={uploadingThumb}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    e.target.value = "";
                    handleThumbnailUpload(file, (url) =>
                      setNewProj((prev) => ({ ...prev, thumbnailUrl: url }))
                    );
                  }}
                />
              </label>
              {newProj.thumbnailUrl && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={newProj.thumbnailUrl}
                  alt="Thumbnail preview"
                  className="h-11 w-16 rounded-lg border border-[var(--line)] object-cover"
                />
              )}
            </div>
            <div className="flex items-center gap-4">
              <select
                value={newProj.status}
                onChange={(e) =>
                  setNewProj({
                    ...newProj,
                    status: e.target.value as ProjectStatus,
                  })
                }
                className="rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-2.5 text-[0.9rem] text-[var(--text)]"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <label className="flex items-center gap-2 text-[0.88rem] text-[var(--text)]">
                <input
                  type="checkbox"
                  checked={newProj.published}
                  onChange={(e) =>
                    setNewProj({ ...newProj, published: e.target.checked })
                  }
                />
                Published
              </label>
            </div>
            <button
              type="submit"
              className="btn-primary cursor-pointer rounded-xl px-5 py-2.5 text-[0.9rem] font-semibold md:justify-self-end"
            >
              + Add Project
            </button>
          </form>

          <div className="space-y-4">
            {projects.map((p) => (
              <div
                key={p.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5"
              >
                <div className="flex min-w-[240px] flex-1 items-center gap-3.5">
                  {p.thumbnailUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={p.thumbnailUrl}
                      alt={p.title}
                      className="h-12 w-16 shrink-0 rounded-lg border border-[var(--line)] object-cover"
                    />
                  ) : (
                    <div className="grid h-12 w-16 shrink-0 place-items-center rounded-lg border border-dashed border-[var(--line)] text-[0.65rem] text-[var(--mute)]">
                      No img
                    </div>
                  )}
                  <div>
                    <div className="font-bold text-[var(--text)]">{p.title}</div>
                    <div className="text-[0.84rem] text-[var(--mute)]">
                      Due:{" "}
                      {new Date(p.expectedCompletionDate).toLocaleString()}
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <label className="cursor-pointer rounded-lg border border-[var(--line)] px-3 py-1.5 text-[0.82rem] font-semibold text-[var(--text)] hover:border-[var(--cyan)]">
                    {p.thumbnailUrl ? "Change Image" : "Add Thumbnail"}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={uploadingThumb}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        e.target.value = "";
                        handleThumbnailUpload(file, (url) =>
                          updateProject({ ...p, thumbnailUrl: url })
                        );
                      }}
                    />
                  </label>
                  <select
                    value={p.status}
                    onChange={(e) =>
                      updateProject({
                        ...p,
                        status: e.target.value as ProjectStatus,
                      })
                    }
                    className="rounded-lg border border-[var(--line)] bg-[var(--bg2)] px-3 py-1.5 text-[0.85rem] text-[var(--text)]"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      updateProject({ ...p, published: !p.published })
                    }
                    className="cursor-pointer rounded-lg border border-[var(--line)] px-3 py-1.5 text-[0.82rem] font-semibold text-[var(--text)]"
                  >
                    {p.published ? "Published" : "Draft"}
                  </button>
                  <button
                    type="button"
                    onClick={() => removeProject(p.id)}
                    className="cursor-pointer rounded-lg border border-rose-500/40 px-3 py-1.5 text-[0.82rem] font-semibold text-rose-400"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* REVIEWS TAB */}
      {tab === "reviews" && (
        <div className="mt-8 space-y-6">
          {reviews.length === 0 ? (
            <p className="text-[var(--mute)]">
              No customer reviews submitted for projects yet.
            </p>
          ) : (
            <div className="space-y-4">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5"
                >
                  <div className="max-w-xl">
                    <div className="flex flex-wrap items-center gap-2 font-bold text-[var(--text)]">
                      <span>
                        {rev.customerName} — {rev.rating}/5 ★
                      </span>
                      <span className="rounded-full border border-[var(--line)] px-2.5 py-0.5 text-[0.72rem] font-semibold uppercase tracking-wider text-[var(--mute)]">
                        {rev.status}
                      </span>
                    </div>
                    <div className="text-[0.82rem] text-[var(--cyan)]">
                      {rev.projectName}
                    </div>
                    <p className="mt-1 text-[0.9rem] text-[var(--mute)]">
                      {rev.reviewText}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => updateReviewStatus(rev, "approved")}
                      className="cursor-pointer rounded-lg border border-emerald-500/40 px-3 py-1.5 text-[0.82rem] font-semibold text-emerald-400"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => updateReviewStatus(rev, "rejected")}
                      className="cursor-pointer rounded-lg border border-amber-500/40 px-3 py-1.5 text-[0.82rem] font-semibold text-amber-400"
                    >
                      Reject
                    </button>
                    <button
                      type="button"
                      onClick={() => removeReview(rev.id)}
                      className="cursor-pointer rounded-lg border border-rose-500/40 px-3 py-1.5 text-[0.82rem] font-semibold text-rose-400"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ENQUIRIES TAB */}
      {tab === "enquiries" && (
        <div className="mt-8 space-y-4">
          {enquiries.length === 0 ? (
            <p className="text-[var(--mute)]">No contact enquiries yet.</p>
          ) : (
            enquiries.map((enq) => (
              <div
                key={enq.id}
                className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-bold text-[var(--text)]">
                    {enq.fullName}{" "}
                    {enq.companyName ? `(${enq.companyName})` : ""}
                  </div>
                  <span className="text-[0.8rem] text-[var(--cyan)]">
                    {enq.serviceInterestedIn}
                  </span>
                </div>
                <div className="mt-1 text-[0.84rem] text-[var(--mute)]">
                  {enq.email} · {enq.phone} ·{" "}
                  {new Date(enq.createdAt).toLocaleString()}
                </div>
                <p className="mt-3 text-[0.92rem] text-[var(--text)]">
                  {enq.projectDescription}
                </p>
              </div>
            ))
          )}
        </div>
      )}

      {/* SETTINGS TAB */}
      {tab === "settings" && settings && (
        <form
          onSubmit={saveSettings}
          className="mt-8 grid grid-cols-1 gap-4 rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-6 md:grid-cols-2"
        >
          <h2 className="text-[1.15rem] font-bold text-[var(--text)] md:col-span-2">
            Company Highlights &amp; Contact Info
          </h2>
          {(
            [
              ["Projects Delivered", "projectsDelivered", "e.g. 120+"],
              ["Industries Served", "industriesServed", "e.g. 12+"],
              ["Client Satisfaction", "clientSatisfaction", "e.g. 98%"],
              ["Years of Experience", "yearsOfExperience", "e.g. 6+"],
            ] as const
          ).map(([label, key, placeholder]) => (
            <div key={key}>
              <label className="mb-1 block text-[0.82rem] font-semibold text-[var(--mute)]">
                {label}
              </label>
              <input
                type="text"
                placeholder={placeholder}
                value={settings.stats[key]}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    stats: { ...settings.stats, [key]: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-2.5 text-[0.9rem] text-[var(--text)]"
              />
            </div>
          ))}

          {(
            [
              ["Mission", "mission", "Enter company mission statement"],
              ["Vision", "vision", "Enter company vision statement"],
              ["Official Email", "email", "e.g. hello@zentrixglobal.com"],
              ["Phone Number", "phone", "e.g. +91 98765 43210"],
              ["Business Address", "address", "Enter office address"],
            ] as const
          ).map(([label, key, placeholder]) => (
            <div key={key} className={key === "address" ? "md:col-span-2" : ""}>
              <label className="mb-1 block text-[0.82rem] font-semibold text-[var(--mute)]">
                {label}
              </label>
              <input
                type="text"
                placeholder={placeholder}
                value={settings.company[key]}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    company: { ...settings.company, [key]: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-2.5 text-[0.9rem] text-[var(--text)]"
              />
            </div>
          ))}

          <div className="md:col-span-2">
            <button
              type="submit"
              className="btn-primary cursor-pointer rounded-xl px-6 py-3 font-semibold"
            >
              Save Settings
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
