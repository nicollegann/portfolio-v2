/**
 * src/components/layout/Footer.tsx
 *
 * Simple site footer. Two text labels separated by a hairline rule.
 * Accepts an optional right-side label so project pages can display
 * the project number while the homepage shows the illustration credit.
 */

interface FooterProps {
  rightLabel?: string;
}

export default function Footer({
  rightLabel = "Illustrations by @artzy.w · Designed with care",
}: FooterProps) {
  return (
    <footer className="flex items-center px-20 py-8 border-t border-hairline border-border">
      <p className="font-mono text-[0.58rem] tracking-[0.12em] uppercase text-ink-light whitespace-nowrap">
        © {new Date().getFullYear()} Nicolle Gan
      </p>

      {/* Hairline rule that fills the space between the two labels */}
      <div className="flex-1 h-px mx-8 bg-border-light" aria-hidden="true" />

      <p className="font-mono text-[0.58rem] tracking-[0.12em] uppercase text-ink-light whitespace-nowrap">
        {rightLabel}
      </p>
    </footer>
  );
}
