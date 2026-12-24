import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/backend/lib/auth";
import { deleteService, getServices, saveService } from "@/backend/services/store";
import { ServiceItem } from "@/types";

const ALLOWED_ICONS = new Set<ServiceItem["iconName"]>([
  "MonitorCode",
  "Cpu",
  "Home",
  "Cloud",
  "BarChart3",
  "ShieldCheck",
]);

function parseList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((v) => String(v).trim()).filter(Boolean);
  }
  if (typeof value === "string") {
    return value
      .split(",")
      .map((v) => v.trim())
      .filter(Boolean);
  }
  return [];
}

export async function GET() {
  const services = await getServices();
  return NextResponse.json({ services });
}

export async function POST(req: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    if (!name) {
      return NextResponse.json(
        { error: "Service name is required." },
        { status: 400 }
      );
    }

    const slug =
      String(body.slug || "").trim() ||
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const shortDesc = String(body.shortDesc || "").trim();
    const fullDesc = String(body.fullDesc || shortDesc).trim();
    const iconName = ALLOWED_ICONS.has(body.iconName)
      ? (body.iconName as ServiceItem["iconName"])
      : "MonitorCode";

    const service: ServiceItem = {
      slug,
      name,
      shortDesc,
      fullDesc,
      iconName,
      subServices: parseList(body.subServices),
      deliverables: parseList(body.deliverables),
    };

    const saved = await saveService(service);
    return NextResponse.json({ service: saved });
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
  const slug = searchParams.get("slug");
  if (!slug) {
    return NextResponse.json({ error: "Service slug required" }, { status: 400 });
  }
  await deleteService(slug);
  return NextResponse.json({ ok: true });
}
