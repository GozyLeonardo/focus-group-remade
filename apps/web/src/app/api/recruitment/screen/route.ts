import { NextRequest, NextResponse } from "next/server";
import { vacancies } from "@/data/careers";
import { evaluate, type ScreeningAnswers } from "@/lib/screening";
import { effectiveScreening, logAudit } from "@/lib/recruitment";

/**
 * Eligibility screen. Stateless and privacy-preserving: nothing about the
 * candidate is persisted here — only the outcome (per role) is audited.
 */
export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const slug = typeof body.slug === "string" ? body.slug.trim() : "";
  if (!vacancies.some((v) => v.slug === slug)) {
    return NextResponse.json({ error: "Unknown role." }, { status: 400 });
  }

  const config = await effectiveScreening(slug);
  if (!config) {
    return NextResponse.json({ error: "This role is not currently accepting applications." }, { status: 400 });
  }

  const raw = (body.answers ?? {}) as Record<string, unknown>;
  const answers: ScreeningAnswers = {
    degree: raw.degree === true,
    experienceYears: Number.isFinite(Number(raw.experienceYears)) ? Number(raw.experienceYears) : 0,
    locationOk: raw.locationOk === true,
    extra:
      raw.extra && typeof raw.extra === "object" && !Array.isArray(raw.extra)
        ? (raw.extra as Record<string, boolean>)
        : {},
  };

  const result = evaluate(config, answers);
  await logAudit("candidate", "screen", slug, { eligible: result.eligible });

  return NextResponse.json(result);
}
