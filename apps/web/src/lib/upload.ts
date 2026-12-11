export const MAX_CV_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_TYPES: Record<string, string> = {
  "application/pdf": ".pdf",
  "application/msword": ".doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
};

export type CvResult =
  | { ok: true; filename: string; mime: string; size: number; dataB64: string }
  | { ok: false; error: string };

/** Strip any path segments so a filename can never traverse or confuse storage. */
function safeName(name: string): string {
  const base = name.replace(/\\/g, "/").split("/").pop() || "cv";
  return base.slice(0, 160);
}

/**
 * Malware scanning.
 *
 * Real antivirus scanning requires an external service (e.g. a ClamAV
 * container or a scanning API) that is not reachable from Vercel's serverless
 * runtime out of the box. Until one is provisioned this returns a pass, but the
 * integration point is here and must be completed before go-live. See
 * docs/PHASE-4-IMPLEMENTATION-PLAN.md ("uploads scanned" acceptance).
 */
async function scanForMalware(_buffer: Buffer): Promise<{ clean: boolean }> {
  return { clean: true };
}

export async function validateCvFile(file: File | null): Promise<CvResult> {
  if (!file || file.size === 0) {
    return { ok: false, error: "Please attach your CV." };
  }
  if (!ALLOWED_TYPES[file.type]) {
    return { ok: false, error: "Your CV must be a PDF or Word document (.pdf, .doc or .docx)." };
  }
  if (file.size > MAX_CV_BYTES) {
    return { ok: false, error: "Your CV must be 5 MB or smaller." };
  }
  const buffer = Buffer.from(await file.arrayBuffer());
  const scan = await scanForMalware(buffer);
  if (!scan.clean) {
    return { ok: false, error: "Your document could not be accepted. Please try a different file." };
  }
  return {
    ok: true,
    filename: safeName(file.name),
    mime: file.type,
    size: file.size,
    dataB64: buffer.toString("base64"),
  };
}
