import { neon } from "@neondatabase/serverless";

/**
 * Recruitment datastore (Neon Postgres).
 *
 * The connection string is read lazily from `DATABASE_URL` so the static build
 * (which never queries the database) succeeds before the key is provisioned.
 * Every request-time entrypoint must call `requireSql()` and translate the
 * "not configured" case into a clear 503 rather than crashing.
 */
export function databaseUrl(): string | undefined {
  return process.env.DATABASE_URL;
}

export function dbReady(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

export function sql() {
  const url = databaseUrl();
  if (!url) {
    throw new Error("Recruitment datastore is not configured (DATABASE_URL missing).");
  }
  return neon(url);
}

/** Uniform shape for all recruitment API errors. */
export function notConfigured() {
  return new Response(
    JSON.stringify({
      error: "The recruitment system is not yet configured. Please try again shortly.",
    }),
    { status: 503, headers: { "content-type": "application/json" } },
  );
}
