/**
 * src/components/sections/AboutSection.tsx
 *
 * About section — two-column layout:
 *   Left:  decorative section number + technology list sidebar
 *   Right: heading, bio paragraphs, ornamental rule, interest tags
 *
 * All interior elements carry the `.reveal` class so they animate in via
 * useScrollReveal when the section enters the viewport. The ref is attached
 * to the wrapping <section> element in the parent page.
 */

const TECHNOLOGIES = [
  "Java", "JavaScript", "Python", "SQL",
  "React", "Next.js", "Django", "HTML & CSS",
];

const INTERESTS = [
  "Software Engineering",
  "Cyber Security",
  "Cloud Technologies",
  "AI",
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="grid grid-cols-[1fr_2fr] gap-24 px-20 py-28 border-t border-hairline border-border"
    >
      {/* ── Left sidebar ── */}
      <div className="relative">
        {/* Ghost section number — purely decorative */}
        <div
          className="font-display font-black text-border-light leading-none mb-[-1rem] select-none"
          style={{ fontSize: "7rem" }}
          aria-hidden="true"
        >
          01
        </div>

        {/* Sidebar heading */}
        <div className="mt-4 mb-8 pt-4 pl-2 font-display text-[1.35rem] font-semibold tracking-widest3 uppercase text-ink border-b border-hairline border-border">
          Technologies
        </div>

        {/* Technology list */}
        <ul className="reveal flex flex-col gap-2.5 list-none">
          {TECHNOLOGIES.map((tech) => (
            <li
              key={tech}
              className="font-mono text-[0.7rem] tracking-[0.08em] text-ink-light flex items-center gap-2.5 transition-[color,gap] duration-200 hover:text-ink hover:gap-4"
              data-cursor-expand
            >
              {/* Gold dash */}
              <span className="text-gold text-[0.5rem]" aria-hidden="true">—</span>
              {tech}
            </li>
          ))}
        </ul>
      </div>

      {/* ── Right body ── */}
      <div>
        <h2 className="reveal font-display text-[2.8rem] font-normal leading-snug text-ink mb-6">
          A builder, a learner,
          <br />
          an <em className="italic text-rust">innovator.</em>
        </h2>

        <p className="reveal font-body text-[1.1rem] font-light text-ink-mid leading-[1.85] max-w-[70ch] text-justify mb-5">
          Hey there — I&apos;m Nicolle (yes, with double Ls!). I&apos;m a
          Computer Science graduate from the National University of Singapore
          with a passion for crafting meaningful digital experiences.
        </p>

        <p className="reveal font-body text-[1.1rem] font-light text-ink-mid leading-[1.85] max-w-[70ch] text-justify mb-5">
          I believe that great technology isn&apos;t just functional — it&apos;s
          thoughtful. I bring that perspective to every project, combining
          technical rigour with an eye for what actually matters to people.
        </p>

        <p className="reveal font-body text-[1.1rem] font-light text-ink-mid leading-[1.85] max-w-[70ch] text-justify mb-5">
          My current interests include cloud technologies, cybersecurity and AI. 
        </p>

        {/* Ornamental divider */}
        <div
          className="reveal flex items-center justify-start gap-4 my-8"
          aria-hidden="true"
        >
          <span className="block w-12 h-px bg-gold" />
          <span className="text-gold text-[0.7rem]">✦</span>
          <span className="block w-12 h-px bg-gold" />
        </div>

        {/* Interest tags */}
        <div className="reveal flex flex-wrap gap-4 mt-4">
          {INTERESTS.map((interest) => (
            <span
              key={interest}
              className="font-mono text-[0.6rem] tracking-[0.15em] uppercase text-rust border border-hairline border-rust px-3.5 py-1.5 transition-[background,color] duration-200 hover:bg-rust hover:text-warm-white"
              data-cursor-expand
            >
              {interest}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
