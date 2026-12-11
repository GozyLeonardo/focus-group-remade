import { createHash } from "node:crypto";
import { screeningFor, type ScreeningConfig } from "@/data/screening";
import { sql, dbReady } from "@/lib/db";

/**
 * Resolve the screening rules that actually apply to a vacancy: the
 * admin-editable value stored in the datastore, falling back to the
 * code-defined defaults transcribed from the recruitment profiles.
 */
export async function effectiveScreening(slug: string): Promise<ScreeningConfig | undefined> {
  const code = screeningFor(slug);
  if (!code) return undefined;
  if (!dbReady()) return code;
  try {
    const db = sql();
    const rows = await db`select screening from recruitment_vacancies where slug = ${slug}`;
    const row = rows[0] as { screening?: Partial<ScreeningConfig> } | undefined;
    if (row?.screening && typeof row.screening === "object" && Object.keys(row.screening).length) {
      return { ...code, ...row.screening };
    }
  } catch (err) {
    console.error("[recruitment] effectiveScreening read failed:", err);
  }
  return code;
}

/** Record an administrative action. Never fails the caller. */
export async function logAudit(actor: string, action: string, target: string, detail: unknown = {}) {
  if (!dbReady()) return;
  try {
    const db = sql();
    await db.query(
      `insert into recruitment_audit (actor, action, target, detail) values ($1,$2,$3,$4)`,
      [actor, action, target, JSON.stringify(detail)],
    );
  } catch (err) {
    console.error("[recruitment] audit write failed:", err);
  }
}

/** One-way hash of the client IP so raw addresses are never stored. */
export function clientIpHash(req: Request): string | null {
  const fwd = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip");
  const ip = fwd ? fwd.split(",")[0].trim() : "";
  if (!ip) return null;
  return createHash("sha256").update(ip).digest("hex");
}
