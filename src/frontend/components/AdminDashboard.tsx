"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Database,
  ExternalLink,
  Eye,
  EyeOff,
  Pencil,
  RefreshCw,
  X,
} from "lucide-react";
import {
  EnquiryItem,
  ProjectItem,
  ProjectStatus,
  ServiceItem,
  SiteSettings,
} from "@/types";
import { INDUSTRIES } from "@/frontend/data";

const STATUS_OPTIONS: ProjectStatus[] = [
  "Upcoming",
  "In Progress",
  "Completed",
  "On Hold",
  "Delayed",
];

const SERVICE_ICON_OPTIONS: { value: ServiceItem["iconName"]; label: string }[] = [
  { value: "MonitorCode", label: "Software / Code" },
  { value: "Cpu", label: "AI / Automation" },
  { value: "Home", label: "Smart Home / IoT" },
  { value: "Cloud", label: "Cloud Solutions" },
  { value: "BarChart3", label: "Digital Marketing" },
  { value: "ShieldCheck", label: "IT & Cybersecurity" },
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
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const [tab, setTab] = useState<"projects" | "services" | "enquiries" | "settings">(
    "projects"
  );

  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [dbMode, setDbMode] = useState<"mongodb" | "json-fallback" | "checking">(
    "checking"
  );
  const [refreshing, setRefreshing] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [openTicketEnqId, setOpenTicketEnqId] = useState<string | null>(null);
  const [adminReplyText, setAdminReplyText] = useState("");
  const [notice, setNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [uploadingThumb, setUploadingThumb] = useState(false);

  const [newProj, setNewProj] = useState(() => ({
    title: "",
    shortDescription: "",
    thumbnailUrl: "",
    liveUrl: "",
    industries: [] as string[],
    status: "In Progress" as ProjectStatus,
    expectedCompletionDate: getDefaultDueDate(),
    published: true,
  }));

  const toggleIndustry = (list: string[], slug: string) =>
    list.includes(slug) ? list.filter((item) => item !== slug) : [...list, slug];

  const [newService, setNewService] = useState({
    name: "",
    shortDesc: "",
    iconName: "MonitorCode" as ServiceItem["iconName"],
    subServicesText: "",
  });

  const showSuccess = (text: string) => setNotice({ type: "success", text });
  const showError = (text: string) => setNotice({ type: "error", text });

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  const loadAll = async () => {
    setRefreshing(true);
    try {
      const [pRes, svRes, eRes, sRes, hRes] = await Promise.all([
        fetch("/api/projects"),
        fetch("/api/services"),
        fetch("/api/enquiries"),
        fetch("/api/settings"),
        fetch("/api/health"),
      ]);
      if (pRes.ok) setProjects((await pRes.json()).projects || []);
      if (svRes.ok) setServices((await svRes.json()).services || []);
      if (eRes.ok) setEnquiries((await eRes.json()).enquiries || []);
      if (sRes.ok) setSettings((await sRes.json()).settings || null);
      if (hRes.ok) {
        const h = await hRes.json();
        setDbMode(h.connected ? "mongodb" : "json-fallback");
      } else {
        setDbMode("json-fallback");
      }
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (!authed) return;
    let active = true;
    (async () => {
      const [pRes, svRes, eRes, sRes, hRes] = await Promise.all([
        fetch("/api/projects"),
        fetch("/api/services"),
        fetch("/api/enquiries"),
        fetch("/api/settings"),
        fetch("/api/health"),
      ]);
      if (!active) return;
      if (pRes.ok) setProjects((await pRes.json()).projects || []);
      if (svRes.ok) setServices((await svRes.json()).services || []);
      if (eRes.ok) setEnquiries((await eRes.json()).enquiries || []);
      if (sRes.ok) setSettings((await sRes.json()).settings || null);
      if (hRes.ok) {
        const h = await hRes.json();
        setDbMode(h.connected ? "mongodb" : "json-fallback");
      } else {
        setDbMode("json-fallback");
      }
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

  const handleThumbnailUpload = async (
    file: File | undefined,
    onUploaded: (url: string) => void
  ) => {
    if (!file) return;
    setUploadingThumb(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        showError(data.error || "Failed to upload thumbnail.");
        return;
      }
      onUploaded(data.url);
      showSuccess("Thumbnail uploaded.");
    } finally {
      setUploadingThumb(false);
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
        liveUrl: "",
        industries: [],
        status: "In Progress",
        expectedCompletionDate: getDefaultDueDate(),
        published: true,
      });
      showSuccess("Project added.");
      loadAll();
    } else {
      showError("Failed to add project.");
    }
  };

  const updateProject = async (project: ProjectItem) => {
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(project),
    });
    if (res.ok) {
      showSuccess(`Updated "${project.title}".`);
      loadAll();
    } else {
      showError("Failed to update project.");
    }
  };

  const removeProject = async (id: string) => {
    const res = await fetch(`/api/projects?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      showSuccess("Project deleted.");
      loadAll();
    } else {
      showError("Failed to delete project.");
    }
  };

  const createService = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newService.name,
        shortDesc: newService.shortDesc,
        fullDesc: newService.shortDesc,
        iconName: newService.iconName,
        subServices: newService.subServicesText,
        deliverables: newService.subServicesText,
      }),
    });
    if (res.ok) {
      setNewService({
        name: "",
        shortDesc: "",
        iconName: "MonitorCode",
        subServicesText: "",
      });
      showSuccess("Service saved.");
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
      showSuccess("Service deleted.");
      loadAll();
    } else {
      showError("Failed to delete service.");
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
      showSuccess("Settings saved.");
    } else {
      showError("Failed to save settings.");
    }
  };

  const inputClass =
    "w-full rounded-2xl border border-[#CFCAB9] bg-[#F2EFE6] px-4 py-2.5 text-[0.9rem] text-[#0C0C0C] placeholder:text-[#5B5B55]/70 outline-none focus:border-[#0C0C0C]";

  if (!authed) {
    return (
      <div className="mx-auto max-w-md rounded-[28px] border border-[#CFCAB9] bg-[#E6E2D7] p-8">
        <h1 className="font-display text-[1.6rem] font-bold text-[#0C0C0C]">
          Admin Sign In
        </h1>
        <p className="mt-1.5 text-[0.9rem] text-[#5B5B55]">
          Manage projects, services, enquiries, and contact settings.
        </p>
        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin password"
              className={`${inputClass} pr-11`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#5B5B55] hover:text-[#0C0C0C]"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
          {authError && (
            <div className="text-[0.86rem] text-rose-600">{authError}</div>
          )}
          <button
            type="submit"
            className="w-full cursor-pointer rounded-full bg-[#0C0C0C] py-3 font-semibold text-[#C8F03C] transition-colors hover:bg-[#1E1E1E]"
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
          <h1 className="font-display text-[1.9rem] font-bold text-[#0C0C0C]">
            Gentrix Admin
          </h1>
          <p className="text-[0.9rem] text-[#5B5B55]">
            Feed and manage projects, services, enquiries, and site details.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.76rem] font-semibold ${
              dbMode === "mongodb"
                ? "border-emerald-700/30 bg-[#E6E2D7] text-emerald-800"
                : "border-[#CFCAB9] bg-[#E6E2D7] text-[#5B5B55]"
            }`}
          >
            <Database className="h-3.5 w-3.5" />
            {dbMode === "mongodb"
              ? "MongoDB Live"
              : dbMode === "json-fallback"
              ? "Local JSON Store"
              : "Checking DB..."}
          </span>
          <button
            type="button"
            onClick={loadAll}
            disabled={refreshing}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#CFCAB9] px-3.5 py-2 text-[0.82rem] font-semibold text-[#0C0C0C] hover:border-[#0C0C0C]"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="cursor-pointer rounded-full border border-[#CFCAB9] px-4 py-2 text-[0.86rem] font-semibold text-[#0C0C0C] hover:border-[#0C0C0C]"
          >
            Sign Out
          </button>
        </div>
      </div>

      {notice && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl border px-4 py-3 text-[0.9rem] font-semibold shadow-lg ${
            notice.type === "success"
              ? "border-emerald-700/40 bg-[#E6E2D7] text-emerald-800"
              : "border-rose-500/50 bg-[#E6E2D7] text-rose-700"
          }`}
        >
          {notice.type === "success" ? (
            <CheckCircle2 className="h-5 w-5 shrink-0" />
          ) : (
            <AlertCircle className="h-5 w-5 shrink-0" />
          )}
          <span>{notice.text}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss"
            className="ml-1 cursor-pointer opacity-75 hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Simple Tabs with Live Counts */}
      <div className="mt-7 flex flex-wrap gap-2 border-b border-[#CFCAB9] pb-3">
        {(
          [
            { key: "projects", label: `Projects (${projects.length})` },
            { key: "services", label: `Services (${services.length})` },
            { key: "enquiries", label: `Enquiries (${enquiries.length})` },
            { key: "settings", label: "Settings" },
          ] as const
        ).map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`cursor-pointer rounded-full px-5 py-2 text-[0.86rem] font-semibold transition-colors ${
              tab === t.key
                ? "bg-[#0C0C0C] text-[#C8F03C]"
                : "border border-[#CFCAB9] bg-[#E6E2D7] text-[#5B5B55] hover:text-[#0C0C0C]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* PROJECTS TAB */}
      {tab === "projects" && (
        <div className="mt-8 space-y-8">
          {settings && projects.length > 0 && (
            <div className="rounded-[28px] border border-[#CFCAB9] bg-[#E6E2D7] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-[1.15rem] font-bold text-[#0C0C0C]">
                    Hero Floating Projects
                  </h2>
                  <p className="text-[0.84rem] text-[#5B5B55]">
                    Choose which two projects appear as floating cards in the
                    homepage hero section.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    const res = await fetch("/api/settings", {
                      method: "PUT",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify(settings),
                    });
                    if (res.ok) {
                      showSuccess("Hero floating projects updated.");
                    } else {
                      showError("Failed to save hero projects.");
                    }
                  }}
                  className="cursor-pointer rounded-full bg-[#0C0C0C] px-5 py-2 text-[0.84rem] font-semibold text-[#C8F03C] hover:bg-[#1E1E1E]"
                >
                  Save Hero Selection
                </button>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                {[0, 1].map((slotIdx) => {
                  const currentIds = settings.heroProjectIds ?? [
                    projects[0]?.id ?? "",
                    projects[1]?.id ?? projects[0]?.id ?? "",
                  ];
                  return (
                    <div key={slotIdx}>
                      <label className="mb-1 block text-[0.78rem] font-semibold text-[#5B5B55]">
                        Hero Floating Card {slotIdx + 1}
                      </label>
                      <select
                        value={currentIds[slotIdx] ?? ""}
                        onChange={(e) => {
                          const next = [...currentIds];
                          next[slotIdx] = e.target.value;
                          setSettings({ ...settings, heroProjectIds: next });
                        }}
                        className={inputClass}
                      >
                        <option value="">Auto (Latest Published)</option>
                        {projects.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.title} ({p.status})
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <form
            onSubmit={createProject}
            className="grid grid-cols-1 gap-4 rounded-[28px] border border-[#CFCAB9] bg-[#E6E2D7] p-6 md:grid-cols-2"
          >
            <h2 className="font-display text-[1.15rem] font-bold text-[#0C0C0C] md:col-span-2">
              Add Project
            </h2>
            <input
              type="text"
              required
              placeholder="Project title"
              value={newProj.title}
              onChange={(e) => setNewProj({ ...newProj, title: e.target.value })}
              className={inputClass}
            />
            <input
              type="url"
              placeholder="Live website URL (e.g. https://bmnpin.vercel.app/)"
              value={newProj.liveUrl}
              onChange={(e) =>
                setNewProj({ ...newProj, liveUrl: e.target.value })
              }
              className={inputClass}
            />
            <input
              type="text"
              required
              placeholder="Short description"
              value={newProj.shortDescription}
              onChange={(e) =>
                setNewProj({ ...newProj, shortDescription: e.target.value })
              }
              className={`${inputClass} md:col-span-2`}
            />
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center md:col-span-2">
              <input
                type="text"
                placeholder="Thumbnail URL or upload image"
                value={newProj.thumbnailUrl}
                onChange={(e) =>
                  setNewProj({ ...newProj, thumbnailUrl: e.target.value })
                }
                className={inputClass}
              />
              <label className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#CFCAB9] bg-[#F2EFE6] px-4 py-2.5 text-[0.84rem] font-semibold text-[#0C0C0C] hover:border-[#0C0C0C]">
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
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={newProj.status}
                onChange={(e) =>
                  setNewProj({
                    ...newProj,
                    status: e.target.value as ProjectStatus,
                  })
                }
                className="rounded-full border border-[#CFCAB9] bg-[#F2EFE6] px-4 py-2 text-[0.88rem] text-[#0C0C0C]"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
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
                className="rounded-full border border-[#CFCAB9] bg-[#F2EFE6] px-4 py-2 text-[0.85rem] text-[#0C0C0C]"
              />
              <label className="flex items-center gap-2 text-[0.86rem] text-[#0C0C0C]">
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
            <div className="md:col-span-2">
              <div className="mb-2 text-[0.78rem] font-semibold text-[#5B5B55]">
                Related Industries
              </div>
              <div className="flex flex-wrap gap-2">
                {INDUSTRIES.map((ind) => {
                  const active = newProj.industries.includes(ind.slug);
                  return (
                    <button
                      key={ind.slug}
                      type="button"
                      onClick={() =>
                        setNewProj((prev) => ({
                          ...prev,
                          industries: toggleIndustry(prev.industries, ind.slug),
                        }))
                      }
                      className={`cursor-pointer rounded-full border px-3 py-1 text-[0.78rem] font-semibold transition-colors ${
                        active
                          ? "border-[#0C0C0C] bg-[#0C0C0C] text-[#C8F03C]"
                          : "border-[#CFCAB9] bg-[#F2EFE6] text-[#5B5B55] hover:text-[#0C0C0C]"
                      }`}
                    >
                      {ind.name}
                    </button>
                  );
                })}
              </div>
            </div>
            <button
              type="submit"
              className="cursor-pointer rounded-full bg-[#0C0C0C] px-6 py-2.5 text-[0.9rem] font-semibold text-[#C8F03C] hover:bg-[#1E1E1E] md:justify-self-end"
            >
              + Add Project
            </button>
          </form>

          <div className="space-y-3">
            {projects.map((p) => (
              <div
                key={p.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-[#CFCAB9] bg-[#E6E2D7] p-4"
              >
                <div className="flex min-w-[240px] flex-1 items-center gap-3.5">
                  {p.thumbnailUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={p.thumbnailUrl}
                      alt={p.title}
                      className="h-12 w-16 shrink-0 rounded-xl border border-[#CFCAB9] object-cover"
                    />
                  ) : (
                    <div className="grid h-12 w-16 shrink-0 place-items-center rounded-xl border border-dashed border-[#CFCAB9] text-[0.65rem] text-[#5B5B55]">
                      No img
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="truncate font-semibold text-[#0C0C0C]">
                      {p.title}
                    </div>
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[0.78rem] font-semibold text-[#0C0C0C] hover:underline"
                      >
                        <span>{p.liveUrl}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {p.industries && p.industries.length > 0 && (
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {p.industries.map((slug) => {
                          const match = INDUSTRIES.find((i) => i.slug === slug);
                          return (
                            <span
                              key={slug}
                              className="rounded-full border border-[#CFCAB9] bg-[#F2EFE6] px-2.5 py-0.5 text-[0.7rem] font-semibold text-[#5B5B55]"
                            >
                              {match ? match.name : slug}
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={p.status}
                    onChange={(e) =>
                      updateProject({
                        ...p,
                        status: e.target.value as ProjectStatus,
                      })
                    }
                    className="rounded-full border border-[#CFCAB9] bg-[#F2EFE6] px-3 py-1.5 text-[0.82rem] text-[#0C0C0C]"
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
                    className="cursor-pointer rounded-full border border-[#CFCAB9] px-3 py-1.5 text-[0.8rem] font-semibold text-[#0C0C0C]"
                  >
                    {p.published ? "Published" : "Draft"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingProject(editingProject?.id === p.id ? null : { ...p })
                    }
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#CFCAB9] px-3 py-1.5 text-[0.8rem] font-semibold text-[#0C0C0C] hover:border-[#0C0C0C]"
                  >
                    <Pencil className="h-3 w-3" />
                    <span>{editingProject?.id === p.id ? "Close" : "Edit"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeProject(p.id)}
                    className="cursor-pointer rounded-full border border-rose-500/40 px-3 py-1.5 text-[0.8rem] font-semibold text-rose-600"
                  >
                    Delete
                  </button>
                </div>

                {editingProject?.id === p.id && (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      await updateProject(editingProject);
                      setEditingProject(null);
                    }}
                    className="mt-3 grid w-full grid-cols-1 gap-3 border-t border-[#CFCAB9] pt-4 md:grid-cols-2"
                  >
                    <input
                      type="text"
                      required
                      value={editingProject.title}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, title: e.target.value })
                      }
                      placeholder="Project title"
                      className={inputClass}
                    />
                    <input
                      type="url"
                      value={editingProject.liveUrl || ""}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          liveUrl: e.target.value,
                        })
                      }
                      placeholder="Live website URL"
                      className={inputClass}
                    />
                    <input
                      type="text"
                      required
                      value={editingProject.shortDescription}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          shortDescription: e.target.value,
                        })
                      }
                      placeholder="Short description"
                      className={`${inputClass} md:col-span-2`}
                    />
                    <input
                      type="text"
                      value={editingProject.thumbnailUrl || ""}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          thumbnailUrl: e.target.value,
                        })
                      }
                      placeholder="Thumbnail URL"
                      className={inputClass}
                    />
                    <input
                      type="datetime-local"
                      value={editingProject.expectedCompletionDate.slice(0, 16)}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          expectedCompletionDate: new Date(
                            e.target.value
                          ).toISOString(),
                        })
                      }
                      className={inputClass}
                    />
                    <div className="md:col-span-2">
                      <div className="mb-2 text-[0.78rem] font-semibold text-[#5B5B55]">
                        Related Industries
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {INDUSTRIES.map((ind) => {
                          const current = editingProject.industries ?? [];
                          const active = current.includes(ind.slug);
                          return (
                            <button
                              key={ind.slug}
                              type="button"
                              onClick={() =>
                                setEditingProject({
                                  ...editingProject,
                                  industries: toggleIndustry(current, ind.slug),
                                })
                              }
                              className={`cursor-pointer rounded-full border px-3 py-1 text-[0.78rem] font-semibold transition-colors ${
                                active
                                  ? "border-[#0C0C0C] bg-[#0C0C0C] text-[#C8F03C]"
                                  : "border-[#CFCAB9] bg-[#F2EFE6] text-[#5B5B55] hover:text-[#0C0C0C]"
                              }`}
                            >
                              {ind.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div className="flex justify-end gap-2 md:col-span-2">
                      <button
                        type="button"
                        onClick={() => setEditingProject(null)}
                        className="cursor-pointer rounded-full border border-[#CFCAB9] px-4 py-2 text-[0.82rem] font-semibold text-[#5B5B55]"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="cursor-pointer rounded-full bg-[#0C0C0C] px-5 py-2 text-[0.82rem] font-semibold text-[#5B5B55]"
                      >
                        Save Changes
                      </button>
                    </div>
                  </form>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SERVICES TAB */}
      {tab === "services" && (
        <div className="mt-8 space-y-6">
          <form
            onSubmit={createService}
            className="grid grid-cols-1 gap-4 rounded-[28px] border border-[#CFCAB9] bg-[#E6E2D7] p-6 md:grid-cols-2"
          >
            <h2 className="font-display text-[1.15rem] font-bold text-[#0C0C0C] md:col-span-2">
              Add Service
            </h2>
            <input
              type="text"
              required
              placeholder="Service name"
              value={newService.name}
              onChange={(e) =>
                setNewService({ ...newService, name: e.target.value })
              }
              className={inputClass}
            />
            <select
              value={newService.iconName}
              onChange={(e) =>
                setNewService({
                  ...newService,
                  iconName: e.target.value as ServiceItem["iconName"],
                })
              }
              className={inputClass}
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
              className={`${inputClass} md:col-span-2`}
            />
            <input
              type="text"
              placeholder="Tags / sub-services (comma-separated)"
              value={newService.subServicesText}
              onChange={(e) =>
                setNewService({
                  ...newService,
                  subServicesText: e.target.value,
                })
              }
              className={`${inputClass} md:col-span-2`}
            />
            <div className="flex justify-end md:col-span-2">
              <button
                type="submit"
                className="cursor-pointer rounded-full bg-[#0C0C0C] px-6 py-2.5 text-[0.9rem] font-semibold text-[#C8F03C] hover:bg-[#1E1E1E]"
              >
                + Add Service
              </button>
            </div>
          </form>

          <div className="space-y-3">
            {services.map((svc) => (
              <div
                key={svc.slug}
                className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-[#CFCAB9] bg-[#E6E2D7] p-4"
              >
                <div>
                  <div className="font-semibold text-[#0C0C0C]">{svc.name}</div>
                  <div className="text-[0.84rem] text-[#5B5B55]">
                    {svc.shortDesc}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeService(svc.slug)}
                  className="cursor-pointer rounded-full border border-rose-500/40 px-3 py-1.5 text-[0.8rem] font-semibold text-rose-600"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ENQUIRIES TAB */}
      {tab === "enquiries" && (
        <div className="mt-8 space-y-3">
          {enquiries.length === 0 ? (
            <p className="text-[#5B5B55]">No contact enquiries yet.</p>
          ) : (
            enquiries.map((enq) => {
              const ticketKey = enq.ticketNumber || enq.id;
              const isChatOpen = openTicketEnqId === enq.id;
              const messages = enq.messages ?? [];
              return (
                <div
                  key={enq.id}
                  className="rounded-[24px] border border-[#CFCAB9] bg-[#E6E2D7] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#0C0C0C] px-2.5 py-0.5 text-[0.7rem] font-bold uppercase tracking-[0.08em] text-[#C8F03C]">
                          {ticketKey}
                        </span>
                        <span className="font-bold text-[#0C0C0C]">
                          {enq.fullName}{" "}
                          {enq.companyName ? `(${enq.companyName})` : ""}
                        </span>
                      </div>
                      <div className="mt-1 text-[0.82rem] font-semibold text-[#5B5B55]">
                        {enq.serviceInterestedIn}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setOpenTicketEnqId(isChatOpen ? null : enq.id);
                          setAdminReplyText("");
                        }}
                        className="cursor-pointer rounded-full border border-[#CFCAB9] bg-[#F2EFE6] px-3 py-1.5 text-[0.8rem] font-semibold text-[#0C0C0C] hover:border-[#0C0C0C]"
                      >
                        {isChatOpen
                          ? "Close Chat"
                          : `Chat (${messages.length})`}
                      </button>
                      <a
                        href={`/tickets/${encodeURIComponent(ticketKey)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-[#CFCAB9] bg-[#F2EFE6] px-3 py-1.5 text-[0.8rem] font-semibold text-[#0C0C0C] hover:border-[#0C0C0C]"
                      >
                        <span>Open Page</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      <select
                        value={enq.status}
                        onChange={async (e) => {
                          const nextStatus = e.target.value as EnquiryItem["status"];
                          const res = await fetch("/api/enquiries", {
                            method: "PATCH",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ id: enq.id, status: nextStatus }),
                          });
                          if (res.ok) {
                            showSuccess(`Enquiry marked ${nextStatus}.`);
                            loadAll();
                          } else {
                            showError("Failed to update enquiry status.");
                          }
                        }}
                        className="rounded-full border border-[#CFCAB9] bg-[#F2EFE6] px-3 py-1.5 text-[0.8rem] capitalize text-[#0C0C0C]"
                      >
                        <option value="new">New</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="contacted">Contacted</option>
                      </select>
                      <button
                        type="button"
                        onClick={async () => {
                          const res = await fetch(
                            `/api/enquiries?id=${encodeURIComponent(enq.id)}`,
                            { method: "DELETE" }
                          );
                          if (res.ok) {
                            showSuccess("Enquiry deleted.");
                            loadAll();
                          } else {
                            showError("Failed to delete enquiry.");
                          }
                        }}
                        className="cursor-pointer rounded-full border border-rose-500/40 px-3 py-1.5 text-[0.8rem] font-semibold text-rose-600"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  <div className="mt-2 text-[0.84rem] text-[#5B5B55]">
                    {enq.email} · {enq.phone} ·{" "}
                    {new Date(enq.createdAt).toLocaleString()}
                  </div>
                  <p className="mt-2.5 text-[0.92rem] text-[#0C0C0C]">
                    {enq.projectDescription}
                  </p>

                  {isChatOpen && (
                    <div className="mt-4 rounded-2xl border border-[#CFCAB9] bg-[#F2EFE6] p-4">
                      <div className="max-h-60 space-y-2.5 overflow-y-auto">
                        {messages.length === 0 ? (
                          <p className="text-[0.84rem] text-[#5B5B55]">
                            No chat messages yet.
                          </p>
                        ) : (
                          messages.map((m) => (
                            <div
                              key={m.id}
                              className={`rounded-xl px-3 py-2 text-[0.86rem] ${
                                m.sender === "admin"
                                  ? "bg-[#0C0C0C] text-white"
                                  : "border border-[#CFCAB9] bg-[#E6E2D7] text-[#0C0C0C]"
                              }`}
                            >
                              <div
                                className={`text-[0.7rem] font-bold uppercase ${
                                  m.sender === "admin"
                                    ? "text-[#C8F03C]"
                                    : "text-[#5B5B55]"
                                }`}
                              >
                                {m.senderName} ·{" "}
                                {new Date(m.createdAt).toLocaleTimeString()}
                              </div>
                              <p className="mt-0.5 whitespace-pre-wrap">{m.text}</p>
                            </div>
                          ))
                        )}
                      </div>
                      <form
                        onSubmit={async (e) => {
                          e.preventDefault();
                          const trimmed = adminReplyText.trim();
                          if (!trimmed) return;
                          const res = await fetch(
                            `/api/tickets/${encodeURIComponent(ticketKey)}`,
                            {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({
                                text: trimmed,
                                asAdmin: true,
                              }),
                            }
                          );
                          if (res.ok) {
                            setAdminReplyText("");
                            showSuccess("Reply sent to client.");
                            loadAll();
                          } else {
                            showError("Failed to send reply.");
                          }
                        }}
                        className="mt-3 flex gap-2"
                      >
                        <input
                          type="text"
                          required
                          value={adminReplyText}
                          onChange={(e) => setAdminReplyText(e.target.value)}
                          placeholder="Reply to client..."
                          className={inputClass}
                        />
                        <button
                          type="submit"
                          className="shrink-0 cursor-pointer rounded-2xl bg-[#0C0C0C] px-4 py-2 text-[0.84rem] font-semibold text-[#C8F03C] hover:bg-[#1E1E1E]"
                        >
                          Send
                        </button>
                      </form>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* SETTINGS TAB */}
      {tab === "settings" && settings && (
        <form
          onSubmit={saveSettings}
          className="mt-8 grid grid-cols-1 gap-4 rounded-[28px] border border-[#CFCAB9] bg-[#E6E2D7] p-6 md:grid-cols-2"
        >
          <h2 className="font-display text-[1.15rem] font-bold text-[#0C0C0C] md:col-span-2">
            Company Stats &amp; Metrics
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
              <label className="mb-1 block text-[0.8rem] font-semibold text-[#5B5B55]">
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
                className={inputClass}
              />
            </div>
          ))}

          <h2 className="mt-4 border-t border-[#CFCAB9] pt-5 font-display text-[1.15rem] font-bold text-[#0C0C0C] md:col-span-2">
            Company Details
          </h2>
          {(
            [
              ["Mission", "mission", "Company mission"],
              ["Vision", "vision", "Company vision"],
              ["Official Email", "email", "e.g. hello@gentrixglobal.com"],
              ["Phone Number", "phone", "e.g. +91 98765 43210"],
              ["Business Address", "address", "Office address"],
            ] as const
          ).map(([label, key, placeholder]) => (
            <div key={key} className={key === "address" ? "md:col-span-2" : ""}>
              <label className="mb-1 block text-[0.8rem] font-semibold text-[#5B5B55]">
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
                className={inputClass}
              />
            </div>
          ))}
          <div className="md:col-span-2">
            <button
              type="submit"
              className="cursor-pointer rounded-full bg-[#0C0C0C] px-6 py-2.5 text-[0.9rem] font-semibold text-[#C8F03C] hover:bg-[#1E1E1E]"
            >
              Save Settings
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
