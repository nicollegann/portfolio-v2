/**
 * src/components/sections/project/ProjectShowcase.tsx
 *
 * Showcase section — rendered below ProjectOverview.
 *
 * Layout: stacked
 *   Top:    full-width screenshot with caption
 *   Bottom: two-column — features list (left) + additional links (right)
 */

import type { ProjectDetail } from "@/lib/types";

interface ProjectShowcaseProps {
  project: ProjectDetail;
}

export default function ProjectShowcase({ project }: ProjectShowcaseProps) {
  const { features, screenshotUrl, screenshotCaption, additionalLinks } = project;

  // Section is opt-in — render nothing if no showcase data provided
  if (!features?.length && !screenshotUrl && !additionalLinks?.length) return null;

  return (
    <section className="border-b border-hairline border-border">

      {/* ── Screenshot ── */}
      {screenshotUrl && (
        <div className="border-b border-hairline border-border">
          <figure className="reveal mx-20 my-16">
            <div className="overflow-hidden border border-hairline border-border bg-parchment">
                <img
                src={screenshotUrl}
                alt={screenshotCaption ?? `${project.title} screenshot`}
                className="w-[85%] mx-auto max-h-[360px] object-contain object-top transition-transform duration-700 ease-out hover:scale-[1.02]"
                />
            </div>
            {screenshotCaption && (
              <figcaption className="mt-4 font-mono text-[0.58rem] tracking-widest3 uppercase text-ink-muted text-right">
                {screenshotCaption}
              </figcaption>
            )}
          </figure>
        </div>
      )}

      {/* ── Features + Links ── */}
      {(features?.length || additionalLinks?.length) && (
        <div className="grid grid-cols-[5fr_3fr]">

          {/* Features */}
          {features?.length && (
            <div className="reveal px-20 py-16 border-r border-hairline border-border">
              <div className="font-mono text-xs tracking-widest3 uppercase text-gold mb-8">
                Key Features
              </div>
              <ul className="flex flex-col gap-6 list-none">
                {features.map((feature) => (
                  <li key={feature.title} className="flex gap-6 max-w-[70ch]">
                    {/* Dash marker aligned to first line */}
                    <span
                      className="font-mono text-[0.58rem] text-gold mt-[0.35rem] shrink-0"
                      aria-hidden="true"
                    >
                      —
                    </span>
                    <div>
                      <p className="font-body text-[1rem] font-normal text-ink leading-snug mb-1">
                        {feature.title}
                      </p>
                      <p className="font-body text-[0.95rem] font-light text-ink-mid leading-[1.75]">
                        {feature.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Additional links */}
          {additionalLinks?.length && (
            <div className="reveal px-16 py-16">
              <div className="font-mono text-xs tracking-widest3 uppercase text-gold mb-8">
                Links
              </div>
              <ul className="flex flex-col gap-4 list-none">
                {additionalLinks.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 font-body text-[0.95rem] text-ink-mid hover:text-ink transition-colors duration-200"
                      data-cursor-expand
                    >
                      {/* Arrow */}
                      <span
                        className="font-mono text-gold text-[0.65rem] transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        →
                      </span>
                      <span className= "transition-colors duration-200 pb-px">
                        {link.label}
                      </span>
                      {link.note && (
                        <span className="font-mono text-[0.55rem] ml-2 tracking-wide uppercase text-gold text-ink-muted">
                          {link.note}
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </section>
  );
}