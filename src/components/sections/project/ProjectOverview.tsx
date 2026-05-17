/**
 * src/components/sections/project/ProjectOverview.tsx
 *
 * Overview section — the first content section after the hero.
 *
 * Layout: two-column
 *   Left (5/8):  body paragraphs + pull quote
 *   Right (3/8): contributions list + tech tags + themes sidebar
 */

import type { ProjectDetail } from "@/lib/types";

interface ProjectOverviewProps {
  project: ProjectDetail;
}

export default function ProjectOverview({ project }: ProjectOverviewProps) {
  const {
    overviewParagraphs, pullQuote,
    contributions, tags, themes,
  } = project;

  return (
    <section className="grid grid-cols-[5fr_3fr] border-b border-hairline border-border">

      {/* ── Left: editorial body copy ── */}
      <div className="px-20 py-20 border-r border-hairline border-border">

        <h2 className="reveal font-display text-[2.2rem] font-normal italic text-ink leading-snug mb-6">
          Why does this project exist?
        </h2>

        {overviewParagraphs.map((para, i) => (
          <p
            key={i}
            className="reveal font-body text-[1.1rem] font-light text-ink-mid leading-[1.9] max-w-[58ch] mb-5 last:mb-0"
          >
            {para}
          </p>
        ))}

        {/* Pull quote — left gold border */}
        <blockquote className="reveal my-12 pl-10 border-l-2 border-gold bg-parchment py-8 pr-8">
          <p className="font-display text-[1.35rem] italic font-normal text-ink-mid leading-snug">
            &ldquo;{pullQuote}&rdquo;
          </p>
        </blockquote>
      </div>

      {/* ── Right: sidebar ── */}
      <div className="px-16 py-20 flex flex-col gap-12">

        {/* Contributions */}
        <div className="reveal">
          <div className="font-mono text-[0.58rem] tracking-widest3 uppercase text-gold mb-5">
            My Contributions
          </div>
          <ul className="flex flex-col gap-2.5 list-none">
            {contributions.map((item) => (
              <li
                key={item}
                className="font-body text-[1rem] text-ink-mid flex items-center gap-2.5"
              >
                <span className="text-gold text-[0.5rem]" aria-hidden="true">—</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Tech tags */}
        <div className="reveal">
          <div className="font-mono text-[0.58rem] tracking-widest3 uppercase text-gold mb-5">
            Technologies
          </div>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[0.58rem] tracking-[0.1em] uppercase text-sage border border-hairline border-sage px-2.5 py-1 transition-[background,color] duration-200 hover:bg-sage hover:text-warm-white"
                data-cursor-expand
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Themes */}
        <div className="reveal">
          <div className="font-mono text-[0.58rem] tracking-widest3 uppercase text-gold mb-5">
            Themes
          </div>
          <div className="flex flex-wrap gap-2">
            {themes.map((theme) => (
              <span
                key={theme}
                className="font-mono text-[0.58rem] tracking-[0.1em] uppercase text-rust border border-hairline border-rust px-2.5 py-1 transition-[background,color] duration-200 hover:bg-rust hover:text-warm-white"
                data-cursor-expand
              >
                {theme}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
