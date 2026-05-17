/**
 * src/components/sections/project/LearningsSection.tsx
 *
 * Two-column split: Challenges (left) | Learnings / Takeaways (right).
 * Each item has a gold number, a bold lead phrase, and a full explanation.
 */

import type { LearningItem } from "@/lib/types";

interface LearningsSectionProps {
  challenges: LearningItem[];
  learnings:  LearningItem[];
}

/** Reusable item renderer for both columns */
function LearningItemRow({ item }: { item: LearningItem }) {
  return (
    <div className="grid grid-cols-[2rem_1fr] gap-4 py-6 border-b border-hairline border-border-light last:border-0 first:pt-0">
      <span className="font-mono text-[0.58rem] text-gold mt-0.5">
        {item.number}
      </span>
      <p className="font-body text-[1rem] font-light text-ink-mid leading-[1.75]">
        <strong className="font-medium text-ink italic">{item.lead}</strong>{" "}
        {item.body}
      </p>
    </div>
  );
}

export default function LearningsSection({
  challenges,
  learnings,
}: LearningsSectionProps) {
  return (
    <section className="grid grid-cols-2 border-b border-hairline border-border">

      {/* ── Left: Challenges ── */}
      <div className="reveal px-20 py-20 border-r border-hairline border-border">
        <h3 className="font-display text-[1.8rem] font-normal leading-snug text-ink mb-10">
          Challenges we{" "}
          <em className="italic text-rust">navigated</em>
        </h3>
        {challenges.map((item) => (
          <LearningItemRow key={item.number} item={item} />
        ))}
      </div>

      {/* ── Right: Learnings ── */}
      <div className="reveal px-20 py-20">
        <h3 className="font-display text-[1.8rem] font-normal leading-snug text-ink mb-10">
          What I <em className="italic text-rust">took away</em>
        </h3>
        {learnings.map((item) => (
          <LearningItemRow key={item.number} item={item} />
        ))}
      </div>
    </section>
  );
}
