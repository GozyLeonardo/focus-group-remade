import type { ScreeningConfig } from "@/data/screening";

export type ScreeningAnswers = {
  degree: boolean;
  experienceYears: number;
  locationOk: boolean;
  extra: Record<string, boolean>;
};

export type CriterionResult = { id: string; label: string; passed: boolean };
export type ScreeningResult = { eligible: boolean; criteria: CriterionResult[] };

/**
 * Pure eligibility evaluation. A candidate is eligible only when every
 * mandatory criterion passes. No scoring, no weighting — the spec limits
 * automation to the agreed screening logic.
 */
export function evaluate(config: ScreeningConfig, answers: ScreeningAnswers): ScreeningResult {
  const criteria: CriterionResult[] = [];

  if (config.degreeRequired) {
    criteria.push({
      id: "degree",
      label: `Hold the minimum qualification (${config.degreeLabel})`,
      passed: answers.degree === true,
    });
  }
  if (config.minExperienceYears > 0) {
    criteria.push({
      id: "experience",
      label: `At least ${config.minExperienceYears} year${config.minExperienceYears === 1 ? "" : "s"} of relevant experience`,
      passed: Number.isFinite(answers.experienceYears) && answers.experienceYears >= config.minExperienceYears,
    });
  }
  if (config.location) {
    criteria.push({
      id: "location",
      label: `Available to work in ${config.location}`,
      passed: answers.locationOk === true,
    });
  }
  for (const e of config.extra) {
    criteria.push({
      id: `extra:${e.id}`,
      label: e.label,
      passed: answers.extra?.[e.id] === true,
    });
  }

  return { eligible: criteria.every((c) => c.passed), criteria };
}
