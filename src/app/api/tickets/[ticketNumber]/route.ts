import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/backend/lib/auth";
import { sendTicketMessageNotification } from "@/backend/lib/mailer";
import {
  addTicketMessage,
  getEnquiryByTicketNumber,
  getSettings,
} from "@/backend/services/store";
import { TicketMessage } from "@/types";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ ticketNumber: string }> }
) {
  const { ticketNumber } = await params;
  const enquiry = await getEnquiryByTicketNumber(ticketNumber);
  if (!enquiry) {
    return NextResponse.json({ error: "Ticket not found." }, { status: 404 });
  }

  return NextResponse.json({
    ticket: {
      ticketNumber: enquiry.ticketNumber || enquiry.id,
      fullName: enquiry.fullName,
      companyName: enquiry.companyName,
      serviceInterestedIn: enquiry.serviceInterestedIn,
      projectDescription: enquiry.projectDescription,
      status: enquiry.status,
      createdAt: enquiry.createdAt,
      messages: enquiry.messages ?? [],
    },
  });
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ ticketNumber: string }> }
) {
  const { ticketNumber } = await params;
  const existing = await getEnquiryByTicketNumber(ticketNumber);
  if (!existing) {
    return NextResponse.json({ error: "Ticket not found." }, { status: 404 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  const text = String(body.text || "").trim();
  if (!text) {
    return NextResponse.json(
      { error: "Message cannot be empty." },
      { status: 400 }
    );
  }

  const authed = await isAdminAuthenticated();
  const isAdminMessage = authed && body.asAdmin === true;

  const message: TicketMessage = {
    id: `msg-${Date.now()}`,
    sender: isAdminMessage ? "admin" : "client",
    senderName: isAdminMessage
      ? "Gentrix Team"
      : String(body.senderName || existing.fullName).trim() || existing.fullName,
    text,
    createdAt: new Date().toISOString(),
  };

  const updated = await addTicketMessage(ticketNumber, message);
  if (!updated) {
    return NextResponse.json({ error: "Ticket not found." }, { status: 404 });
  }

  const resolvedTicketNumber = existing.ticketNumber || existing.id;
  if (isAdminMessage) {
    await sendTicketMessageNotification({
      to: existing.email,
      recipientName: existing.fullName,
      senderLabel: "Gentrix Team",
      ticketNumber: resolvedTicketNumber,
      serviceInterestedIn: existing.serviceInterestedIn,
      messageText: text,
    });
  } else {
    const settings = await getSettings();
    const adminEmail =
      settings.company.email?.trim() || "amardiparyan.786@gmail.com";
    await sendTicketMessageNotification({
      to: adminEmail,
      replyTo: existing.email,
      recipientName: "Gentrix Team",
      senderLabel: `${message.senderName} (Client)`,
      ticketNumber: resolvedTicketNumber,
      serviceInterestedIn: existing.serviceInterestedIn,
      messageText: text,
    });
  }

  return NextResponse.json({
    ok: true,
    message,
    messages: updated.messages ?? [],
  });
}
