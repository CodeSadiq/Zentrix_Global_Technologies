interface TicketEmailInput {
  to: string;
  fullName: string;
  ticketNumber: string;
  serviceInterestedIn: string;
}

export async function sendTicketConfirmationEmail({
  to,
  fullName,
  ticketNumber,
  serviceInterestedIn,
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
