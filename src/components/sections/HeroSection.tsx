/**
 * src/components/sections/HeroSection.tsx
 *
 * Full-viewport split hero section. Left column: name, tagline, CTAs.
 * Right column: pull quote, stat row, edition marker.
 *
 * Entry animations are CSS-only (animate-fade-up + animate-delay-* utilities)
 * so they work without JS and don't cause hydration mismatches.
 *
 * This is a Server Component — no client-side state required.
 */

import type { Stat } from "@/lib/types";

interface HeroSectionProps {
  stats: Stat[];
}

export default function HeroSection({ stats }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="min-h-screen grid grid-cols-2 pt-20 relative overflow-hidden"
    >
      {/* ══════════════════════════════════════════════════════════════════════
          LEFT COLUMN — Name · Tagline · CTAs
          ══════════════════════════════════════════════════════════════════════ */}
      <div className="flex flex-col justify-center px-20 py-20 border-r border-hairline border-border relative">

        {/* Eyebrow — "Computer Science, NUS Graduate" */}
        <div className="animate-fade-up animate-delay-300 font-mono text-[0.62rem] tracking-widest4 uppercase text-gold mb-8 flex items-center gap-4">
          {/* Short gold rule before the text */}
          <span className="block w-8 h-px bg-gold" aria-hidden="true" />
          Computer Science, NUS Graduate
        </div>

        {/* Name — two lines, second in italic */}
        <h1 className="animate-fade-up animate-delay-500 font-display font-black text-ink leading-[0.95] mb-1"
            style={{ fontSize: "clamp(3.5rem, 7vw, 6.5rem)" }}>
          Nicolle
          <br />
          <span className="italic font-normal text-ink-mid">Gan</span>
        </h1>

        {/* Tagline */}
        <p className="animate-fade-up animate-delay-700 font-body text-[1.3rem] font-light italic text-ink-light mt-6 max-w-[28rem] leading-relaxed">
          Building things that matter — at the intersection of software
          engineering and the human experience.
        </p>

        {/* CTA row */}
        <div className="animate-fade-up animate-delay-900 flex items-center gap-6 mt-12">
          <a
            href="#projects"
            className="font-mono text-[0.65rem] tracking-widest2 uppercase text-warm-white bg-ink px-8 py-3.5 no-underline transition-colors duration-200 hover:bg-ink-mid"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="font-mono text-[0.65rem] tracking-widest2 uppercase text-ink no-underline flex items-center gap-2 transition-[gap] duration-200 hover:gap-4"
          >
            Let&apos;s talk →
          </a>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          RIGHT COLUMN — Pull quote · Stats · Edition marker
          ══════════════════════════════════════════════════════════════════════ */}
      <div className="flex flex-col px-16 py-20 relative">

        {/* Pull quote — vertically centred */}
        <div className="animate-fade-up animate-delay-1100 my-auto border-l-2 border-gold pl-8">
          <blockquote className="font-display text-[1.8rem] italic font-normal leading-snug text-ink-mid mb-4">
            &ldquo;Hoping to create an impact on the community — and the world —
            through technology.&rdquo;
          </blockquote>
          <cite className="not-italic font-mono text-[0.6rem] tracking-[0.15em] uppercase text-ink-light">
            — Nicolle Gan
          </cite>
        </div>

        {/* Stat row */}
        <div className="animate-fade-up animate-delay-1300 flex gap-12 mt-12 pt-8 border-t border-hairline border-border">
          {stats.map((stat) => (
            <div key={stat.label}>
              <span className="font-display text-[2.4rem] font-bold text-ink leading-none block">
                {stat.value}
              </span>
              <span className="font-mono text-[0.58rem] tracking-[0.15em] uppercase text-ink-light block mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Vertical edition marker — bottom-right, rotated */}
        <span
          className="animate-fade-up animate-delay-1500 absolute bottom-12 right-16 writing-vertical font-mono text-[0.55rem] tracking-widest3 uppercase text-border"
          aria-hidden="true"
        >
          Portfolio · 2025 · Edition One
        </span>
      </div>
    </section>
  );
}
