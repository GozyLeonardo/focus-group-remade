import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { sql, dbReady, notConfigured } from "@/lib/db";
import { logAudit } from "@/lib/recruitment";

/** Admin: download an application's CV. */
export async function GET(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }
  if (!dbReady()) return notConfigured();
  const db = sql();

  const { id } = await ctx.params;
  const rows = await db.query(
    `select cv_data_b64, cv_filename, cv_mime from recruitment_applications where id = $1`,
    [id],
  );
  if (!rows.length || !rows[0].cv_data_b64) {
    return NextResponse.json({ error: "CV not found." }, { status: 404 });
  }
  await logAudit("admin", "download-cv", id, {});

  const data = Buffer.from(rows[0].cv_data_b64 as string, "base64");
  const filename = (rows[0].cv_filename as string) || "cv";
  return new NextResponse(new Uint8Array(data), {
    headers: {
      "content-type": (rows[0].cv_mime as string) || "application/octet-stream",
      "content-disposition": `attachment; filename="${filename.replace(/"/g, "")}"`,
    },
  });
}
