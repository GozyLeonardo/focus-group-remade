export type SendResult = { sent: boolean; reason: "sent" | "not-configured" | "error" };

/**
 * Transactional email via Resend (api.resend.com). No SDK dependency — a plain
 * fetch is enough. When RESEND_API_KEY is absent (not yet provisioned) the call
 * degrades gracefully: the application is still stored and the candidate sees
 * the on-screen confirmation, but no email is dispatched.
 */
export async function sendEmail(opts: {
  to: string;
  subject: string;
  text: string;
}): Promise<SendResult> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn("[mail] RESEND_API_KEY not configured; email not sent:", opts.subject);
    return { sent: false, reason: "not-configured" };
  }
  const from = process.env.FROM_EMAIL || "Focus Group Limited <recruitment@focusgroupng.com>";
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify({ from, to: [opts.to], subject: opts.subject, text: opts.text }),
    });
    if (!res.ok) {
      console.error("[mail] Resend error", res.status, await res.text().catch(() => ""));
      return { sent: false, reason: "error" };
    }
    return { sent: true, reason: "sent" };
  } catch (err) {
    console.error("[mail] send failed:", err);
    return { sent: false, reason: "error" };
  }
}
