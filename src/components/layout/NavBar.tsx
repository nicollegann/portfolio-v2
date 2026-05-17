/**
 * src/components/layout/NavBar.tsx
 *
 * Fixed top navigation bar shared across all pages.
 *
 * Props:
 *   - variant: "home"    → shows the anchor link list (About, Work, …)
 *              "project" → shows a "← All Work" back link instead
 *   - issueLabel: the right-side edition marker (e.g. "Vol. I — 2025")
 *
 * The frosted-glass effect (semi-transparent + backdrop blur) is achieved
 * with Tailwind's `bg-cream/90 backdrop-blur-sm` utilities.
 */

import Link from "next/link";

interface NavBarProps {
  variant?: "home" | "project";
  issueLabel?: string;
}

// Homepage anchor links
const HOME_LINKS = [
  { label: "About",       href: "#about"          },
  { label: "Work",        href: "#projects"        },
  { label: "Credentials", href: "#certifications"  },
  { label: "Contact",     href: "#contact"         },
] as const;

export default function NavBar({
  variant     = "home",
  issueLabel  = "Vol. I — 2025",
}: NavBarProps) {
  return (
    <nav
      className={[
        "fixed top-0 left-0 right-0 z-[100]",
        "flex items-center justify-between",
        "px-12 py-6",
        "bg-cream/90 backdrop-blur-sm",
        "border-b border-hairline border-border",
      ].join(" ")}
    >
      {/* ── Logo ── */}
      <Link
        href="/"
        className="font-display text-[1.1rem] font-normal tracking-[0.12em] uppercase text-ink no-underline"
      >
        N. Gan
      </Link>

      {/* ── Centre: anchor nav or back link ── */}
      {variant === "home" ? (
        <ul className="flex gap-10 list-none">
          {HOME_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="font-mono text-[0.65rem] tracking-widest2 uppercase text-ink-light no-underline transition-colors duration-200 hover:text-ink"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <Link
          href="/#projects"
          className="font-mono text-[0.62rem] tracking-widest2 uppercase text-ink-light no-underline flex items-center gap-2 transition-[color,gap] duration-200 hover:text-ink hover:gap-3"
        >
          <span>←</span> All Work
        </Link>
      )}

      {/* ── Issue label ── */}
      <span className="font-mono text-[0.6rem] tracking-[0.1em] text-ink-light">
        {issueLabel}
      </span>
    </nav>
  );
}
