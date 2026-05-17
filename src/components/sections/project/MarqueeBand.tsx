/**
 * src/components/sections/project/MarqueeBand.tsx
 *
 * Continuously scrolling text band between the hero and overview sections.
 * Uses the `animate-marquee` Tailwind animation defined in tailwind.config.ts.
 *
 * The inner content is duplicated so the loop is seamless — when the first
 * copy exits the left edge, the second copy (identical) has already taken its
 * place and the loop restarts invisibly.
 */

interface MarqueeBandProps {
  /** Tech tags to display in the band */
  tags: string[];
  /** Project title shown as a gold accent */
  title: string;
}

export default function MarqueeBand({ tags, title }: MarqueeBandProps) {
  // Build one set of items — duplicated below for the seamless loop
  const items = [
    { text: title,          accent: true  },
    ...tags.map((t) =>     ({ text: t, accent: false })),
    { text: "✦",           accent: true  },
    { text: "Singapore",   accent: false },
    { text: "Open Source", accent: false },
    { text: "✦",           accent: true  },
  ];

  return (
    <div
      className="overflow-hidden border-b border-hairline border-border py-4 bg-parchment"
      aria-hidden="true"  // purely decorative
    >
      {/* animate-marquee scrolls this div continuously left */}
      <div className="flex whitespace-nowrap animate-marquee">
        {/* First copy */}
        {items.map((item, i) => (
          <span
            key={`a-${i}`}
            className={[
              "font-mono text-[0.6rem] tracking-widest3 uppercase px-10",
              item.accent ? "text-gold" : "text-ink-light",
            ].join(" ")}
          >
            {item.text}
          </span>
        ))}
        {/* Second copy — makes the loop seamless */}
        {items.map((item, i) => (
          <span
            key={`b-${i}`}
            className={[
              "font-mono text-[0.6rem] tracking-widest3 uppercase px-10",
              item.accent ? "text-gold" : "text-ink-light",
            ].join(" ")}
          >
            {item.text}
          </span>
        ))}
      </div>
    </div>
  );
}
