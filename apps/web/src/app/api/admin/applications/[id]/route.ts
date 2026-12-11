import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { sql, dbReady, notConfigured } from "@/lib/db";
import { logAudit } from "@/lib/recruitment";

/** Admin: fetch one application's details (metadata only, no CV bytes). */
export async function GET(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }
  if (!dbReady()) return notConfigured();
  const db = sql();

  const { id } = await ctx.params;
  const rows = await db.query(
    `select id, vacancy_slug, full_name, email, phone, location, degree_held, experience_years,
            extra_answers, screening_result, status, created_at,
            cv_filename, cv_mime, cv_size_bytes, (cv_data_b64 is not null) as has_cv
       from recruitment_applications where id = $1`,
    [id],
  );
  if (!rows.length) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }
  return NextResponse.json({ application: rows[0] });
}

/** Admin: delete an application and its CV (retention / deletion control). */
export async function DELETE(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }
  if (!dbReady()) return notConfigured();
  const db = sql();

  const { id } = await ctx.params;
  await db`delete from recruitment_applications where id = ${id}`;
  await logAudit("admin", "delete-application", id, {});
  return NextResponse.json({ ok: true });
}
