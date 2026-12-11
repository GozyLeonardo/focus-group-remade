import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { vacancies } from "@/data/careers";
import { screeningFor } from "@/data/screening";
import { sql, dbReady, notConfigured } from "@/lib/db";
import { logAudit } from "@/lib/recruitment";

/** Admin: update screening rules and vacancy fields for an existing role. */
export async function PATCH(req: NextRequest, ctx: { params: Promise<{ slug: string }> }) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }
  if (!dbReady()) return notConfigured();
  const db = sql();

  const { slug } = await ctx.params;
  if (!vacancies.some((v) => v.slug === slug)) {
    return NextResponse.json({ error: "Unknown role." }, { status: 404 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const screening =
    body.screening && typeof body.screening === "object" ? (body.screening as object) : screeningFor(slug);
  const active = typeof body.active === "boolean" ? body.active : true;

  await db.query(
    `insert into recruitment_vacancies (slug, screening, active)
     values ($1, $2, $3)
     on conflict (slug) do update
       set screening = excluded.screening, active = excluded.active, updated_at = now()`,
    [slug, JSON.stringify(screening), active],
  );

  await logAudit("admin", "update-vacancy", slug, { active, screening });

  return NextResponse.json({ ok: true });
}
