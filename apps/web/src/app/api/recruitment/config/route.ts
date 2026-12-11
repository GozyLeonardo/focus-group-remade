import { NextRequest, NextResponse } from "next/server";
import { vacancies } from "@/data/careers";
import { effectiveScreening } from "@/lib/recruitment";

/** Public: live screening configuration for a vacancy (questions + labels only). */
export async function GET(req: NextRequest) {
  const slug = new URL(req.url).searchParams.get("slug") || "";
  if (!vacancies.some((v) => v.slug === slug)) {
    return NextResponse.json({ error: "Unknown role." }, { status: 404 });
  }
  const config = await effectiveScreening(slug);
  if (!config) {
    return NextResponse.json({ error: "Not accepting applications." }, { status: 404 });
  }
  return NextResponse.json({
    slug,
    config: {
      degreeRequired: config.degreeRequired,
      degreeLabel: config.degreeLabel,
      minExperienceYears: config.minExperienceYears,
      location: config.location,
      extra: config.extra,
    },
  });
}
