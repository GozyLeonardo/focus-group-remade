import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { sql, dbReady, notConfigured } from "@/lib/db";

/** Admin: list applications (no CV contents or IP hashes in the list). */
export async function GET(req: NextRequest) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }
  if (!dbReady()) return notConfigured();
  const db = sql();

  const sp = new URL(req.url).searchParams;
  const limit = Math.min(Math.max(Number(sp.get("limit")) || 50, 1), 200);
  const offset = Math.max(Number(sp.get("offset")) || 0, 0);

  const rows = await db.query(
    `select id, vacancy_slug, full_name, email, phone, location, experience_years, status,
            created_at, cv_filename, cv_size_bytes,
            (cv_data_b64 is not null) as has_cv
       from recruitment_applications
      order by created_at desc
      limit $1 offset $2`,
    [limit, offset],
  );
  const [{ count }] = await db`select count(*)::int as count from recruitment_applications`;

  return NextResponse.json({ applications: rows, total: count });
}
