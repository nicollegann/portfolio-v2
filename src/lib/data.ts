/**
 * src/lib/data.ts
 *
 * Single source of truth for all site content.
 *
 * Keeping data here (rather than hard-coding it in components) means:
 *   - Content updates don't require touching component code
 *   - The same data can be consumed by multiple pages/components
 *   - It's trivial to migrate to a CMS (e.g. Contentlayer, Sanity) later
 *
 * Sections:
 *   1. Projects         — homepage grid + detail pages
 *   2. Certifications   — credentials section
 *   3. Hero stats       — three numbers in the homepage hero
 *   4. Project details  — full content for each project detail page
 */

import type { Project, Certification, Stat, ProjectDetail } from "./types";

// ─── 1. Projects (homepage grid) ─────────────────────────────────────────────

export const projects: Project[] = [
  {
    slug: "helplah",
    number: "No. 001",
    title: "HelpLah",
    description:
      "A centralised web platform for discovering and managing volunteer opportunities across Singapore — technology in service of community.",
    tags: ["Java", "React", "Ant Design"],
    featured: true,
    githubUrl: "https://github.com/nicollegann/HelpLah-NUSISS-SWE5006",
  },
  {
    slug: "portfolio",
    number: "No. 002",
    title: "Portfolio v1",
    description:
      "A personal space to share my projects — designed and built from scratch. This was the very first version of my portfolio, built in 2021 as a learning project and later replaced by the current version (which you're looking at right now!).",
    tags: ["Next.js", "Tailwind CSS"],
    liveUrl: "https://portfolio-nicollegann.vercel.app",
  },
  {
    slug: "tutor-manager",
    number: "No. 003",
    title: "Tutor Manager",
    description:
      "A tutoring management system that simplifies administrative tasks for admins and tutors alike.",
    tags: ["React", "Material UI", "Firebase"],
    githubUrl: "https://github.com/nicollegann/Orbital",
  },
  {
    slug: "tutor-manager-v2",
    number: "No. 004",
    title: "Tutor Manager v2",
    description:
      "An evolved platform providing a common ground for tutors and students to manage academic life seamlessly.",
    tags: ["Django", "JavaScript", "Bootstrap"],
    githubUrl: "https://github.com/nicollegann/cs50-capstone",
  },
  {
    slug: "harmonia",
    number: "No. 005",
    title: "Harmonia",
    description:
      "A desktop application helping students orchestrate their academic and non-academic tasks with clarity.",
    tags: ["Java", "JavaFX"],
    githubUrl: "https://github.com/nicollegann/tp",
  }
];

// ─── 2. Certifications ───────────────────────────────────────────────────────

export const certifications: Certification[] = [
  {
    name: "Building with the Claude API",
    organisation: "Anthropic",
    url: "https://verify.skilljar.com/c/83t7dzdw79mi"
  },
  {
    name: "Claude 101",
    organisation: "Anthropic",
    url: "https://verify.skilljar.com/c/minw97r7aaq7"
  },
  {
    name: "Cloud Native Solutions",
    organisation: "NUS-ISS",
    url: "https://www.credential.net/e7edbf70-5968-462a-99fd-7cb1d6f7eb61#acc.g0j2bUC7"
  },
  {
    name: "Platform Engineering",
    organisation: "NUS-ISS",
    url: "https://www.credential.net/386e20f0-e5d9-4c15-935e-a0fef3daedff#acc.BmME3qf4"
  },
  {
    name: "Architecting Software Systems",
    organisation: "NUS-ISS",
    url: "https://www.credential.net/466458ab-2b5e-4f39-83f1-1b56240bbef6#acc.N72LCaWS"
  },
  {
    name: "Graduate Certificate in Designing Modern Software Systems",
    organisation: "NUS-ISS",
    url: "https://www.credential.net/0aaffbc2-b537-4816-a99f-26f78f916cbc#acc.w6EJfnMA"
  },
  {
    name: "Professional Scrum Developer I",
    organisation: "Scrum.org",
    url: "https://www.credly.com/badges/d4aa7521-571c-4dda-8fec-f1ca1ff1db1e",
  },
  {
    name: "ICT Assessment — Software Developer",
    organisation: "GovTech Digital Academy",
    url: "https://drive.google.com/file/d/1M72L4gqboun70a-zF2jTU7EO-PycHtCP/view"
  },
  {
    name: "DevSecOps Engineering and Automation",
    organisation: "NUS-ISS",
    url: "https://www.credential.net/541933c0-c0cb-40ea-8f03-8dd535847b6d#acc.EjBcY8So"
  },
  {
    name: "Software Design Patterns",
    organisation: "NUS-ISS",
    url: "https://www.credential.net/088615f8-2ff7-4ccd-9fa0-1f921853557b#acc.5X014S93"
  },
  {
    name: "Software Analysis & Design",
    organisation: "NUS-ISS",
    url: "https://www.credential.net/1c55d3e2-09ad-4d1d-96ac-0eebce1af565#acc.gp5tb8yJ"
  },
  {
    name: "Essential Practices for Agile Teams",
    organisation: "NUS-ISS",
    url: "https://www.credential.net/77a78c09-a51a-4613-8b0f-7386a557d9dc#acc.RxCOAkUi"
  },
  {
    name: "CS50 Web Programming with Python & JS",
    organisation: "Harvard University · edX",
    url: "https://courses.edx.org/certificates/6e9dd424b4eb4a0295e9153f89af08d4",
  }
];

