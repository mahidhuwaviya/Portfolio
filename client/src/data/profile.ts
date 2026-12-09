// Single source of truth for everything the site says about Mahi.
// Edit profile.json; every section (home page, résumé popup, terminal, contact) reads from here.
import data from "./profile.json";

export interface Link {
  url: string;
  handle: string;
}

export interface SkillCategory {
  id: string;
  /** Longer label used in the résumé popup and terminal, e.g. "Frontend & Mobile". */
  label: string;
}

export interface Skill {
  name: string;
  /** Must match a SkillCategory id. */
  category: string;
  /** Ids of projects that really use this skill. Leave out for general tools. */
  usedIn?: string[];
}

export interface Experience {
  role: string;
  company: string;
  /** Short company name for the terminal, e.g. "VVDx". */
  companyShort: string;
  period: string;
  location: string;
  bullets: string[];
  /** One-line version for the terminal. Falls back to the first bullet. */
  summary?: string;
}

export interface ProjectDetail {
  /** Stable id. Existing ids have a hand-made card graphic; new ids get a generic one. */
  id: string;
  /** Card order on the page, lowest first. */
  order: number;
  /** Shown as the big card at the top of Projects (use on one project). */
  featured?: boolean;
  title: string;
  subtitle: string;
  period: string;
  tags: string[];
  description: string;
  /** One-line version for the terminal. Falls back to the subtitle. */
  summary?: string;
  highlights: string[];
  /** Optional: the architecture section is hidden when missing. Never fill it with guesses. */
  architecture?: {
    backend?: string;
    frontend?: string;
    database?: string;
    apiEndpoints?: string[];
  };
  githubUrl?: string;
  liveUrl?: string;
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  location: string;
  grade?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  description: string;
}

export interface Profile {
  $schema?: string;
  name: string;
  headline: string;
  shortTitle: string;
  availability: string;
  /** Hero typing line: "I build …". Each item must match a real project. */
  focus?: string[];
  about: {
    /** Home page intro paragraph. */
    hero: string;
    /** Résumé popup "Career Objective". */
    objective: string;
    /** Terminal `whoami`. */
    short: string;
    lookingFor: string;
  };
  contact: {
    email: string;
    location: string;
    linkedin: Link;
    github: Link;
  };
  /** Google Drive "view" link to the résumé PDF. */
  resumeUrl: string;
  skillCategories: SkillCategory[];
  skills: Skill[];
  experience: Experience[];
  projects: ProjectDetail[];
  education: Education[];
  certifications: Certification[];
}

// Assigning to the Profile type makes `tsc` (and so `npm run build`) fail on a missing or misspelled field.
const profileData: Profile = data;

export const profile: Profile = {
  ...profileData,
  projects: [...profileData.projects].sort((a, b) => a.order - b.order),
};

/** Skills grouped by category, in category order (used by the résumé popup and terminal). */
export const skillsByCategory = profile.skillCategories.map((cat) => ({
  ...cat,
  skills: profile.skills.filter((s) => s.category === cat.id).map((s) => s.name),
}));

// Dev-only checks for mistakes the type system can't catch.
if (import.meta.env.DEV) {
  const catIds = new Set(profile.skillCategories.map((c) => c.id));
  for (const s of profile.skills) {
    if (!catIds.has(s.category)) console.error(`[profile.json] skill "${s.name}" has unknown category "${s.category}"`);
  }
  const ids = profile.projects.map((p) => p.id);
  for (const s of profile.skills) {
    for (const id of s.usedIn ?? []) if (!ids.includes(id)) console.error(`[profile.json] skill "${s.name}" usedIn unknown project "${id}"`);
  }
  const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dupes.length) console.error(`[profile.json] duplicate project ids: ${dupes.join(", ")}`);
}
