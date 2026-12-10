import { NextRequest, NextResponse } from "next/server";
import { writeEnquiryToAirtable } from "@/lib/airtable";

const CATEGORIES = ["General", "Project", "Partnership", "Support", "Newsletter", "Product"];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const category = typeof body.category === "string" ? body.category.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const consent = body.consent === true;

  if (!name || name.length < 2 || name.length > 120) {
    return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  }
  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!CATEGORIES.includes(category)) {
    return NextResponse.json({ error: "Please choose a valid enquiry type." }, { status: 400 });
  }
  if (message.length > 2000) {
    return NextResponse.json({ error: "Your message is too long." }, { status: 400 });
  }
  if (!consent) {
    return NextResponse.json({ error: "Please confirm you agree to be contacted." }, { status: 400 });
  }

  try {
    await writeEnquiryToAirtable({ name, email, category, message, consent });
    return NextResponse.json({ ok: true });
  } catch (err) {
    // The write is not durable yet (no queue store), so never fail silently:
    // return a fallback that carries the visitor's own words into an email.
    console.error("[enquiry] Airtable write failed after retries:", err);
    const subject = `Website enquiry — ${category}`;
    const bodyText = `Name: ${name}\nEmail: ${email}\nType: ${category}\n\n${message}`;
    const fallback = `mailto:info@focusgroupng.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
    return NextResponse.json(
      {
        error:
          "We could not submit your enquiry automatically. Nothing has been sent yet — use the email link below and your message will be kept.",
        fallback,
      },
      { status: 503 },
    );
  }
}
