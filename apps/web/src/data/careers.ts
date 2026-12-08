export type Vacancy = {
  slug: string;
  title: string;
  location: string;
  type: string;
  summary: string;
  requirements: string[];
};

// No open positions currently published. Add vacancies here; the careers page
// renders them automatically. Pre-screening and the application flow activate
// once a vacancy has screening questions (see COMPLETION-BASELINE.md).
export const vacancies: Vacancy[] = [];
