/**
 * src/components/sections/project/ProjectHero.tsx
 *
 * Hero section for project detail pages.
 *
 * Layout: two-column split
 *   Left:  category label + large title + subtitle
 *   Right: metadata table (type, stack, scope, year) + CTA buttons
 *
 * CSS-only entry animations (animate-fade-up + delay utilities) keep this
 * a Server Component — no "use client" needed.
 */

import Link from "next/link";
import type { ProjectDetail } from "@/lib/types";
import { FaGithub } from "react-icons/fa";

interface ProjectHeroProps {
  project: ProjectDetail;
}

export default function ProjectHero({ project }: ProjectHeroProps) {
  const {
    number, title, description, category,
    type, tags, scope, year,
    githubUrl, liveUrl,
  } = project;

  // Metadata rows shown in the right column table
  const metaRows = [
    { key: "Type",   val: type                    },
    { key: "Stack",  val: tags.slice(0, 3).join(" · ") },
    { key: "Scope",  val: scope                   },
    { key: "Year",   val: year                    },
  ];

  return (
    <section className="pt-20 border-b border-hairline border-border">
      <div className="grid grid-cols-2 border-b border-hairline border-border">

        {/* ── Left: title block ── */}
        <div className="px-20 py-20 border-r border-hairline border-border flex flex-col justify-end">

          {/* Category label with decorative number prefix and trailing rule */}
          <div className="animate-fade-up animate-delay-200 flex items-center gap-4 mb-7 font-mono text-[0.62rem] tracking-widest4 uppercase text-gold">
            <span className="text-border">{number}</span>
            {category}
            <span className="flex-1 h-px bg-border" aria-hidden="true" />
          </div>

          {/* Large title */}
          <h1
            className="animate-fade-up animate-delay-300 font-display font-black text-ink tracking-[-0.02em] leading-[0.9]"
            style={{ fontSize: "clamp(4rem, 8vw, 7.5rem)" }}
          >
            {title}.
          </h1>

          {/* Subtitle / description */}
          <p className="animate-fade-up animate-delay-500 font-body text-[1.15rem] font-light italic text-ink-light mt-6 max-w-[32ch] leading-[1.65]">
            {description}
          </p>
        </div>

        {/* ── Right: metadata + CTAs ── */}
        <div className="px-20 py-20 flex flex-col justify-between">

          {/* Metadata table */}
          <div className="animate-fade-up animate-delay-700">
            <div className="font-mono text-xs tracking-widest2 uppercase text-gold mb-3 py-3 pl-3">
              Project Details
            </div>
            {metaRows.map(({ key, val }) => (
              <div
                key={key}
                className="flex justify-between items-baseline py-2.5 border-b border-hairline border-border-light"
              >
                <span className="font-mono text-[0.58rem] tracking-[0.12em] uppercase text-ink-light pl-2">
                  {key}
                </span>
                <span className="font-body text-[0.95rem] text-ink pr-2">
                  {val}
                </span>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="animate-fade-up animate-delay-900 flex gap-4 mt-10">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[0.62rem] tracking-widest2 uppercase text-warm-white bg-ink px-7 py-3 no-underline transition-colors duration-200 hover:bg-ink-mid"
              >
                View Live ↗
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[0.62rem] tracking-widest2 uppercase text-ink border border-hairline border-border px-7 py-3 no-underline transition-[border-color] duration-200 hover:border-ink inline-flex items-center gap-2"
              >
                <FaGithub className="text-sm" />
                GitHub →
              </a>
            )}
            {/* Fallback if no URLs provided */}
            {!liveUrl && !githubUrl && (
              <Link
                href="/#projects"
                className="font-mono text-[0.62rem] tracking-widest2 uppercase text-ink border border-hairline border-border px-7 py-3 no-underline transition-[border-color] duration-200 hover:border-ink"
              >
                ← All Projects
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
