/**
 * src/components/sections/ProjectsSection.tsx
 *
 * Projects section — two parts:
 *   1. Split header:  large heading (left) + italic intro text (right)
 *   2. Project grid:  2-column grid of ProjectCard components
 *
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
      className="border-t border-hairline border-border"
    >
      {/* ── Section header ── */}
      <div className="grid grid-cols-2 border-b border-hairline border-border">

        {/* Heading cell */}
        <div className="px-20 py-16 border-r border-hairline border-border">
          <h2
            className="reveal font-display font-black text-ink leading-[0.95] text-6xl tracking-wider"
          >
            Selected
            <div className="flex items-end gap-6">
              <em className="text-6xl font-normal italic text-ink-mid block">Work</em>

              {/* Ghost section number — purely decorative */}
              <div
                className="text-7xl font-display font-black text-border-light leading-none select-none"
                aria-hidden="true"
              >
                02
              </div>
            </div>
          </h2>
        </div>
        {/* Intro text cell */}
        <div className="px-20 py-20 flex flex-col justify-end">
          <p className="reveal font-body text-[1.05rem] font-light italic text-ink-light max-w-[70ch]">
            A curated selection of projects built with care, curiosity, and a dash of creativity. 
            From solo ventures to collaborative efforts, each project reflects a passion for solving 
            real-world problems through technology.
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
