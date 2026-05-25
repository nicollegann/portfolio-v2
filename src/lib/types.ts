/**
 * src/lib/types.ts
 *
 * Shared TypeScript interfaces for all data structures used across the site.
 * Centralising types here means a single change propagates everywhere — no
 * hunting through component files to fix a renamed property.
 */

// ─── Project ─────────────────────────────────────────────────────────────────

/**
 * A portfolio project entry as it appears on the homepage grid
 * and as the basis for an individual project detail page.
 */
export interface Project {
  /** Unique URL-safe identifier used in the /projects/[slug] route */
  slug: string;

  /** Display number shown in the card (e.g. "No. 001") */
  number: string;

  /** Full project name */
  title: string;

  /** One-sentence description shown on the card and in the page hero */
  description: string;

  /** Ordered list of technologies / libraries used */
  tags: string[];

  /**
   * When true the card spans the full two-column grid width.
   * Reserved for the featured project (HelpLah).
   */
  featured?: boolean;

  /** Optional GitHub URL */
  githubUrl?: string;

  /** Optional live/demo URL */
  liveUrl?: string;
}

// ─── Certification ───────────────────────────────────────────────────────────

/** A single credential shown in the Certifications section */
export interface Certification {
  name: string;
  organisation: string;
  /** Optional external credential/badge URL */
  url?: string;
}

// ─── Stat ────────────────────────────────────────────────────────────────────

/** A numeric highlight shown in the hero stats row or the outcomes section */
export interface Stat {
  /** The number or value (e.g. "5+", "200+", "A+") */
  value: string;
  /** Short description label beneath the value */
  label: string;
  /** Optional longer explanation — used in the project detail outcomes section */
  description?: string;
}

// ─── Process Step ────────────────────────────────────────────────────────────

/** One step in the project process section (Research → Build → Polish …) */
export interface ProcessStep {
  number: string;   // e.g. "01"
  title: string;
  description: string;
}

// ─── Learning ────────────────────────────────────────────────────────────────

/** A challenge or learning item in the project detail page */
export interface LearningItem {
  number: string;   // e.g. "01"
  /** Bold lead phrase */
  lead: string;
  /** Full explanation */
  body: string;
}

// ─── Project Detail ──────────────────────────────────────────────────────────

/**
 * Full data shape for a project detail page.
 * Extends the base Project with all the content sections.
 */
export interface ProjectDetail extends Project {
  /** Project category label shown above the hero title */
  category: string;

  /** Year the project was completed */
  year: string;

  /** Type of project (e.g. "Full-Stack Web Application") */
  type: string;

  /** Scope context (e.g. "Team Project, NUS") */
  scope: string;

  /** Body paragraphs for the Overview section */
  overviewParagraphs: string[];

  /** Pull-quote shown in the Overview */
  pullQuote: string;

  /** Contributor's specific roles / contributions */
  contributions: string[];

  /** Thematic tags (e.g. "Social Good", "Civic Tech") */
  themes: string[];

  /** Showcase section */
  screenshotUrl?:     string;
  screenshotCaption?: string;
 
  features?: Array<{
    title:       string;
    description: string;
  }>;
 
  additionalLinks?: Array<{
    label: string;
    url:   string;
    note?: string;   // e.g. "Source", "Live", "Docs"
  }>;

  /** Steps in the project process */
  processSteps?: ProcessStep[];

  /** Challenges encountered */
  challenges?: LearningItem[];

  /** Learnings / takeaways */
  learnings?: LearningItem[];

  /** Impact statistics shown in the Outcomes section */
  outcomes?: Stat[];

  /** The next project to link to at the bottom of the page */
  nextProject?: {
    slug: string;
    title: string;
    subtitle: string;
    description: string;
    tags: string[];
  };
}
