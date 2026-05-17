/**
 * src/app/page.tsx
 *
 * Homepage — the root route ("/").
 *
 * This is a Server Component. Data is imported directly from the data module
 * (no fetch required at this stage). If content is later moved to a CMS,
 * replace the imports with async data-fetching calls here.
 *
 * The "use client" directive is NOT used here — instead, scroll-reveal
 * behaviour is encapsulated in the <ScrollRevealWrapper> Client Component
 * so the page itself stays a Server Component and benefits from SSR.
 *
 * Section order mirrors the navigation links:
 *   Hero → About → Projects → Certifications → Contact
 */

import NavBar               from "@/components/layout/NavBar";
import Footer               from "@/components/layout/Footer";
import HeroSection          from "@/components/sections/HeroSection";
import AboutSection         from "@/components/sections/AboutSection";
import ProjectsSection      from "@/components/sections/ProjectsSection";
import CertificationsSection from "@/components/sections/CertificationsSection";
import ContactSection       from "@/components/sections/ContactSection";
import ScrollRevealWrapper  from "@/components/layout/ScrollRevealWrapper";

import { projects, certifications, heroStats } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      {/* Fixed navigation — homepage variant shows anchor links */}
      <NavBar variant="home" issueLabel="Vol. I — 2025" />

      <main>
        {/* ── Hero: full-viewport entry screen ── */}
        <HeroSection stats={heroStats} />

        {/*
         * ScrollRevealWrapper attaches a single IntersectionObserver to the
         * main content area below the hero, triggering `.reveal` elements as
         * they scroll into view.
         */}
        <ScrollRevealWrapper>
          {/* ── About: bio + tech sidebar ── */}
          <AboutSection />

          {/* ── Projects: card grid ── */}
          <ProjectsSection projects={projects} />

          {/* ── Certifications: credential list ── */}
          <CertificationsSection certifications={certifications} />

          {/* ── Contact: centred CTA ── */}
          <ContactSection />
        </ScrollRevealWrapper>
      </main>

      <Footer rightLabel="Illustrations by @artzy.w · Designed with care" />
    </>
  );
}
