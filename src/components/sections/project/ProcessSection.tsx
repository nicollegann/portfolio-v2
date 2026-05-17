/**
 * src/components/sections/project/ProcessSection.tsx
 *
 * Four-column process breakdown: Research → Architecture → Build → Testing.
 * Each step has a large ghost number, title, and description.
 * The parchment hover fill is the same wipe-up technique used on project cards.
 */

import type { ProcessStep } from "@/lib/types";

interface ProcessSectionProps {
  steps: ProcessStep[];
}

export default function ProcessSection({ steps }: ProcessSectionProps) {
  return (
    <section className="border-b border-hairline border-border">

      {/* ── Section header ── */}
      <div className="grid grid-cols-2 border-b border-hairline border-border">
        <div className="px-20 py-16 border-r border-hairline border-border">
          <h2 className="reveal font-display font-black text-ink leading-[0.95]"
              style={{ fontSize: "clamp(2.5rem, 4vw, 3.8rem)" }}>
            The
            <em className="font-normal italic text-ink-mid block">Process</em>
          </h2>
        </div>
        <div className="px-20 py-16 flex items-end">
          <p className="reveal font-body text-[1.05rem] font-light italic text-ink-light max-w-[38ch] leading-[1.7]">
            From first principles to final deployment — how we approached
            building a platform for social impact.
          </p>
        </div>
      </div>

      {/* ── Steps grid ── */}
      <div className={`grid grid-cols-${steps.length}`}>
        {steps.map((step, i) => (
          <div
            key={step.number}
            className={[
              "reveal group relative overflow-hidden px-10 py-14",
              "transition-colors duration-[350ms]",
              i < steps.length - 1 ? "border-r border-hairline border-border" : "",
            ].join(" ")}
            data-cursor-expand
          >
            {/* Parchment hover fill */}
            <div
              className="absolute inset-0 bg-parchment translate-y-full transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 z-0"
              aria-hidden="true"
            />

            <div className="relative z-10">
              {/* Ghost step number */}
              <div
                className="font-display font-black text-border-light leading-none mb-[-0.5rem] select-none transition-colors duration-[350ms] group-hover:text-border"
                style={{ fontSize: "5rem" }}
                aria-hidden="true"
              >
                {step.number}
              </div>

              <h3 className="font-display text-[1.2rem] font-semibold text-ink leading-snug mb-3">
                {step.title}
              </h3>
              <p className="font-body text-[0.95rem] font-light text-ink-light leading-[1.75]">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
