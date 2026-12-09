"use client";

import React, { useEffect, useState } from "react";
import {
  EnquiryItem,
  ProjectItem,
  ProjectStatus,
  ReviewItem,
  SiteSettings,
} from "@/lib/types";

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
  const [tab, setTab] = useState<"projects" | "reviews" | "enquiries" | "settings">(
    "projects"
  );

  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [notice, setNotice] = useState("");

  // New project form
  const [newProj, setNewProj] = useState(() => ({
    title: "",
    shortDescription: "",
    status: "In Progress" as ProjectStatus,
    expectedCompletionDate: getDefaultDueDate(),
    published: true,
  }));

  // New review form
  const [newReview, setNewReview] = useState({
    customerName: "",
    projectId: "",
    rating: 5,
    reviewText: "",
    status: "approved" as "pending" | "approved" | "rejected",
  });

  const loadAll = async () => {
    const [pRes, rRes, eRes, sRes] = await Promise.all([
      fetch("/api/projects"),
      fetch("/api/reviews"),
      fetch("/api/enquiries"),
      fetch("/api/settings"),
    ]);
    if (pRes.ok) setProjects((await pRes.json()).projects || []);
    if (rRes.ok) setReviews((await rRes.json()).reviews || []);
    if (eRes.ok) setEnquiries((await eRes.json()).enquiries || []);
    if (sRes.ok) setSettings((await sRes.json()).settings || null);
  };

  useEffect(() => {
    if (!authed) return;
    let active = true;
    (async () => {
      const [pRes, rRes, eRes, sRes] = await Promise.all([
        fetch("/api/projects"),
        fetch("/api/reviews"),
        fetch("/api/enquiries"),
        fetch("/api/settings"),
      ]);
      if (!active) return;
      if (pRes.ok) setProjects((await pRes.json()).projects || []);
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
        status: "In Progress",
        expectedCompletionDate: new Date(Date.now() + 10 * 86_400_000)
          .toISOString()
          .slice(0, 16),
        published: true,
      });
      setNotice("Project saved.");
      loadAll();
    }
  };

  const updateProject = async (project: ProjectItem) => {
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(project),
    });
    if (res.ok) {
      setNotice(`Updated "${project.title}".`);
      loadAll();
    }
  };

  const removeProject = async (id: string) => {
    await fetch(`/api/projects?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    setNotice("Project deleted.");
    loadAll();
  };

  const createReview = async (e: React.FormEvent) => {
    e.preventDefault();
    const proj = projects.find((p) => p.id === newReview.projectId);
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...newReview,
        projectName: proj ? proj.title : "Zentrix Project",
      }),
    });
    if (res.ok) {
      setNewReview({
        customerName: "",
        projectId: "",
        rating: 5,
        reviewText: "",
        status: "approved",
      });
      setNotice("Review saved.");
      loadAll();
    }
  };

  const updateReviewStatus = async (
    review: ReviewItem,
    status: ReviewItem["status"]
  ) => {
    await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...review, status }),
    });
    setNotice(`Review marked ${status}.`);
    loadAll();
  };

  const removeReview = async (id: string) => {
    await fetch(`/api/reviews?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    setNotice("Review deleted.");
    loadAll();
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
      setNotice("Site settings updated.");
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
        <div className="mt-4 rounded-xl border border-[var(--blue)] bg-[var(--card)] px-4 py-2.5 text-[0.88rem] text-[var(--cyan)]">
          {notice}
        </div>
      )}

      {/* Tabs */}
      <div className="mt-7 flex flex-wrap gap-2 border-b border-[var(--line)] pb-3">
        {(["projects", "reviews", "enquiries", "settings"] as const).map(
          (t) => (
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
                <div className="min-w-[240px] flex-1">
                  <div className="font-bold text-[var(--text)]">{p.title}</div>
                  <div className="text-[0.84rem] text-[var(--mute)]">
                    Due:{" "}
                    {new Date(p.expectedCompletionDate).toLocaleString()}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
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
        <div className="mt-8 space-y-8">
          <form
            onSubmit={createReview}
            className="grid grid-cols-1 gap-4 rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-6 md:grid-cols-2"
          >
            <h2 className="text-[1.15rem] font-bold text-[var(--text)] md:col-span-2">
              Add Verified Customer Review
            </h2>
            <input
              type="text"
              required
              placeholder="Customer / Approved Display Name"
              value={newReview.customerName}
              onChange={(e) =>
                setNewReview({ ...newReview, customerName: e.target.value })
              }
              className="rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-2.5 text-[0.9rem] text-[var(--text)]"
            />
            <select
              value={newReview.projectId}
              onChange={(e) =>
                setNewReview({ ...newReview, projectId: e.target.value })
              }
              className="rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-2.5 text-[0.9rem] text-[var(--text)]"
            >
              <option value="">Select associated project</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
            <textarea
              required
              rows={3}
              placeholder="Genuine customer review text"
              value={newReview.reviewText}
              onChange={(e) =>
                setNewReview({ ...newReview, reviewText: e.target.value })
              }
              className="rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-4 py-2.5 text-[0.9rem] text-[var(--text)] md:col-span-2"
            />
            <div className="flex items-center gap-3">
              <label className="text-[0.86rem] text-[var(--mute)]">Rating:</label>
              <select
                value={newReview.rating}
                onChange={(e) =>
                  setNewReview({ ...newReview, rating: Number(e.target.value) })
                }
                className="rounded-xl border border-[var(--line)] bg-[var(--bg2)] px-3 py-2 text-[0.9rem] text-[var(--text)]"
              >
                {[5, 4, 3, 2, 1].map((r) => (
                  <option key={r} value={r}>
                    {r} Stars
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="btn-primary cursor-pointer rounded-xl px-5 py-2.5 text-[0.9rem] font-semibold md:justify-self-end"
            >
              Save Review
            </button>
          </form>

          {reviews.length === 0 ? (
            <p className="text-[var(--mute)]">No reviews stored yet.</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5"
                >
                  <div className="max-w-xl">
                    <div className="font-bold text-[var(--text)]">
                      {rev.customerName} — {rev.rating}/5 ★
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
              ["Projects Delivered", "projectsDelivered"],
              ["Industries Served", "industriesServed"],
              ["Client Satisfaction", "clientSatisfaction"],
              ["Years of Experience", "yearsOfExperience"],
            ] as const
          ).map(([label, key]) => (
            <div key={key}>
              <label className="mb-1 block text-[0.82rem] font-semibold text-[var(--mute)]">
                {label}
              </label>
              <input
                type="text"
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
              ["Mission", "mission"],
              ["Vision", "vision"],
              ["Official Email", "email"],
              ["Phone Number", "phone"],
              ["Business Address", "address"],
            ] as const
          ).map(([label, key]) => (
            <div key={key} className={key === "address" ? "md:col-span-2" : ""}>
              <label className="mb-1 block text-[0.82rem] font-semibold text-[var(--mute)]">
                {label}
              </label>
              <input
                type="text"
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
