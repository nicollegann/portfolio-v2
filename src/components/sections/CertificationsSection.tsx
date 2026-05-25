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
  const groupedCertifications = certifications.reduce(
    (groups, certification) => {
      const key = certification.organisation;
      if (!groups[key]) {
        groups[key] = [];
      }
      groups[key].push(certification);
      return groups;
    },
    {} as Record<string, Certification[]>
  );

  const organisationOrder: Record<string, number> = {
    "NUS-ISS": 0,
    "Scrum.org": 1,
    "Anthropic": 2,
    "GovTech Digital Academy": 3,
    "Harvard University · edX": 4,
  };

  const certificationGroups = Object.entries(groupedCertifications).sort(
    ([a], [b]) => {
      const orderA = organisationOrder[a] ?? Number.MAX_SAFE_INTEGER;
      const orderB = organisationOrder[b] ?? Number.MAX_SAFE_INTEGER;

      if (orderA !== orderB) {
        return orderA - orderB;
      }

      return a.localeCompare(b);
    }
  );

  return (
    <section
      id="certifications"
      className="grid grid-cols-[1fr_2fr] gap-24 px-20 py-28 border-t border-hairline border-border"
    >
      {/* ── Sidebar ── */}
      <div className="reveal">
        <h2
          className="font-display font-black text-ink leading-[0.95] mb-8 flex items-end gap-4 text-6xl"
        >
          <span>
            Certifications
            <span className="flex items-center gap-6">
              <em className="mt-4 font-normal italic text-ink-mid block text-5xl">& Learning</em>
              <span
                className="font-display font-black text-border-light leading-none select-none text-7xl"
                aria-hidden="true"
              >
              03
              </span>
            </span>
          </span>

          {/* <span
            className="font-display font-black text-border-light leading-none select-none"
            style={{ fontSize: "7rem" }}
            aria-hidden="true"
          >
            03
          </span> */}
        </h2>
        <p className="font-body text-[1rem] font-light italic text-ink-light leading-[1.7]">
          A commitment to continuous growth — keeping up with the latest trends and technologies.
        </p>
      </div>

      {/* ── Grouped certification cards ── */}
      <div className="space-y-4">
        {certificationGroups.map(([organisation, group]) => (
          <details
            key={organisation}
            className="reveal overflow-hidden rounded-[2rem] border border-border-light bg-surface text-ink transition-shadow duration-200 hover:shadow-[0_20px_70px_rgba(15,23,42,0.06)]"
          >
            <summary className="flex items-center justify-between gap-4 px-6 py-5 font-mono text-[0.8rem] uppercase tracking-[0.2em] text-ink-light cursor-pointer list-none transition-colors duration-200 group-open:text-ink">
              <div>
                <span className="block font-bold text-ink">{organisation}</span>
                <span className="block text-[0.75rem] text-ink-light">
                  {group.length} credential{group.length > 1 ? "s" : ""}
                </span>
              </div>

              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-light text-ink-light transition duration-200 group-open:border-ink group-open:text-ink">
                <span className="transition-transform duration-200 group-open:-rotate-180">⌄</span>
              </span>
            </summary>

            <div className="border-t border-border-light bg-white/5 px-6 py-4">
              <ul className="space-y-3">
                {group.map((cert) => (
                  <li
                    key={cert.name}
                    className="flex flex-col gap-3 rounded-2xl border border-border-light bg-white/5 px-4 py-4 transition duration-200 hover:border-ink/20 hover:bg-white/10"
                    data-cursor-expand
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div className="space-y-1">
                        <span className="font-body text-[1rem] font-medium text-ink">
                          {cert.name}
                        </span>
                      </div>

                      {cert.url ? (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-gold no-underline transition-colors duration-200 hover:text-rust"
                        >
                          View ↗
                        </a>
                      ) : (
                        <span className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-border">
                          No link available
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
