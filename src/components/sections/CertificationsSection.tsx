/**
 * src/components/sections/CertificationsSection.tsx
 *
 * Certifications section — two-column layout:
 *   Left:  heading ("Credentials & Learning") + blurb
 *   Right: scrollable list of cert rows, each with name, org, and optional link
 *
 * Each cert row nudges right on hover (transition-[padding-left]) to give a
 * subtle directional motion cue without being distracting.
 */

import type { Certification } from "@/lib/types";

interface CertificationsSectionProps {
  certifications: Certification[];
}

export default function CertificationsSection({
  certifications,
}: CertificationsSectionProps) {
  return (
    <section
      id="certifications"
      className="grid grid-cols-[1fr_2fr] gap-24 px-20 py-28 border-t border-hairline border-border"
    >
      {/* ── Sidebar ── */}
      <div className="reveal">
        <h2 className="font-display font-black text-ink leading-[0.95] mb-8"
            style={{ fontSize: "3rem" }}>
          Credentials
          <em className="font-normal italic text-ink-mid block">& Learning</em>
        </h2>
        <p className="font-body text-[1rem] font-light italic text-ink-light leading-[1.7]">
          A commitment to continuous growth — from Scrum to security, Harvard
          to GovTech.
        </p>
      </div>

      {/* ── Cert list ── */}
      <ul className="flex flex-col list-none">
        {certifications.map((cert, i) => (
          <li
            key={cert.name}
            className={[
              "reveal flex items-baseline justify-between gap-8",
              "py-6 border-b border-hairline border-border-light",
              "transition-[padding-left] duration-[250ms] ease-out",
              "hover:pl-4",
              i === 0 ? "border-t border-hairline border-border-light" : "",
            ].join(" ")}
            data-cursor-expand
          >
            {/* Name + organisation */}
            <div className="flex flex-col gap-1">
              <span className="font-body text-[1.05rem] font-normal text-ink">
                {cert.name}
              </span>
              <span className="font-mono text-[0.58rem] tracking-[0.12em] uppercase text-ink-light">
                {cert.organisation}
              </span>
            </div>

            {/* Optional credential link */}
            {cert.url ? (
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[0.58rem] tracking-[0.12em] uppercase text-gold no-underline whitespace-nowrap transition-colors duration-200 hover:text-rust"
              >
                View ↗
              </a>
            ) : (
              /* Placeholder to keep alignment consistent */
              <span className="font-mono text-[0.58rem] text-border whitespace-nowrap">
                View ↗
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
