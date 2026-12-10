import https from "node:https";

const HOSTNAME = "api.airtable.com";

function postJson(apiKey: string, path: string, body: string, timeoutMs: number): Promise<{ status: number; data: string }> {
  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: HOSTNAME,
        path,
        method: "POST",
        family: 4,
        timeout: timeoutMs,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
          "Content-Length": Buffer.byteLength(body),
        },
      },
      (res) => {
        let data = "";
        res.on("data", (c) => (data += c));
        res.on("end", () => resolve({ status: res.statusCode ?? 0, data }));
      },
    );
    req.on("timeout", () => req.destroy(new Error("timed out")));
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

export type EnquiryFields = {
  name: string;
  email: string;
  category: string;
  message: string;
  consent: boolean;
};

/**
 * Write a website enquiry to the Airtable LEADS table.
 * The LEADS table only has Email / Tool / Source / Captured fields (the token
 * cannot create fields), so name and message are carried in Source as free text
 * until a dedicated Name/Message field is added by the owner.
 */
export async function writeEnquiryToAirtable(f: EnquiryFields): Promise<void> {
  const token = process.env.AIRTABLE_TOKEN;
  const base = process.env.AIRTABLE_BASE_ID;
  const table = process.env.AIRTABLE_LEADS_TABLE;
  if (!token || !base || !table) {
    throw new Error("Airtable is not configured.");
  }

  const source = [`Website`, `Name: ${f.name}`, `Category: ${f.category}`, `Message: ${f.message}`, f.consent ? "Consent: yes" : "Consent: no"].join(" · ");

  const record = {
    records: [
      {
        fields: {
          Email: f.email,
          Tool: "Focus Group Website",
          Source: source,
          Captured: new Date().toISOString(),
        },
      },
    ],
  };

  const body = JSON.stringify(record);
  const path = `/v0/${base}/${table}`;

  // Retry transient failures (network, timeout, 429, 5xx) with backoff so a
  // brief Airtable wobble does not surface to the visitor as a failed enquiry.
  let lastError: unknown;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const { status } = await postJson(token, path, body, 12000);
      if (status === 200) return;
      if (status !== 429 && status < 500) {
        throw new Error(`Airtable rejected the record (${status}).`);
      }
      lastError = new Error(`Airtable unavailable (${status}).`);
    } catch (err) {
      lastError = err;
    }
    if (attempt < 2) {
      await new Promise((r) => setTimeout(r, 300 * Math.pow(3, attempt)));
    }
  }
  throw lastError instanceof Error ? lastError : new Error("Airtable write failed.");
}
