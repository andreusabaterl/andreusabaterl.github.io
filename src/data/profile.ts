/** First month of professional software engineering experience (1-based month). */
export const CAREER_START = { year: 2024, month: 9 } as const;

/** Full years elapsed since CAREER_START, never less than 1. */
export function yearsOfExperience(now: Date = new Date()): number {
  const months = (now.getFullYear() - CAREER_START.year) * 12 + (now.getMonth() + 1 - CAREER_START.month);
  return Math.max(1, Math.floor(months / 12));
}

/**
 * Skill entries are either proper names (rendered as-is) or translation keys
 * starting with `skills.item.` (rendered through the current language).
 */
export type SkillGroup = {
  id: 'backend' | 'ai' | 'cloud' | 'observability' | 'databases';
  items: string[];
  wide?: boolean;
};

export const skillGroups: SkillGroup[] = [
  { id: 'backend', items: ['Python', 'FastAPI', 'Django', 'Pydantic', 'skills.item.rest', 'skills.item.async'] },
  { id: 'ai', items: ['skills.item.llm', 'skills.item.prompt', 'skills.item.extraction', 'skills.item.schema', 'skills.item.postprocessing', 'OpenAI API'] },
  {
    id: 'cloud',
    wide: true,
    items: ['AWS', 'Kubernetes / EKS', 'Lambda', 'SQS', 'KEDA', 'Argo CD', 'Kustomize', 'Terraform', 'GitHub Actions', 'Docker'],
  },
  { id: 'observability', items: ['OpenTelemetry', 'Grafana', 'skills.item.logging', 'skills.item.monitoring', 'skills.item.troubleshooting'] },
  { id: 'databases', items: ['PostgreSQL', 'DynamoDB', 'MySQL'] },
];

export const practices = ['skills.item.hexagonal', 'skills.item.microservices', 'TDD', 'CI/CD', 'skills.item.codereview'];

export const otherTechnologies = ['LangChain', 'Twelve Labs', 'Redis', 'Java', 'Kotlin', 'C++', 'C', 'JavaScript', 'React', 'Ruby on Rails'];

export const isTranslatedSkill = (item: string) => item.startsWith('skills.item.');

/** Number of named technologies listed on the site, rounded down to a multiple of 5. */
export function technologiesCount(): number {
  const named = [...skillGroups.flatMap((g) => g.items), ...otherTechnologies].filter((i) => !isTranslatedSkill(i));
  return Math.floor(named.length / 5) * 5;
}
