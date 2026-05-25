/**
 * src/components/sections/project/NextProjectSection.tsx
 *
 * Full-width teaser for the next project in the series.
 * The entire section is a Next.js <Link> that changes to a parchment
 * background on hover — a large clickable surface that feels intentional.
 */

import Link from "next/link";
import type { ProjectDetail } from "@/lib/types";

interface NextProjectSectionProps {
  next: ProjectDetail["nextProject"];
}

export default function NextProjectSection({ next }: NextProjectSectionProps) {
  if (!next) return null;  // Guard clause: if no next project, render nothing

  return (
    <Link
      href={`/projects/${next.slug}`}
      className="grid grid-cols-2 border-b border-hairline border-border no-underline transition-colors duration-300 hover:bg-parchment group"
      data-cursor-expand
    >
      {/* ── Left ── */}
      <div className="px-20 py-16 border-r border-hairline border-border flex flex-col justify-center">
        <div className="reveal font-mono text-[0.6rem] tracking-widest3 uppercase text-ink-light mb-4 flex items-center gap-2">
          Next Project <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </div>
        <div
          className="reveal font-display font-black text-ink leading-[0.95]"
          style={{ fontSize: "3rem" }}
        >
          {next.title}
          <em className="font-normal italic text-ink-mid block">{next.subtitle}</em>
        </div>
      </div>

      {/* ── Right ── */}
      <div className="px-20 py-16 flex flex-col justify-center">
        <p className="reveal font-body text-[1.1rem] font-light italic text-ink-light max-w-[36ch] leading-[1.7] mb-6">
          {next.description}
        </p>
        <div className="reveal flex flex-wrap gap-2">
          {next.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[0.58rem] tracking-[0.1em] uppercase text-rust border border-hairline border-rust px-2.5 py-1"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
