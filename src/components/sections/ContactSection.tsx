/**
 * src/components/sections/ContactSection.tsx
 *
 * Contact section — centred layout with a large decorative background word.
 *
 * The giant "Hello" text behind the content uses pointer-events-none and
 * user-select-none so it's purely decorative and doesn't interfere with
 * the actual contact links.
 */

import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

const CONTACT_LINKS = [
  { label: "Send a Message", href: "mailto:hello@nicollegann.com", icon: FaEnvelope },
  { label: "LinkedIn",       href: "https://www.linkedin.com/in/nicolle-gan/", icon: FaLinkedin },
  { label: "GitHub",         href: "https://github.com/nicollegann", icon: FaGithub },
] as const;

type ContactLink = (typeof CONTACT_LINKS)[number];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative px-20 py-28 border-t border-hairline border-border text-center overflow-hidden"
    >
      {/* ── Decorative background word ── */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display font-black text-border-light leading-none opacity-60 pointer-events-none select-none whitespace-nowrap"
        style={{ fontSize: "18vw" }}
        aria-hidden="true"
      >
        Hello
      </div>

      {/* ── Content (above the background word) ── */}
      <div className="reveal relative z-10" data-reveal-delay="0">
        <h2 className="font-display text-[3.5rem] font-normal italic text-ink mb-2 leading-snug">
          Let&apos;s build
          <br />
          something together.
        </h2>

        <p className="font-body text-[1.1rem] font-light text-ink-light mb-10">
          I&apos;d love to hear from you — whether it&apos;s a project, an
          opportunity, or just a conversation.
        </p>

        {/* Contact link buttons */}
        <div className="flex justify-center gap-8">
          {CONTACT_LINKS.map(({ label, href, icon: Icon }: ContactLink) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              className="inline-flex items-center justify-center gap-3 font-mono text-[0.65rem] tracking-widest3 uppercase text-ink no-underline px-8 py-3.5 border border-hairline border-ink transition-[background,color] duration-200 hover:bg-ink hover:text-warm-white"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
