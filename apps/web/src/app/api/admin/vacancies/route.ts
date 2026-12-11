import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { vacancies } from "@/data/careers";
import { screeningFor } from "@/data/screening";
import { sql, dbReady } from "@/lib/db";

/** Admin: merged vacancy list (code defaults + datastore overrides). */
export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }

  const rows: { slug: string; screening: unknown; active: boolean }[] = dbReady()
    ? ((await sql()`
          select slug, screening, active from recruitment_vacancies
        `) as {
        slug: string;
        screening: unknown;
        active: boolean;
      }[])
    : [];

  const bySlug = new Map(rows.map((r) => [r.slug, r]));

  const list = vacancies.map((v) => {
    const override = bySlug.get(v.slug);
    return {
      slug: v.slug,
      title: v.title,
      unit: v.unit,
      location: v.location,
      type: v.type,
      level: v.level,
      qualification: v.qualification,
      summary: v.summary,
      screening: override?.screening ?? screeningFor(v.slug) ?? {},
      active: override ? override.active : true,
    };
  });

  return NextResponse.json({ vacancies: list });
}
