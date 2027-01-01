interface TicketEmailInput {
  to: string;
  fullName: string;
  ticketNumber: string;
  serviceInterestedIn: string;
  projectDescription?: string;
}

export async function sendTicketConfirmationEmail({
  to,
  fullName,
  ticketNumber,
  serviceInterestedIn,
  projectDescription,
}: TicketEmailInput): Promise<{ sent: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { sent: false, reason: "RESEND_API_KEY not configured" };
  }

  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Gentrix Global Technologies <onboarding@resend.dev>";

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";
  const ticketUrl = `${siteUrl.replace(/\/$/, "")}/tickets/${ticketNumber}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `Your Project Ticket ${ticketNumber} — Gentrix Global Technologies`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #0C0C0C;">
            <h2 style="margin-bottom: 8px;">Thank you, ${fullName}!</h2>
            <p style="color: #5B5B55; line-height: 1.5;">
              We have received your project enquiry for <strong>${serviceInterestedIn}</strong>.
            </p>
            <div style="background: #F2EFE6; border: 1px solid #CFCAB9; border-radius: 12px; padding: 16px; margin: 20px 0;">
              <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #5B5B55;">Your Ticket Number</div>
              <div style="font-size: 24px; font-weight: bold; margin-top: 4px; color: #0C0C0C;">${ticketNumber}</div>
              ${
                projectDescription
                  ? `<div style="margin-top: 12px; padding-top: 12px; border-top: 1px solid #CFCAB9; font-size: 14px; color: #3F3F3A; white-space: pre-wrap;">${projectDescription}</div>`
                  : ""
              }
            </div>
            <p style="color: #5B5B55; line-height: 1.5;">
              Use this ticket number anytime in the <strong>View Ticket</strong> section on our website to track updates and chat directly with our team:
            </p>
            <p style="margin-top: 16px;">
              <a href="${ticketUrl}" style="display: inline-block; background: #0C0C0C; color: #C8F03C; text-decoration: none; padding: 10px 20px; border-radius: 999px; font-weight: bold;">
                Open Ticket Chat →
              </a>
            </p>
          </div>
        `,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.warn("[Mailer] Failed to send ticket email:", errText);
      return { sent: false, reason: "Provider rejected email" };
    }
    return { sent: true };
  } catch (err) {
    console.warn("[Mailer] Error sending ticket email:", err);
    return { sent: false, reason: "Network error" };
  }
}

interface AdminNotificationInput {
  to?: string;
  ticketNumber: string;
  fullName: string;
  clientEmail: string;
  phone: string;
  companyName?: string;
  serviceInterestedIn: string;
  projectDescription: string;
}

export async function sendAdminEnquiryNotification({
  to,
  ticketNumber,
  fullName,
  clientEmail,
  phone,
  companyName,
  serviceInterestedIn,
  projectDescription,
}: AdminNotificationInput): Promise<{ sent: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { sent: false, reason: "RESEND_API_KEY not configured" };
  }

  const adminEmail =
    to?.trim() ||
    process.env.ADMIN_NOTIFICATION_EMAIL?.trim() ||
    "amardiparyan.786@gmail.com";

  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Gentrix Global Technologies <onboarding@resend.dev>";

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";
  const ticketUrl = `${siteUrl.replace(/\/$/, "")}/tickets/${ticketNumber}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [adminEmail],
        reply_to: clientEmail,
        subject: `New Project Consultation [${ticketNumber}] — ${fullName}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #0C0C0C;">
            <h2 style="margin-bottom: 8px;">New Project Consultation Request</h2>
            <p style="color: #5B5B55; margin-top: 0;">Ticket: <strong>${ticketNumber}</strong></p>
            <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
              <tr><td style="padding: 6px 0; color: #5B5B55;"><strong>Client:</strong></td><td style="padding: 6px 0;">${fullName}${companyName ? ` (${companyName})` : ""}</td></tr>
              <tr><td style="padding: 6px 0; color: #5B5B55;"><strong>Email:</strong></td><td style="padding: 6px 0;">${clientEmail}</td></tr>
              <tr><td style="padding: 6px 0; color: #5B5B55;"><strong>Phone:</strong></td><td style="padding: 6px 0;">${phone}</td></tr>
              <tr><td style="padding: 6px 0; color: #5B5B55;"><strong>Service:</strong></td><td style="padding: 6px 0;">${serviceInterestedIn}</td></tr>
            </table>
            <div style="background: #F2EFE6; border: 1px solid #CFCAB9; border-radius: 12px; padding: 14px; margin: 16px 0;">
              <div style="font-size: 12px; text-transform: uppercase; color: #5B5B55; margin-bottom: 6px;">Project Requirements</div>
              <div style="white-space: pre-wrap; line-height: 1.5;">${projectDescription}</div>
            </div>
            <p style="margin-top: 16px;">
              <a href="${ticketUrl}" style="display: inline-block; background: #0C0C0C; color: #C8F03C; text-decoration: none; padding: 10px 20px; border-radius: 999px; font-weight: bold;">
                Open Ticket &amp; Reply →
              </a>
            </p>
          </div>
        `,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.warn("[Mailer] Failed to send admin notification:", errText);
      return { sent: false, reason: "Provider rejected email" };
    }
    return { sent: true };
  } catch (err) {
    console.warn("[Mailer] Error sending admin notification:", err);
    return { sent: false, reason: "Network error" };
  }
}

interface TicketMessageNotificationInput {
  to: string;
  replyTo?: string;
  recipientName: string;
  senderLabel: string;
  ticketNumber: string;
  serviceInterestedIn: string;
  messageText: string;
}

export async function sendTicketMessageNotification({
  to,
  replyTo,
  recipientName,
  senderLabel,
  ticketNumber,
  serviceInterestedIn,
  messageText,
}: TicketMessageNotificationInput): Promise<{ sent: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { sent: false, reason: "RESEND_API_KEY not configured" };
  }

  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Gentrix Global Technologies <onboarding@resend.dev>";

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";
  const ticketUrl = `${siteUrl.replace(/\/$/, "")}/tickets/${ticketNumber}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        ...(replyTo ? { reply_to: replyTo } : {}),
        subject: `New Message on Ticket ${ticketNumber} — ${serviceInterestedIn}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 580px; margin: 0 auto; color: #0C0C0C;">
            <p style="color: #5B5B55;">Hi ${recipientName},</p>
            <h2 style="margin: 6px 0 12px;">New message from ${senderLabel}</h2>
            <p style="color: #5B5B55; margin: 0 0 12px;">
              Ticket: <strong>${ticketNumber}</strong> · ${serviceInterestedIn}
            </p>
            <div style="background: #F2EFE6; border: 1px solid #CFCAB9; border-radius: 12px; padding: 14px; margin: 16px 0; white-space: pre-wrap; line-height: 1.5;">
              ${messageText}
            </div>
            <p style="margin-top: 16px;">
              <a href="${ticketUrl}" style="display: inline-block; background: #0C0C0C; color: #C8F03C; text-decoration: none; padding: 10px 20px; border-radius: 999px; font-weight: bold;">
                Open Ticket &amp; Reply →
              </a>
            </p>
          </div>
        `,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.warn("[Mailer] Failed to send chat notification:", errText);
      return { sent: false, reason: "Provider rejected email" };
    }
    return { sent: true };
  } catch (err) {
    console.warn("[Mailer] Error sending chat notification:", err);
    return { sent: false, reason: "Network error" };
  }
}
