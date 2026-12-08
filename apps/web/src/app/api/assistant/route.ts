import { NextRequest, NextResponse } from "next/server";
import { generateAssistantReply, type ChatMessage } from "@/lib/ai";

// In-memory rate limit (single self-hosted process). Keyed by IP.
const WINDOW_MS = 5 * 60 * 1000;
const MAX_REQUESTS = 30;
const buckets = new Map<string, { count: number; resetAt: number }>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const b = buckets.get(ip);
  if (!b || now > b.resetAt) {
    buckets.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  b.count += 1;
  if (b.count > MAX_REQUESTS) return true;
  return false;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";

  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  let body: { message?: string; history?: ChatMessage[]; name?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const visitorName = typeof body.name === "string" && body.name.trim().length > 0 && body.name.trim().length < 120 ? body.name.trim() : undefined;

  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (!message) {
    return NextResponse.json({ error: "Message is required." }, { status: 400 });
  }
  if (message.length > 2000) {
    return NextResponse.json({ error: "Message is too long." }, { status: 400 });
  }

  const history = Array.isArray(body.history)
    ? body.history
        .filter(
          (m): m is ChatMessage =>
            !!m &&
            (m.role === "user" || m.role === "model") &&
            typeof m.text === "string",
        )
        .slice(-12)
        .map((m) => ({ role: m.role, text: m.text.slice(0, 2000) }))
    : [];

  try {
    const reply = await generateAssistantReply(message, history, visitorName);
    return NextResponse.json({ reply });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Assistant error.";
    return NextResponse.json({ error: msg }, { status: 503 });
  }
}
