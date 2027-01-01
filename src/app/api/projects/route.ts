import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/backend/lib/auth";
import { deleteProject, getProjects, saveProject } from "@/backend/services/store";
import { ProjectItem } from "@/types";

export async function GET() {
  const authed = await isAdminAuthenticated();
  const projects = await getProjects(!authed);
  return NextResponse.json({ projects });
}

export async function POST(req: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const title = String(body.title || "").trim();
    if (!title) {
      return NextResponse.json(
        { error: "Project title is required." },
        { status: 400 }
      );
    }

    const id = body.id ? String(body.id) : `proj-${Date.now()}`;
    const slug =
      String(body.slug || "").trim() ||
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const project: ProjectItem = {
      id,
      slug,
      title,
      shortDescription: String(body.shortDescription || "").trim(),
      overview: String(body.overview || body.shortDescription || "").trim(),
      servicesUsed: Array.isArray(body.servicesUsed)
        ? body.servicesUsed.map(String)
        : ["Software Development"],
      industries: Array.isArray(body.industries)
        ? body.industries.map(String)
        : [],
      thumbnailUrl: body.thumbnailUrl ? String(body.thumbnailUrl).trim() : undefined,
      liveUrl: body.liveUrl ? String(body.liveUrl).trim() : undefined,
      images: Array.isArray(body.images) ? body.images.map(String) : [],
      status: body.status || "In Progress",
      expectedCompletionDate:
        body.expectedCompletionDate || new Date(Date.now() + 7 * 86_400_000).toISOString(),
      timeline: Array.isArray(body.timeline) ? body.timeline : [],
      published: Boolean(body.published),
      createdAt: body.createdAt || new Date().toISOString(),
    };

    const saved = await saveProject(project);
    return NextResponse.json({ project: saved });
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Project id required" }, { status: 400 });
  }
  await deleteProject(id);
  return NextResponse.json({ ok: true });
}
