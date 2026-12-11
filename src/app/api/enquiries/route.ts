import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/backend/lib/auth";
import { getEnquiries, saveEnquiry } from "@/backend/services/store";
import { EnquiryItem } from "@/types";

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const enquiries = await getEnquiries();
  return NextResponse.json({ enquiries });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Honeypot spam trap
    if (body.website && String(body.website).trim() !== "") {
      return NextResponse.json({ ok: true });
    }

    const fullName = String(body.fullName || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const companyName = String(body.companyName || "").trim();
    const serviceInterestedIn = String(body.serviceInterestedIn || "").trim();
    const projectDescription = String(body.projectDescription || "").trim();

    if (!fullName || !email || !phone || !serviceInterestedIn || !projectDescription) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const enquiry: EnquiryItem = {
      id: `enq-${Date.now()}`,
      fullName,
      email,
      phone,
      companyName: companyName || undefined,
      serviceInterestedIn,
      projectDescription,
      createdAt: new Date().toISOString(),
      status: "new",
    };

    await saveEnquiry(enquiry);
    return NextResponse.json({ ok: true, id: enquiry.id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
