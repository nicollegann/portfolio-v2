/**
 * src/app/layout.tsx
 *
 * Root layout — wraps every page in the app.
 *
 * Responsibilities:
 *   1. Load Google Fonts via next/font (zero layout shift, self-hosted)
 *   2. Inject font CSS variables so Tailwind's fontFamily utilities work
 *   3. Apply the grain overlay pseudo-element to <body>
 *   4. Render <CustomCursor> once so it's present on all pages
 *   5. Define default page metadata (overridable per-page)
 */

import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, DM_Mono } from "next/font/google";
import CustomCursor from "@/components/layout/CustomCursor";
import "@/styles/globals.css";

// ─── Font loading ─────────────────────────────────────────────────────────────
// next/font downloads and self-hosts the fonts at build time — no runtime
// Google Fonts request, no FOUT, no privacy-leaking third-party calls.

const playfair = Playfair_Display({
  subsets:  ["latin"],
  variable: "--font-playfair",   // matches tailwind.config.ts fontFamily.display
  // Include all weights used across the site
  weight:   ["400", "600", "700", "900"],
  style:    ["normal", "italic"],
});

const cormorant = Cormorant_Garamond({
  subsets:  ["latin"],
  variable: "--font-cormorant",  // matches tailwind.config.ts fontFamily.body
  weight:   ["300", "400", "500"],
  style:    ["normal", "italic"],
});

const dmMono = DM_Mono({
  subsets:  ["latin"],
  variable: "--font-dm-mono",    // matches tailwind.config.ts fontFamily.mono
  weight:   ["300", "400"],
  style:    ["normal"],
});

// ─── Page metadata ────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: {
    // Default title for pages that don't set their own
    default:  "Nicolle — Portfolio",
    // Template used by child pages: "HelpLah — Nicolle Gan"
    template: "%s — Nicolle",
  },
  description:
    "Computer Science graduate from NUS. Building things that matter at the intersection of software engineering and the human experience.",
  openGraph: {
    type:      "website",
    locale:    "en_SG",
    siteName:  "Nicolle - Portfolio",
  },
};

// ─── Layout component ─────────────────────────────────────────────────────────

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      // Inject all three font CSS variables onto <html> so they cascade
      className={`${playfair.variable} ${cormorant.variable} ${dmMono.variable}`}
    >
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon/favicon.svg" />
      </head>
      <body
        /*
         * grain-overlay — the class that powers the body::before grain texture
         * (defined in globals.css). Applied here so every page has the texture
         * without each page needing to declare it.
         */
        className="grain-overlay"
      >
        {/* Custom cursor — rendered once, present on all pages */}
        <CustomCursor />

        {/* Page content */}
        {children}
      </body>
    </html>
  );
}