// ─── 3. Hero stats ───────────────────────────────────────────────────────────

export const heroStats: Stat[] = [
  { value: "5+",  label: "Projects Developed" },
  { value: "13+",  label: "Certifications"   },
  { value: "8+",  label: "Technologies"     },
];

// ─── 4. Project details ──────────────────────────────────────────────────────

export const projectDetails: Record<string, ProjectDetail> = {

  helplah: {
    // ── Base fields (mirrors projects array) ──
    slug:        "helplah",
    number:      "No. 001",
    title:       "HelpLah",
    description: "A centralised web platform for discovering and managing volunteer opportunities across Singapore.",
    tags:        ["Java", "Spring Boot", "React", "Ant Design", "REST API", "MySQL"],
    featured:    true,
    githubUrl:   "https://github.com/nicollegann",

    // ── Detail-page fields ──
    category: "Community Technology",
    year:     "2025",
    type:     "Full-Stack Web Application",
    scope:    "Team Project, NUS-ISS",

    overviewParagraphs: [
      "Singapore has a vibrant volunteer community, but finding the right opportunity often meant trawling through scattered social media posts, charity websites, and word of mouth. There was no single, reliable place to discover, filter, and apply for volunteering roles.",
      "HelpLah was built to change that — a unified digital platform where charities and non-profits can list opportunities, and volunteers can browse, bookmark, and apply with ease.",
      "The platform facilitates both sides of the volunteering equation: enabling users to browse and sign up for events, while equipping event organisers with tools to create, manage and track those events."
    ],
    pullQuote:
      "Technology should lower the barrier to doing good — not raise it.",

    contributions: [
      "Frontend architecture (React)",
      "UI component system",
      "Search & filter module",
      "Application flow design",
      "Backend API integration",
      "Responsive layout work",
    ],

    themes: ["Social Good", "Civic Tech", "Community"],

    screenshotUrl:     "/images/projects/helplah-screenshot.png",
    screenshotCaption: "HelpLah — Manage User Accounts page",

    features: [
      {
        title: "Role-Based Access Control",
        description:
          "Role-based registration and login allow volunteers and organisers to securely access features tailored to their responsibilities to create a more personalised and streamlined experience.",
      },
      {
        title: "Volunteer Event Discovery",
        description:
          "Users can browse available volunteering opportunities, explore event details, and sign up directly through the platform with minimal friction.",
      },
      {
        title: "Event Management for Organisers",
        description:
          "Organisers can create, edit, and manage volunteer events through a dedicated dashboard, making it easier to coordinate activities and oversee participation.",
      },
      {
        title: "Volunteer Tracking & Coordination",
        description:
          "Track volunteer sign-ups and participation in real time, helping organisers manage attendance and maintain better oversight of event operations.",
      },
      {
        title: "Real-Time Notifications",
        description:
          "Integrated notifications keep users informed about important updates, including event registrations, changes, and organiser announcements.",
      },
    ],
 
    additionalLinks: [
      {
        label: "GitHub Repository",
        url:   "https://github.com/nicollegann/HelpLah-NUSISS-SWE5006",
        note:  "Source",
      },
      {
        label: "Slides",
        url:   "https://drive.google.com/file/d/15I0r8e46du3tYa0A_1ILRsTIe48n9mGp/view",
        note:  "Presentation",
      },
    ],

    processSteps: [
      {
        number: "01",
        title: "Research & Scoping",
        description:
          "Interviewed volunteers and charity admins to map pain points. Defined core user journeys for both sides of the platform.",
      },
      {
        number: "02",
        title: "Architecture Design",
        description:
          "Designed a RESTful Java backend with clearly separated concerns — services, repositories, and controllers — alongside a component-driven React frontend.",
      },
      {
        number: "03",
        title: "Iterative Build",
        description:
          "Shipped in two-week sprints. Built the listings directory first, then layered in user accounts, applications, and admin dashboards progressively.",
      },
      {
        number: "04",
        title: "Testing & Polish",
        description:
          "Conducted usability testing with real volunteers. Refined the search and filter UX, improved mobile responsiveness, and hardened API endpoints.",
      },
    ],

    challenges: [
      {
        number: "01",
        lead: "Dual user model complexity.",
        body: "Supporting two distinct user types — volunteers and org admins — with different permissions, dashboards, and workflows within a single codebase required careful API design and frontend routing strategy.",
      },
      {
        number: "02",
        lead: "Search relevance.",
        body: "Building a search and filter system that was actually useful meant going beyond simple keyword matching — we factored in location proximity, availability windows, and skill alignment.",
      },
      {
        number: "03",
        lead: "State management at scale.",
        body: "As the React app grew, prop drilling became unwieldy. Restructuring around Context API mid-sprint taught us to plan component boundaries from the start.",
      },
    ],

    learnings: [
      {
        number: "01",
        lead: "Full-stack thinking.",
        body: "Working across the Java backend and React frontend gave me genuine appreciation for how API contract decisions ripple through the entire product experience.",
      },
      {
        number: "02",
        lead: "Design for real users.",
        body: "Testing with actual volunteers mid-build changed our information architecture completely. Real usage patterns rarely match assumptions.",
      },
      {
        number: "03",
        lead: "Agile in practice.",
        body: "Shipping iteratively — even imperfect — keeps the team aligned and surfaces integration issues early. Waiting for 'perfect' creates bigger problems downstream.",
      },
    ],

    outcomes: [
      {
        value: "A-",
        label: "Module grade achieved",
        description:
          "Recognised for technical depth, code quality, and the social relevance of the platform's real-world application.",
      },
    ],

    nextProject: {
      slug:        "harmonia",
      title:       "Harmonia",
      subtitle:    "Desktop App",
      description: "A desktop application helping students orchestrate their academic and non-academic life with clarity and calm.",
      tags:        ["Java", "JavaFX", "Desktop"],
    },
  },

  harmonia: {
    slug:        "harmonia",
    number:      "No. 004",
    title:       "Harmonia",
    description: "A desktop application helping students orchestrate their academic and non-academic tasks with clarity.",
    tags:        ["Java", "JavaFX"],
    category:    "Productivity",
    year:        "2022",
    type:        "Desktop Application",
    scope:       "Team Project, NUS",
    overviewParagraphs: [
      "University students juggle lectures, assignments, CCAs, and personal commitments — often across a mess of spreadsheets, sticky notes, and chat reminders. Harmonia was designed to bring all of it into one calm, organised space.",
      "Built in Java with a JavaFX UI, Harmonia lets students log tasks, set deadlines, and track progress — with enough structure to be genuinely useful without being overwhelming.",
    ],
    pullQuote: "Clarity is a feature, not a nice-to-have.",
    contributions: ["Core task management module", "UI layout & JavaFX styling", "Deadline reminder system"],
    themes: ["Productivity", "Student Life"],
    processSteps: [
      { number: "01", title: "Requirements", description: "Surveyed NUS students on their productivity pain points and existing tool habits." },
      { number: "02", title: "Design", description: "Wireframed the task management interface, prioritising a calm, uncluttered layout." },
      { number: "03", title: "Build", description: "Implemented the Java backend and JavaFX UI with OOP principles and clean architecture." },
      { number: "04", title: "Testing", description: "Unit tested core logic and ran usability sessions to refine the interaction model." },
    ],
    challenges: [
      { number: "01", lead: "JavaFX layout complexity.", body: "Achieving a polished UI with JavaFX required significant effort — the framework's styling system is verbose and has limited community resources compared to web tooling." },
    ],
    learnings: [
      { number: "01", lead: "OOP in practice.", body: "Building a non-trivial desktop app deepened my appreciation for clean class hierarchies and the value of separation of concerns." },
    ],
    outcomes: [
      { value: "A", label: "Module grade", description: "Recognised for clean code and thoughtful UX." },
    ],
    nextProject: {
      slug: "helplah", title: "HelpLah", subtitle: "Community Platform",
      description: "A centralised platform for volunteer opportunities across Singapore.",
      tags: ["Java", "React", "Ant Design"],
    },
  },
};
