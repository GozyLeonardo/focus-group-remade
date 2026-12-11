/**
 * Mandatory eligibility criteria per vacancy.
 *
 * Every rule here is transcribed from the "Required Qualifications" and
 * "Required Skills" sections of the recruitment profiles in `docs/Recruitment/`.
 * Nothing is invented: a rule only exists because the profile states it as
 * mandatory. Management can change any of these in the admin screen; the
 * values here are the approved defaults derived from the source documents.
 */

export type BooleanRule = { kind: "boolean"; id: string; label: string };
export type ScreeningConfig = {
  /** Candidate must hold the minimum stated qualification (degree/HND). */
  degreeRequired: boolean;
  degreeLabel: string;
  /** Minimum years of relevant experience (0 for the graduate programme). */
  minExperienceYears: number;
  /** Candidate must confirm availability/willingness for this location (null = not a hard requirement). */
  location: string | null;
  /** Role-specific hard requirements (yes/no). */
  extra: BooleanRule[];
  /** Where this config came from, for the admin review screen. */
  source: string;
};

export const screeningBySlug: Record<string, ScreeningConfig> = {
  "graduate-trainee-rms": {
    degreeRequired: true,
    degreeLabel:
      "Bachelor's degree in Computer Science, Computer Engineering, Information Technology or a related discipline",
    minExperienceYears: 0,
    location: "Lagos / Port Harcourt",
    extra: [],
    source: "Profile — Graduate Trainee (RMS): General Requirements",
  },
  "graduate-trainee-network-engineering": {
    degreeRequired: true,
    degreeLabel:
      "Bachelor's degree in Computer Science, Computer Engineering, Information Technology or a related discipline",
    minExperienceYears: 0,
    location: "Lagos / Port Harcourt",
    extra: [],
    source: "Profile — Graduate Trainee (Network Engineering): General Requirements",
  },
  "network-engineer": {
    degreeRequired: true,
    degreeLabel:
      "Bachelor's degree, HND or equivalent in Computer Science, Computer Engineering, Electrical/Electronic Engineering, IT or a related field",
    minExperienceYears: 2,
    location: null,
    extra: [],
    source: "Profile — Network Engineer: Required Qualifications (minimum 2–4 years)",
  },
  "quality-manager": {
    degreeRequired: true,
    degreeLabel:
      "Bachelor's degree in Quality Management, Industrial Engineering, Business Administration, Sciences, Engineering or a related discipline",
    minExperienceYears: 4,
    location: "Lagos",
    extra: [],
    source: "Profile — Quality Manager: Educational Qualifications (minimum 4–6 years)",
  },
  "sales-executive-quira": {
    degreeRequired: true,
    degreeLabel:
      "Bachelor's degree or HND in Education, Marketing, Business Administration, Mass Communication, Social Sciences or a related field",
    minExperienceYears: 2,
    location: null,
    extra: [
      {
        kind: "boolean",
        id: "teaching",
        label: "Teaching, tutoring, facilitation or educational training experience",
      },
    ],
    source: "Profile — Sales Executive (Quira): Required Qualifications & Required Skills",
  },
  "sales-executive-workplacepay": {
    degreeRequired: true,
    degreeLabel:
      "Bachelor's degree or HND in Business Administration, Marketing, Accounting, Finance, Economics, Human Resource Management or a related discipline",
    minExperienceYears: 2,
    location: null,
    extra: [],
    source: "Profile — Sales Executive (WorkplacePay): Required Qualifications",
  },
};

export function screeningFor(slug: string): ScreeningConfig | undefined {
  return screeningBySlug[slug];
}
