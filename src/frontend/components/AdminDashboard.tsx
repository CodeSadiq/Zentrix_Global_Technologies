"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Database,
  ExternalLink,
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
    status: "In Progress" as ProjectStatus,
    expectedCompletionDate: getDefaultDueDate(),
    published: true,
  }));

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
    "w-full rounded-2xl border border-[#2B2B2B] bg-[#0C0C0C] px-4 py-2.5 text-[0.9rem] text-white placeholder:text-[#9B9B96]/70 outline-none focus:border-[#C8F03C]";

  if (!authed) {
    return (
      <div className="mx-auto max-w-md rounded-[28px] border border-[#2B2B2B] bg-[#161616] p-8">
        <h1 className="font-display text-[1.6rem] font-bold text-white">
          Admin Sign In
        </h1>
        <p className="mt-1.5 text-[0.9rem] text-[#9B9B96]">
          Manage projects, services, enquiries, and contact settings.
        </p>
        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin password"
            className={inputClass}
          />
          {authError && (
            <div className="text-[0.86rem] text-rose-400">{authError}</div>
          )}
          <button
            type="submit"
            className="w-full cursor-pointer rounded-full bg-[#C8F03C] py-3 font-semibold text-[#0C0C0C] transition-colors hover:bg-[#D9F766]"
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
          <h1 className="font-display text-[1.9rem] font-bold text-white">
            Gentrix Admin
          </h1>
          <p className="text-[0.9rem] text-[#9B9B96]">
            Feed and manage projects, services, enquiries, and site details.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.76rem] font-semibold ${
              dbMode === "mongodb"
                ? "border-[#C8F03C]/40 bg-[#161616] text-[#C8F03C]"
                : "border-[#2B2B2B] bg-[#161616] text-[#9B9B96]"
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
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#2B2B2B] px-3.5 py-2 text-[0.82rem] font-semibold text-white hover:border-[#C8F03C]"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="cursor-pointer rounded-full border border-[#2B2B2B] px-4 py-2 text-[0.86rem] font-semibold text-white hover:border-[#C8F03C]"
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
              ? "border-[#C8F03C]/50 bg-[#161616] text-[#C8F03C]"
              : "border-rose-500/50 bg-[#161616] text-rose-300"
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
      <div className="mt-7 flex flex-wrap gap-2 border-b border-[#2B2B2B] pb-3">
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
                ? "bg-[#C8F03C] text-[#0C0C0C]"
                : "border border-[#2B2B2B] bg-[#161616] text-[#9B9B96] hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* PROJECTS TAB */}
      {tab === "projects" && (
        <div className="mt-8 space-y-8">
          <form
            onSubmit={createProject}
            className="grid grid-cols-1 gap-4 rounded-[28px] border border-[#2B2B2B] bg-[#161616] p-6 md:grid-cols-2"
          >
            <h2 className="font-display text-[1.15rem] font-bold text-white md:col-span-2">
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
              <label className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#2B2B2B] bg-[#0C0C0C] px-4 py-2.5 text-[0.84rem] font-semibold text-white hover:border-[#C8F03C]">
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
                className="rounded-full border border-[#2B2B2B] bg-[#0C0C0C] px-4 py-2 text-[0.88rem] text-white"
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
                className="rounded-full border border-[#2B2B2B] bg-[#0C0C0C] px-4 py-2 text-[0.85rem] text-white"
              />
              <label className="flex items-center gap-2 text-[0.86rem] text-white">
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
              className="cursor-pointer rounded-full bg-[#C8F03C] px-6 py-2.5 text-[0.9rem] font-semibold text-[#0C0C0C] hover:bg-[#D9F766] md:justify-self-end"
            >
              + Add Project
            </button>
          </form>

          <div className="space-y-3">
            {projects.map((p) => (
              <div
                key={p.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-[#2B2B2B] bg-[#161616] p-4"
              >
                <div className="flex min-w-[240px] flex-1 items-center gap-3.5">
                  {p.thumbnailUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={p.thumbnailUrl}
                      alt={p.title}
                      className="h-12 w-16 shrink-0 rounded-xl border border-[#2B2B2B] object-cover"
                    />
                  ) : (
                    <div className="grid h-12 w-16 shrink-0 place-items-center rounded-xl border border-dashed border-[#2B2B2B] text-[0.65rem] text-[#9B9B96]">
                      No img
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="truncate font-semibold text-white">
                      {p.title}
                    </div>
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[0.78rem] text-[#C8F03C] hover:underline"
                      >
                        <span>{p.liveUrl}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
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
                    className="rounded-full border border-[#2B2B2B] bg-[#0C0C0C] px-3 py-1.5 text-[0.82rem] text-white"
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
                    className="cursor-pointer rounded-full border border-[#2B2B2B] px-3 py-1.5 text-[0.8rem] font-semibold text-white"
                  >
                    {p.published ? "Published" : "Draft"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingProject(editingProject?.id === p.id ? null : { ...p })
                    }
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#2B2B2B] px-3 py-1.5 text-[0.8rem] font-semibold text-white hover:border-[#C8F03C]"
                  >
                    <Pencil className="h-3 w-3" />
                    <span>{editingProject?.id === p.id ? "Close" : "Edit"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeProject(p.id)}
                    className="cursor-pointer rounded-full border border-rose-500/40 px-3 py-1.5 text-[0.8rem] font-semibold text-rose-400"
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
                    className="mt-3 grid w-full grid-cols-1 gap-3 border-t border-[#2B2B2B] pt-4 md:grid-cols-2"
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
                    <div className="flex justify-end gap-2 md:col-span-2">
                      <button
                        type="button"
                        onClick={() => setEditingProject(null)}
                        className="cursor-pointer rounded-full border border-[#2B2B2B] px-4 py-2 text-[0.82rem] font-semibold text-[#9B9B96]"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="cursor-pointer rounded-full bg-[#C8F03C] px-5 py-2 text-[0.82rem] font-semibold text-[#0C0C0C]"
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
            className="grid grid-cols-1 gap-4 rounded-[28px] border border-[#2B2B2B] bg-[#161616] p-6 md:grid-cols-2"
          >
            <h2 className="font-display text-[1.15rem] font-bold text-white md:col-span-2">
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
                className="cursor-pointer rounded-full bg-[#C8F03C] px-6 py-2.5 text-[0.9rem] font-semibold text-[#0C0C0C] hover:bg-[#D9F766]"
              >
                + Add Service
              </button>
            </div>
          </form>

          <div className="space-y-3">
            {services.map((svc) => (
              <div
                key={svc.slug}
                className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-[#2B2B2B] bg-[#161616] p-4"
              >
                <div>
                  <div className="font-semibold text-white">{svc.name}</div>
                  <div className="text-[0.84rem] text-[#9B9B96]">
                    {svc.shortDesc}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeService(svc.slug)}
                  className="cursor-pointer rounded-full border border-rose-500/40 px-3 py-1.5 text-[0.8rem] font-semibold text-rose-400"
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
            <p className="text-[#9B9B96]">No contact enquiries yet.</p>
          ) : (
            enquiries.map((enq) => (
              <div
                key={enq.id}
                className="rounded-[24px] border border-[#2B2B2B] bg-[#161616] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-white">
                      {enq.fullName}{" "}
                      {enq.companyName ? `(${enq.companyName})` : ""}
                    </div>
                    <div className="mt-0.5 text-[0.82rem] font-semibold text-[#C8F03C]">
                      {enq.serviceInterestedIn}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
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
                      className="rounded-full border border-[#2B2B2B] bg-[#0C0C0C] px-3 py-1.5 text-[0.8rem] capitalize text-white"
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
                      className="cursor-pointer rounded-full border border-rose-500/40 px-3 py-1.5 text-[0.8rem] font-semibold text-rose-400"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <div className="mt-2 text-[0.84rem] text-[#9B9B96]">
                  {enq.email} · {enq.phone} ·{" "}
                  {new Date(enq.createdAt).toLocaleString()}
                </div>
                <p className="mt-2.5 text-[0.92rem] text-white">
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
          className="mt-8 grid grid-cols-1 gap-4 rounded-[28px] border border-[#2B2B2B] bg-[#161616] p-6 md:grid-cols-2"
        >
          <h2 className="font-display text-[1.15rem] font-bold text-white md:col-span-2">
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
              <label className="mb-1 block text-[0.8rem] font-semibold text-[#9B9B96]">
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
              className="cursor-pointer rounded-full bg-[#C8F03C] px-6 py-2.5 text-[0.9rem] font-semibold text-[#0C0C0C] hover:bg-[#D9F766]"
            >
              Save Settings
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
