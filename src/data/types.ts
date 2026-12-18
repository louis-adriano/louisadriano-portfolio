// src/data/types.ts
export interface Visible {
  /** Set to false to hide this item without deleting it. Defaults to true. */
  visible?: boolean;
}

export interface ExperienceItem extends Visible {
  role: string;
  org: string;
  dates: string;
}

export interface EducationItem extends Visible {
  award: string;
  school: string;
  dates: string;
}

export interface ProjectItem extends Visible {
  name: string;
  summary: string;
  url?: string;
}

export interface SkillItem extends Visible {
  name: string;
  /** Optional group label, e.g. 'Support & ITSM'. If no skill has a group, skills show as one list of pills. */
  group?: string;
}

/** Return only the items that should be shown, keeping array order. */
export function shown<T extends Visible>(items: T[]): T[] {
  return items.filter((item) => item.visible !== false);
}
