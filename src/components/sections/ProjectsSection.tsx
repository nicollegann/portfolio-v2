/**
 * src/components/sections/ProjectsSection.tsx
 *
 * Projects section — two parts:
 *   1. Split header:  large heading (left) + italic intro text (right)
 *   2. Project grid:  2-column grid of ProjectCard components
 *
 * Featured cards (e.g. HelpLah) span both columns via `col-span-2` on
 * the card itself — no special handling needed here.
 */

import ProjectCard from "@/components/ui/ProjectCard";
import type { Project } from "@/lib/types";

interface ProjectsSectionProps {
  projects: Project[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="pb-28 border-t border-hairline border-border"
    >
      {/* ── Section header ── */}
      <div className="grid grid-cols-2 border-b border-hairline border-border">

        {/* Heading cell */}
        <div className="px-20 py-16 border-r border-hairline border-border">
          <h2 className="reveal font-display font-black text-ink leading-[0.95]"
              style={{ fontSize: "clamp(3rem, 5vw, 5rem)" }}>
            Selected
            <em className="font-normal italic text-ink-mid block">Work</em>
          </h2>
        </div>

        {/* Intro text cell */}
        <div className="px-20 py-16 flex flex-col justify-end">
          <p className="reveal font-body text-[1.05rem] font-light italic text-ink-light max-w-[36ch]">
            A curated selection of projects built with care, curiosity, and a
            deep belief that software can improve lives.
          </p>
        </div>
      </div>

      {/* ── Project grid ── */}
      <div className="grid grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            /* Odd index = left column = needs right border to separate from right column */
            isOdd={index % 2 === 0 && !project.featured}
          />
        ))}
      </div>
    </section>
  );
}
