# Nicolle Gan — Portfolio

Editorial magazine-style personal portfolio built with **Next.js 14** (App Router) and **Tailwind CSS**.

Link: https://nicollegan-portfolio-v2.vercel.app/

---

## Getting started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
# → open http://localhost:3000

# Production build
npm run build
npm start
```

---

## Project structure

```
nicolle-portfolio-next/
│
├── src/
│   ├── app/                          # Next.js App Router — routes & layouts
│   │   ├── layout.tsx                # Root layout: fonts, metadata, cursor, grain
│   │   ├── page.tsx                  # Homepage (/)
│   │   └── projects/
│   │       └── [slug]/
│   │           └── page.tsx          # Dynamic project detail page (/projects/helplah)
│   │
│   ├── components/
│   │   ├── layout/                   # Site-wide structural components
│   │   │   ├── CustomCursor.tsx      # Two-element custom cursor (dot + lagging ring)
│   │   │   ├── NavBar.tsx            # Fixed top nav (home variant + project variant)
│   │   │   ├── Footer.tsx            # Simple site footer
│   │   │   └── ScrollRevealWrapper.tsx  # Client boundary for IntersectionObserver
│   │   │
│   │   ├── sections/                 # Page-level section components
│   │   │   ├── HeroSection.tsx       # Full-viewport split hero (homepage)
│   │   │   ├── AboutSection.tsx      # Bio + technology sidebar
│   │   │   ├── ProjectsSection.tsx   # Project card grid
│   │   │   ├── CertificationsSection.tsx
│   │   │   ├── ContactSection.tsx
│   │   │   │
│   │   │   └── project/              # Project detail page sections
│   │   │       ├── ProjectHero.tsx   # Title + metadata sidebar
│   │   │       ├── MarqueeBand.tsx   # Scrolling tech/theme ticker
│   │   │       ├── ProjectOverview.tsx  # Body copy + contributions sidebar
│   │   │       ├── ProcessSection.tsx   # 4-column process steps
│   │   │       ├── LearningsSection.tsx # Challenges & takeaways
│   │   │       ├── OutcomesSection.tsx  # Impact statistics
│   │   │       └── NextProjectSection.tsx  # Teaser for the next project
│   │   │
│   │   └── ui/                       # Small reusable UI components
│   │       └── ProjectCard.tsx       # Homepage project card with hover-wipe
│   │
│   ├── lib/                          # Data, types, and hooks
│   │   ├── types.ts                  # TypeScript interfaces for all data shapes
│   │   ├── data.ts                   # All site content — single source of truth
│   │   └── hooks/
│   │       ├── useCursor.ts          # Mouse tracking + ring interpolation
│   │       └── useScrollReveal.ts    # IntersectionObserver for .reveal elements
│   │
│   └── styles/
│       └── globals.css               # Tailwind directives + global utilities
│
├── tailwind.config.ts                # Design token system (colours, fonts, animation)
├── next.config.js
├── tsconfig.json
└── package.json
```

---

## Design system

### Colour palette

| Token           | Hex       | Usage                          |
|-----------------|-----------|-------------------------------|
| `cream`         | `#faf7f0` | Page background                |
| `parchment`     | `#f2ece0` | Card hover / alternate bg      |
| `ink`           | `#1a1510` | Primary text, headings         |
| `ink-mid`       | `#3d3528` | Secondary text                 |
| `ink-light`     | `#7a6e5f` | Captions, muted labels         |
| `gold`          | `#b8965a` | Accents, borders, labels       |
| `rust`          | `#8b4a2f` | Emphasis, hover cursor         |
| `sage`          | `#4a5e4e` | Tech tags                      |
| `border`        | `#ddd5c4` | Hairline dividers              |

### Typography

| Role    | Font                 | Tailwind class    |
|---------|----------------------|-------------------|
| Display | Playfair Display     | `font-display`    |
| Body    | Cormorant Garamond   | `font-body`       |
| Labels  | DM Mono              | `font-mono`       |

---

## Adding a new project

1. **Add to `src/lib/data.ts`**
   - Add a `Project` entry to the `projects` array (homepage card)
   - Add a `ProjectDetail` entry to `projectDetails` (detail page)

2. **The route is automatic** — Next.js generates `/projects/your-slug` from `generateStaticParams()` in `src/app/projects/[slug]/page.tsx`.

No other files need to change.

---

## Deployment

The site is deployed to [Vercel](https://vercel.com), which is optimised for the full Next.js feature set.

```bash
npx vercel
```

---
This portfolio site is an evolved version from my original site, and is co-built and designed with Claude.

Visit the OG portfolio site here: https://portfolio-nicollegann.vercel.app/
