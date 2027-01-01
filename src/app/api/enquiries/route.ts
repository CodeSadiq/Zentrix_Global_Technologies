import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/backend/lib/auth";
import {
  sendAdminEnquiryNotification,
  sendTicketConfirmationEmail,
} from "@/backend/lib/mailer";
import {
  deleteEnquiry,
  getEnquiries,
  getSettings,
  saveEnquiry,
  updateEnquiryStatus,
} from "@/backend/services/store";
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
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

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

  const now = new Date().toISOString();
  const ticketNumber = `GTX-${Math.floor(100000 + Math.random() * 900000)}`;

  const enquiry: EnquiryItem = {
    id: `enq-${Date.now()}`,
    ticketNumber,
    fullName,
    email,
    phone,
    companyName: companyName || undefined,
    serviceInterestedIn,
    projectDescription,
    createdAt: now,
    status: "new",
    messages: [
      {
        id: `msg-${Date.now()}`,
        sender: "client",
        senderName: fullName,
        text: projectDescription,
        createdAt: now,
      },
    ],
  };

  try {
    await saveEnquiry(enquiry);
    const settings = await getSettings();
    const adminEmail =
      settings.company.email?.trim() || "amardiparyan.786@gmail.com";

    const [emailResult] = await Promise.all([
      sendTicketConfirmationEmail({
        to: email,
        fullName,
        ticketNumber,
        serviceInterestedIn,
        projectDescription,
      }),
      sendAdminEnquiryNotification({
        to: adminEmail,
        ticketNumber,
        fullName,
        clientEmail: email,
        phone,
        companyName: companyName || undefined,
        serviceInterestedIn,
        projectDescription,
      }),
    ]);

    return NextResponse.json(
      {
        ok: true,
        id: enquiry.id,
        ticketNumber,
        emailSent: emailResult.sent,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[Enquiries] Failed to save enquiry:", error);
    return NextResponse.json(
      { error: "Unable to save your enquiry right now. Please try again." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const id = String(body.id || "").trim();
    const status = String(body.status || "").trim() as EnquiryItem["status"];
    if (!id || !["new", "reviewed", "contacted"].includes(status)) {
      return NextResponse.json(
        { error: "Valid enquiry id and status are required." },
        { status: 400 }
      );
    }

    const updated = await updateEnquiryStatus(id, status);
    if (!updated) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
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
    return NextResponse.json({ error: "Enquiry id required." }, { status: 400 });
  }
  await deleteEnquiry(id);
  return NextResponse.json({ ok: true });
}
