import { NextRequest, NextResponse } from "next/server";
import { vacancies } from "@/data/careers";
import { company } from "@/data/content";
import { evaluate, type ScreeningAnswers } from "@/lib/screening";
import { effectiveScreening, logAudit, clientIpHash } from "@/lib/recruitment";
import { validateCvFile } from "@/lib/upload";
import { sendEmail } from "@/lib/mail";
import { sql, dbReady, notConfigured } from "@/lib/db";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function str(v: FormDataEntryValue | null): string {
  return typeof v === "string" ? v.trim() : "";
}

/**
 * Full application (eligible candidates only). Server-side validation and a
 * re-run of the eligibility check prevent bypassing the screen.
 */
export async function POST(req: NextRequest) {
  if (!dbReady()) return notConfigured();
  const db = sql();

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const slug = str(form.get("slug"));
  const vacancy = vacancies.find((v) => v.slug === slug);
  if (!vacancy) {
    return NextResponse.json({ error: "Unknown role." }, { status: 400 });
  }
  const config = await effectiveScreening(slug);
  if (!config) {
    return NextResponse.json({ error: "This role is not currently accepting applications." }, { status: 400 });
  }

  const fullName = str(form.get("fullName"));
  const email = str(form.get("email")).toLowerCase();
  const phone = str(form.get("phone"));
  const location = str(form.get("location"));
  const consent = form.get("consent") === "true";

  if (fullName.length < 2 || fullName.length > 120) {
    return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
  }
  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!consent) {
    return NextResponse.json({ error: "Please confirm you agree to how your information will be used." }, { status: 400 });
  }

  const answers: ScreeningAnswers = {
    degree: form.get("degree") === "true",
    experienceYears: Number(str(form.get("experienceYears"))) || 0,
    locationOk: form.get("locationOk") === "true",
    extra: parseExtra(form.get("extra")),
  };

  const result = evaluate(config, answers);
  if (!result.eligible) {
    return NextResponse.json(
      { error: "You do not meet the mandatory requirements for this role.", criteria: result.criteria },
      { status: 422 },
    );
  }

  const cv = await validateCvFile(form.get("cv") as File | null);
  if (!cv.ok) {
    return NextResponse.json({ error: cv.error }, { status: 400 });
  }

  const ipHash = clientIpHash(req);

  let id: string;
  try {
    const rows = await db.query(
      `insert into recruitment_applications
         (vacancy_slug, full_name, email, phone, location, degree_held, experience_years,
          extra_answers, screening_result, cv_filename, cv_mime, cv_size_bytes, cv_data_b64,
          consent, ip_hash)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
       returning id`,
      [
        slug,
        fullName,
        email,
        phone,
        location,
        answers.degree,
        answers.experienceYears,
        JSON.stringify(answers.extra),
        JSON.stringify(result.criteria),
        cv.filename,
        cv.mime,
        cv.size,
        cv.dataB64,
        consent,
        ipHash,
      ],
    );
    id = rows[0].id as string;
  } catch (err) {
    console.error("[recruitment] application insert failed:", err);
    return NextResponse.json({ error: "We could not save your application. Please try again." }, { status: 500 });
  }

  await logAudit("candidate", "apply", slug, { id, email });

  // Notifications are best-effort; the application is already stored.
  await sendEmail({
    to: company.recruitmentEmail,
    subject: `New application — ${vacancy.title}`,
    text: `A new application has been received.\n\nRole: ${vacancy.title}\nName: ${fullName}\nEmail: ${email}\nPhone: ${phone || "—"}\nLocation: ${location || "—"}\nCV: ${cv.filename} (${cv.mime})\n\nReview it in the recruitment admin screen.`,
  });
  await sendEmail({
    to: email,
    subject: "Application received — Focus Group Limited",
    text: `Dear ${fullName},\n\nThank you for applying for ${vacancy.title}. We have received your application and CV. Our team will review it and contact you if we wish to proceed.\n\n— Focus Group Limited`,
  });

  return NextResponse.json({ ok: true, id });
}

function parseExtra(v: FormDataEntryValue | null): Record<string, boolean> {
  if (typeof v !== "string" || !v) return {};
  try {
    const parsed = JSON.parse(v);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}
