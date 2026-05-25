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

  // HELPLAH PROJECT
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
  },

  // PORTFOLIO V1 PROJECT
  portfolio: {
    slug:        "portfolio",
    number:      "No. 002",
    title:       "Portfolio v1",
    description: "A personal space to share my projects — designed and built from scratch.",
    tags:        ["Next.js", "Tailwind CSS"],
    liveUrl:     "https://portfolio-nicollegann.vercel.app",

    // ── Detail-page fields ──
    category: "Personal Project",
    year:     "2021",
    type:     "Static Website",
    scope:    "Solo Project",

    overviewParagraphs: [
      "Every developer reaches a point where they want a space that's entirely their own — not a LinkedIn profile, not a GitHub readme, but something that actually reflects how they think and what they can build. This portfolio was that space for me.",
      "Designed and built from scratch, it was my first serious attempt at taking a project from blank canvas to live deployment. The goal was simple: somewhere to showcase my work and give people a sense of who I am as a developer.",
      "It has since been replaced by the version you're looking at now, but it holds a special place as the project where a lot of things clicked for the first time.",
    ],
    pullQuote: "Every developer deserves a corner of the internet that's entirely their own.",

    contributions: [
      "End-to-end design & development",
      "Page layout and information architecture",
      "Project showcase section",
      "Responsive styling with Tailwind CSS",
      "Deployment via Vercel",
    ],

    themes: ["Personal Branding", "Web Development", "Learning in Public"],

    screenshotUrl:     "/images/projects/portfolio-resized.png",
    screenshotCaption: "Portfolio v1 — project showcase page",

    features: [
      {
        title: "Project Showcase",
        description:
          "A curated grid of projects with descriptions and links — the core of the site, designed to give visitors a quick read of the work without overwhelming them.",
      },
      {
        title: "About Section",
        description:
          "A short introduction covering my background, interests, and the technologies I work with — written to feel personal rather than like a resume.",
      },
      {
        title: "Responsive Layout",
        description:
          "Fully responsive across screen sizes, built with Tailwind CSS utility classes for a consistent experience on both desktop and mobile.",
      },
      {
        title: "Live Deployment",
        description:
          "Deployed on Vercel with automatic builds on every push — my first time taking a project from local development to a live public URL.",
      },
    ],

    additionalLinks: [
      {
        label: "Live Site",
        url:   "https://portfolio-nicollegann.vercel.app",
        note:  "Live",
      },
    ],
  },

  // TUTOR MANAGER PROJECT
  "tutor-manager": {
    slug:        "tutor-manager",
    number:      "No. 003",
    title:       "Tutor Manager",
    description: "A tutoring management system that simplifies administrative tasks for admins and tutors alike.",
    tags:        ["React", "Material UI", "Firebase"],
    githubUrl:   "https://github.com/nicollegann/Orbital",

    // ── Detail-page fields ──
    category: "Education Technology",
    year:     "2021",
    type:     "Web Application",
    scope:    "Team Project, NUS Orbital",

    overviewParagraphs: [
      "Running a volunteer tutoring programme involves more coordination than it might seem. Tutors need to log attendance, record observations about their tutees, and schedule lessons — while admins need visibility across all of it. Without a shared system, that coordination happens over spreadsheets, chat messages, and memory.",
      "Tutor Manager was built to bring all of that into one place. Designed specifically for a volunteer programme mentoring underprivileged youths through weekly academic sessions and well-being activities, the platform gives tutors and admins a common ground to manage the programme without the administrative overhead.",
      "This project was built as part of NUS Orbital — a self-directed summer programme where teams propose, design, and ship a real product from scratch.",
    ],
    pullQuote: "Good tools let volunteers focus on the people they're there to help, not the paperwork.",

    contributions: [
      "Frontend development (React)",
      "UI component design with Material UI",
      "Attendance tracking module",
      "Tutee observation recording",
      "Firebase integration & data modelling",
      "Lesson scheduling interface",
    ],

    themes: ["Education", "Social Good", "Volunteer Management"],

    screenshotUrl:     "/images/projects/tutormanager-attendance.png",
    screenshotCaption: "Tutor Manager — Attendance View",

    features: [
      {
        title: "Attendance Taking",
        description:
          "Tutors can log attendance for each session directly through the platform, giving admins a real-time record of participation across the programme.",
      },
      {
        title: "Tutee Observation Records",
        description:
          "After each session, tutors can record structured observations about their tutees' progress and well-being — building a longitudinal picture that helps the programme adapt over time.",
      },
      {
        title: "Feedback to Admins",
        description:
          "A dedicated feedback channel lets tutors surface concerns or flag issues directly to the admin team, keeping communication organised and on-record.",
      },
      {
        title: "Lesson Scheduling",
        description:
          "Admins and tutors can coordinate and manage lesson schedules through the platform, reducing the back-and-forth that typically happens over chat.",
      },
      {
        title: "Role-Based Access",
        description:
          "Separate views and permissions for tutors and admins ensure each user sees exactly what they need — no more, no less.",
      },
    ],

    additionalLinks: [
      {
        label: "Live View",
        url:   "https://tutor-manager.vercel.app",
        note:  "Live",
      },
      {
        label: "GitHub Repository",
        url:   "https://github.com/nicollegann/Orbital",
        note:  "Source",
      },
      {
        label: "Documentation",
        url:   "https://drive.google.com/file/d/16-oovXs7tlgv-Ew772iiMdS5yNoerJqV/view",
        note:  "Documentation",
      },
      {
        label: "NUS Orbital",
        url:   "https://orbital.comp.nus.edu.sg/",
        note:  "Programme",
      },
    ],
  },

  // TUTOR MANAGER V2 PROJECT
  "tutor-manager-v2": {
    slug:        "tutor-manager-v2",
    number:      "No. 004",
    title:       "Tutor Manager v2",
    description: "An evolved platform providing a common ground for tutors and students to manage academic life seamlessly.",
    tags:        ["Django", "JavaScript", "Bootstrap"],
    githubUrl:   "https://github.com/nicollegann/cs50-capstone",

    // ── Detail-page fields ──
    category: "Education Technology",
    year:     "2022",
    type:     "Web Application",
    scope:    "Solo Project, CS50W Capstone",

    overviewParagraphs: [
      "After building the original Tutor Manager in React and Firebase, the natural next question was: could I build the same thing with a completely different stack? Tutor Manager v2 was the answer — a deliberate exercise in learning Django and server-side rendering by solving a problem I already understood well.",
      "The core purpose remains similar: a shared platform for tutors and students to manage lesson records and scheduling. But the scope expanded to include tutor search and a rating system, making it feel less like an internal admin tool and more like a self-service platform.",
      "This project was submitted as the capstone for Harvard's CS50 Web Programming with Python and JavaScript course.",
    ],
    pullQuote: "The best way to learn a new stack is to build something you've already built before.",

    contributions: [
      "Full-stack development (solo)",
      "Django backend & data modelling",
      "JavaScript frontend interactions",
      "Tutor search & filtering",
      "Lesson scheduling system",
      "Rating & feedback module",
    ],

    themes: ["Education", "Learning in Public", "Full-Stack Development"],

    screenshotUrl:     "/images/projects/tutorManagerV2-screenshot.png",
    screenshotCaption: "Tutor Manager v2 — Search Tutors view",

    features: [
      {
        title: "Tutor Search",
        description:
          "Students can search and browse available tutors, making it easy to find the right match based on subject or availability.",
      },
      {
        title: "Dashboard",
        description:
          "A personalised dashboard gives both tutors and students an at-a-glance view of upcoming lessons, recent activity, and key records.",
      },
      {
        title: "Lesson Scheduling",
        description:
          "Tutors and students can coordinate and book lessons directly through the platform, replacing ad-hoc scheduling over messages.",
      },
      {
        title: "Tutor Rating",
        description:
          "After sessions, students can rate their tutors — building a feedback loop that helps surface quality and informs future matches.",
      },
      {
        title: "Feedback System",
        description:
          "Structured feedback lets both parties communicate about session quality and progress, keeping expectations aligned.",
      },
    ],

    additionalLinks: [
      {
        label: "GitHub Repository",
        url:   "https://github.com/nicollegann/cs50-capstone",
        note:  "Source",
      },
      {
        label: "Video Demo",
        url:   "https://www.youtube.com/watch?v=_fq8m7gZAbU&ab_channel=NicolleGan",
        note:  "Demo",
      },
      {
        label: "CS50W",
        url:   "https://cs50.harvard.edu/web/",
        note:  "Course",
      },
    ],
  },

  harmonia: {
    slug:        "harmonia",
    number:      "No. 005",
    title:       "Harmonia",
    description: "A desktop application helping students orchestrate their academic and non-academic tasks with clarity.",
    tags:        ["Java", "JavaFX"],
    githubUrl:   "https://github.com/nicollegann/tp",

    // ── Detail-page fields ──
    category: "Productivity",
    year:     "2022",
    type:     "Desktop Application",
    scope:    "Team Project, NUS",

    overviewParagraphs: [
      "Most task managers are built around the mouse — menus, buttons, drag-and-drop. That works fine until you're a fast typist who finds the keyboard faster for everything else. Harmonia flips that assumption: a task manager where the CLI is the primary interface, not an afterthought.",
      "Built for students managing the full weight of academic life — assignments, deadlines, CCAs, and everything in between — Harmonia lets you log, update, and query tasks without ever reaching for the mouse. A JavaFX GUI sits alongside the CLI, giving you visual feedback without slowing you down.",
      "This was a brown-field team project, meaning we inherited an existing codebase and extended it significantly — learning to navigate, refactor, and build on someone else's code rather than starting from a blank slate.",
    ],
    pullQuote: "For the keyboard-first student, speed is a feature.",

    contributions: [
      "Core task management commands",
      "CLI parsing & command architecture",
      "JavaFX UI layout & styling",
      "Deadline & priority tracking",
      "Brown-field codebase navigation & refactoring",
      "User guide documentation",
    ],

    themes: ["Productivity", "Student Life", "CLI Tools"],

    screenshotUrl:     "/images/projects/harmonia-screenshot.png",
    screenshotCaption: "Harmonia — task management via CLI with GUI feedback",

    features: [
      {
        title: "CLI-First Task Management",
        description:
          "All core actions — adding, editing, deleting, and querying tasks — are driven by typed commands, optimised for users who prefer the keyboard over the mouse.",
      },
      {
        title: "Graphical User Interface",
        description:
          "A JavaFX GUI displays task lists and status in real time alongside the CLI, giving users the speed of a command line with the clarity of a visual layout.",
      },
      {
        title: "Academic Task Tracking",
        description:
          "Designed around student workflows, Harmonia supports tracking assignments, deadlines, and non-academic commitments in a single unified list.",
      },
      {
        title: "Deadline & Priority Management",
        description:
          "Tasks can be tagged with deadlines and priority levels, making it easy to surface what needs attention first without manual sorting.",
      },
      {
        title: "Fast Command Parsing",
        description:
          "Concise command syntax means frequent actions require minimal keystrokes — the faster you type, the faster Harmonia works.",
      },
    ],

    additionalLinks: [
      {
        label: "GitHub Repository",
        url:   "https://github.com/nicollegann/tp",
        note:  "Source",
      },
      {
        label: "Download JAR",
        url:   "https://github.com/AY2122S2-CS2103T-T09-1/tp/releases",
        note:  "Program",
      },
      {
        label: "User Guide",
        url:   "https://ay2122s2-cs2103t-t09-1.github.io/tp/UserGuide.html",
        note:  "Documentation",
      },
      {
        label: "Developer Guide",
        url:   "https://ay2122s2-cs2103t-t09-1.github.io/tp/DeveloperGuide.html",
        note:  "Documentation",
      }
    ],
  },
};
