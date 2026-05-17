/**
 * tailwind.config.ts
 *
 * Tailwind configuration — extends the default theme with the full editorial
 * design token system. Every colour, font, and spacing decision from the
 * original HTML/CSS prototype is encoded here so Tailwind utility classes
 * reflect the actual design.
 *
 * Structure:
 *   1. Content paths      — tells Tailwind which files to scan for class usage
 *   2. Theme extensions   — colours, fonts, spacing, animation
 *   3. Plugins            — none required for this project
 */

import type { Config } from "tailwindcss";

const config: Config = {
  // ─── 1. Content paths ────────────────────────────────────────────────────
  // Tailwind scans these files and tree-shakes any classes not found in them.
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  // ─── 2. Theme extensions ─────────────────────────────────────────────────
  theme: {
    extend: {

      // ── Colours ────────────────────────────────────────────────────────────
      // Named after what they represent, not their hex values.
      // Mirrors the CSS custom properties in the original tokens.css.
      colors: {
        // Warm off-white backgrounds — the "paper" palette
        cream:       "#faf7f0",   // page background
        parchment:   "#f2ece0",   // card hover / alternate backgrounds
        "warm-white":"#fffdf8",   // lightest surface; button text on dark bg

        // Warm near-blacks — the "ink" palette
        ink: {
          DEFAULT: "#1a1510",     // primary text, headings, filled buttons → `text-ink`
          mid:     "#3d3528",     // secondary text, subheadings            → `text-ink-mid`
          light:   "#7a6e5f",     // captions, muted labels                 → `text-ink-light`
        },

        // Aged gold — the primary brand accent
        gold: {
          DEFAULT: "#b8965a",     // borders, labels, accents → `text-gold`, `border-gold`
          light:   "#d4b07a",     // subtle highlights        → `text-gold-light`
        },

        // Secondary accents
        rust:        "#8b4a2f",   // emphasis, hover cursor ring → `text-rust`
        sage:        "#4a5e4e",   // tech tags, badges           → `text-sage`

        // Hairline borders — very subtle dividers
        border: {
          DEFAULT: "#ddd5c4",     // standard dividers      → `border-border`
          light:   "#ece5d8",     // lighter inside-card    → `border-border-light`
        },
      },

      // ── Font families ──────────────────────────────────────────────────────
      // Three-font editorial system. Loaded via next/font/google in layout.tsx.
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],   // headings
        body:    ["var(--font-cormorant)", "Georgia", "serif"],  // body text
        mono:    ["var(--font-dm-mono)", "Courier New", "monospace"], // labels & tags
      },

      // ── Font sizes ─────────────────────────────────────────────────────────
      fontSize: {
        // Micro mono labels — letter-spacing heavy, always uppercase
        "2xs": ["0.55rem", { lineHeight: "1" }],
        "3xs": ["0.58rem", { lineHeight: "1" }],
        "4xs": ["0.60rem", { lineHeight: "1" }],
        "5xs": ["0.62rem", { lineHeight: "1" }],
        "6xs": ["0.65rem", { lineHeight: "1" }],
      },

      // ── Letter spacing ─────────────────────────────────────────────────────
      letterSpacing: {
        widest2: "0.18em",
        widest3: "0.20em",
        widest4: "0.22em",
      },

      // ── Keyframe animations ────────────────────────────────────────────────
      keyframes: {
        // Entry animation — elements fade up from slightly below their position
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        // Marquee — continuous horizontal scroll for the text band
        marquee: {
          "0%":   { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },

      // ── Named animation utilities ──────────────────────────────────────────
      // Used as `animate-fade-up`, `animate-marquee` in JSX
      animation: {
        "fade-up": "fadeUp 0.8s ease forwards",
        "marquee":  "marquee 22s linear infinite",
      },

      // ── Border width ───────────────────────────────────────────────────────
      // 0.5px is the hairline rule used throughout — not available by default
      borderWidth: {
        "0.5": "0.5px",
      },

      // ── Backdrop blur ──────────────────────────────────────────────────────
      backdropBlur: {
        xs: "4px",
      },
    },
  },

  // ─── 3. Plugins ──────────────────────────────────────────────────────────
  plugins: [],
};

export default config;
