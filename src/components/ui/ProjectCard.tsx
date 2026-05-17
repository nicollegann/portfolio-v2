/**
 * src/components/ui/ProjectCard.tsx
 *
 * Individual project card for the homepage projects grid.
 *
 * Features:
 *   - Hairline borders between cells (odd cards have a right border)
 *   - Fill-wipe hover effect: a parchment background slides up from below
 *     using the ::after pseudo-element (handled via the `group` + `peer`
 *     pattern with a CSS-only approach via a sibling div)
 *   - The "View project →" link fades in only on card hover
 *   - Featured cards span the full grid width (`col-span-2`)
 *
 * Note on the hover fill:
 *   Tailwind doesn't support dynamic ::after content, so the wipe overlay
 *   is achieved with an absolutely-positioned div inside the card that
 *   translates from translateY(100%) to translateY(0) on group-hover.
 */

import Link from "next/link";
import type { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
  /** Whether this card sits in an odd column position (adds right border) */
  isOdd?: boolean;
}

export default function ProjectCard({ project, isOdd = false }: ProjectCardProps) {
  const { slug, number, title, description, tags, featured } = project;

  return (
    <article
      className={[
        "reveal group relative overflow-hidden",
        "px-20 py-12 border-b border-hairline border-border",
        isOdd ? "border-r border-hairline border-border" : "",
        featured ? "col-span-2" : "",
      ].join(" ")}
      data-cursor-expand
    >
      {/* ── Hover fill overlay (slides up from below) ── */}
      <div
        className="absolute inset-0 bg-parchment translate-y-full transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 z-0"
        aria-hidden="true"
      />

      {/* ── Card content (sits above the overlay) ── */}
      <div className={["relative z-10", featured ? "max-w-[60%]" : ""].join(" ")}>

        {/* Project number */}
        <span className="font-mono text-[0.58rem] tracking-widest3 text-gold mb-5 block">
          {number}{featured ? " — Featured" : ""}
        </span>

        {/* Title */}
        <h3
          className="font-display font-semibold text-ink leading-snug mb-3"
          style={{ fontSize: featured ? "2rem" : "1.6rem" }}
        >
          {title}
        </h3>

        {/* Description */}
        <p className="font-body text-[1rem] font-light text-ink-light leading-[1.7] mb-6">
          {description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[0.58rem] tracking-[0.1em] uppercase text-sage border border-hairline border-sage px-2.5 py-1 transition-[background,color] duration-200 hover:bg-sage hover:text-warm-white"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* "View project" link — only visible on card hover */}
        <Link
          href={`/projects/${slug}`}
          className="font-mono text-[0.6rem] tracking-widest2 uppercase text-ink no-underline inline-flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-[opacity,gap] duration-300 hover:gap-3"
        >
          View project →
        </Link>
      </div>
    </article>
  );
}
