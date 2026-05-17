/**
 * src/components/sections/project/OutcomesSection.tsx
 *
 * Impact & Outcomes section — a label on the left and stat cards on the right.
 * Each stat has a gold top border (2px) that turns rust on hover.
 */

import type { Stat } from "@/lib/types";

interface OutcomesSectionProps {
  outcomes: Stat[];
}

export default function OutcomesSection({ outcomes }: OutcomesSectionProps) {
  return (
    <section className="flex gap-20 px-20 py-20 border-b border-hairline border-border items-start">

      {/* ── Label ── */}
      <div className="reveal shrink-0 w-48">
        <h3 className="font-display font-black text-ink leading-[0.95]"
            style={{ fontSize: "2.5rem" }}>
          Impact
          <em className="font-normal italic text-ink-mid block">& Outcomes</em>
        </h3>
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-3 gap-8 flex-1">
        {outcomes.map((stat) => (
          <div
            key={stat.label}
            className="reveal group border-t-2 border-gold pt-6 transition-[border-color] duration-200 hover:border-rust"
            data-cursor-expand
          >
            <span className="font-display text-[3.5rem] font-bold text-ink leading-none block mb-1.5">
              {stat.value}
            </span>
            <span className="font-mono text-[0.6rem] tracking-[0.15em] uppercase text-ink-light block mb-3">
              {stat.label}
            </span>
            {stat.description && (
              <p className="font-body text-[0.95rem] font-light text-ink-light leading-[1.65]">
                {stat.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
