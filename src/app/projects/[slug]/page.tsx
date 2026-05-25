/**
 * src/app/projects/[slug]/page.tsx
 *
 * Dynamic project detail page — rendered for every slug in projectDetails.
 *
 * Next.js App Router conventions used:
 *   - generateStaticParams()  → pre-renders all known slugs at build time (SSG)
 *   - generateMetadata()      → per-page <title> and <meta description>
 *   - Default export          → the page component (Server Component)
 *
 * Route: /projects/helplah, /projects/harmonia, etc.
 */

import { notFound }        from "next/navigation";
import type { Metadata }   from "next";

import NavBar              from "@/components/layout/NavBar";
import Footer              from "@/components/layout/Footer";
import ScrollRevealWrapper from "@/components/layout/ScrollRevealWrapper";

import ProjectHero         from "@/components/sections/project/ProjectHero";
import MarqueeBand         from "@/components/sections/project/MarqueeBand";
import ProjectOverview     from "@/components/sections/project/ProjectOverview";
import ProjectShowcase      from "@/components/sections/project/ProjectShowcase";
import ProcessSection      from "@/components/sections/project/ProcessSection";
import LearningsSection    from "@/components/sections/project/LearningsSection";
import OutcomesSection     from "@/components/sections/project/OutcomesSection";
import NextProjectSection  from "@/components/sections/project/NextProjectSection";

import { projectDetails }  from "@/lib/data";

// ─── Static params ────────────────────────────────────────────────────────────

/**
 * Tell Next.js which slugs to pre-render at build time.
 * Any slug not listed here returns a 404 (no fallback).
 */
export function generateStaticParams() {
  return Object.keys(projectDetails).map((slug) => ({ slug }));
}

// ─── Per-page metadata ────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const project = projectDetails[params.slug];
  if (!project) return {};

  return {
    title:       project.title,
    description: project.description,
  };
}

// ─── Page component ───────────────────────────────────────────────────────────

export default function ProjectPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = projectDetails[params.slug];

  // Return Next.js 404 page for unknown slugs
  if (!project) notFound();

  return (
    <>
      {/* Project-page nav variant: shows "← All Work" instead of anchor links */}
      <NavBar
        variant="project"
        issueLabel={`${project.number} — ${project.featured ? "Featured" : "Project"}`}
      />

      <main>
        {/* ── Hero: title + metadata sidebar ── */}
        <ProjectHero project={project} />

        {/* ── Marquee: scrolling tech/theme band ── */}
        <MarqueeBand tags={project.tags} title={project.title} />

        {/* ── All remaining sections use scroll-reveal ── */}
        <ScrollRevealWrapper>
          {/* Overview: body copy + sidebar (contributions, tags, themes) */}
          <ProjectOverview project={project} />

          {/* Showcase: screenshots, features, links */}
          <ProjectShowcase project={project} />

          {/* Process: 4-column step breakdown */}
          {/* <ProcessSection steps={project.processSteps} /> */}

          {/* Challenges & Learnings: two-column split */}
          {/* <LearningsSection
            challenges={project.challenges}
            learnings={project.learnings}
          /> */}

          {/* Outcomes: impact statistics */}
          {/* <OutcomesSection outcomes={project.outcomes} /> */}

          {/* Next project teaser */}
          {/* <NextProjectSection next={project.nextProject} /> */}
        </ScrollRevealWrapper>
      </main>

      <Footer rightLabel={`${project.title} — ${project.number}`} />
    </>
  );
}
