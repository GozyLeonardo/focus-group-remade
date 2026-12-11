import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "fg_admin_sid";
const TTL_SECONDS = 60 * 60 * 12; // 12 hours

function secret(): string {
  const s = process.env.ADMIN_KEY;
  if (!s) throw new Error("ADMIN_KEY is not configured.");
  return s;
}

function sign(payload: string): string {
  return createHmac("sha256", secret()).update(payload).digest("hex");
}

/** Sets the admin session cookie after a successful key check. */
export async function createAdminSession() {
  const exp = Math.floor(Date.now() / 1000) + TTL_SECONDS;
  const value = `${exp}.${sign(String(exp))}`;
  const store = await cookies();
  store.set(COOKIE, value, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: TTL_SECONDS,
  });
}

export async function clearAdminSession() {
  const store = await cookies();
  store.delete(COOKIE);
}

/** Returns true if the request carries a valid admin session. */
export async function isAdmin(): Promise<boolean> {
  try {
    const store = await cookies();
    const value = store.get(COOKIE)?.value;
    if (!value) return false;
    const [exp, sig] = value.split(".");
    if (!exp || !sig) return false;
    const expected = sign(exp);
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
    return Number(exp) > Date.now() / 1000;
  } catch {
    return false;
  }
}

export function verifyAdminKey(candidate: unknown): boolean {
  if (typeof candidate !== "string" || candidate.length < 8) return false;
  const a = Buffer.from(candidate);
  const b = Buffer.from(secret());
  return a.length === b.length && timingSafeEqual(a, b);
}
