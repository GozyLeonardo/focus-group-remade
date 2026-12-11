import { NextRequest, NextResponse } from "next/server";
import { verifyAdminKey, createAdminSession, clearAdminSession, isAdmin } from "@/lib/admin-auth";

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (!verifyAdminKey(body.key)) {
    return NextResponse.json({ error: "Invalid key." }, { status: 401 });
  }
  await createAdminSession();
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  await clearAdminSession();
  return NextResponse.json({ ok: true });
}

export async function GET() {
  return NextResponse.json({ authed: await isAdmin() });
}
