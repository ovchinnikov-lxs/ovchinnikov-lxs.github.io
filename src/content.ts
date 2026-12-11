// Single source of truth for the page. Mirrors the CV (public/Aleksandr_Ovchinnikov_CV.pdf) — keep both in sync.

export const SITE_URL = 'https://ovchinnikov-lxs.github.io';

export const CV_URL = '/Aleksandr_Ovchinnikov_CV.pdf';

/** Umami Cloud website ID (public, not a secret). Empty disables analytics. */
export const UMAMI_WEBSITE_ID = '4647a658-e4e7-480e-9454-ecc989204ec9';

/** Flip to false to hide the "open to opportunities" badge. */
export const OPEN_TO_WORK = true;

export const seo = {
  title: 'Aleksandr Ovchinnikov — Senior Frontend / Full-Stack Engineer (React, Next.js, Vue, Nuxt)',
  description:
    'Aleksandr Ovchinnikov — Senior Frontend / Full-Stack Engineer with 6+ years in production across React/Next.js, Vue/Nuxt and TypeScript. Multi-brand platforms for regulated markets, performance, CI/CD, AI-assisted delivery. Based in Lisbon, Portugal — open to new opportunities.',
  keywords: [
    'Aleksandr Ovchinnikov',
    'Alexander Ovchinnikov',
    'Александр Овчинников',
    'ovchinnikov-lxs',
    'Frontend Engineer',
    'Full-Stack Engineer',
    'Frontend Developer',
    'Senior Frontend Developer',
    'Vue.js developer',
    'Nuxt developer',
    'Angular developer',
    'React developer',
    'Next.js developer',
    'TypeScript',
    'Frontend architecture',
    'Web performance',
    'Lisbon',
    'Portugal',
    'Portfolio',
    'CV',
  ],
  alternateNames: ['Alexander Ovchinnikov', 'Александр Овчинников', 'ovchinnikov-lxs'],
};

export type Link = { label: string; href: string };

export type Job = {
  company: string;
  href: string;
  title: string;
  place: string;
  period: string;
  points: string[];
  stack: string[];
};

export const profile = {
  name: 'Aleksandr Ovchinnikov',
  title: 'Senior Frontend / Full-Stack Engineer',
  stack: 'React / Next · Vue / Nuxt · TypeScript',
  location: 'Oeiras (Lisbon area), Portugal',
  workAuth: 'Portugal residence permit (highly qualified activity) — no relocation needed',
  summary:
    'Senior Frontend / Full-Stack Engineer with 6+ years in production across React/Next.js and Vue/Nuxt with TypeScript. I build multi-brand platforms for regulated markets: front-end architecture, performance (Lighthouse 27 → 82), and CI/CD that ships 20+ brands in about 8 minutes. I work on the back end behind my features, have led a front-end team as Acting Head of Frontend, and deliver with my own Claude Code framework, reviewing what it produces as critically as any other code.',
};

export const contacts: Link[] = [
  { label: 'ovchinnikov.lxs@gmail.com', href: 'mailto:ovchinnikov.lxs@gmail.com' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ovchinnikov-lxs' },
  { label: 'GitHub', href: 'https://github.com/ovchinnikov-lxs' },
];

export const experience: Job[] = [
  {
    company: 'BrainRocket',
    href: 'https://www.brainrocket.com/',
    title: 'Frontend Engineer',
    place: 'Lisbon, Portugal (on-site)',
    period: '2025 – present',
    stack: ['Angular', 'TypeScript', 'SCSS', 'Claude Code', 'CI/CD', 'Figma'],
    points: [
      'Built front ends for 5+ brands from scratch and maintain 5+ more in regulated markets, including Canada, Sweden, Greece and Italy, with builds adapted to each jurisdiction’s content and compliance rules.',
      'Own production releases for my projects: 100+ releases a year.',
      'Own the shared UI library and the front-end framework the brands are built on (Angular, TypeScript).',
      'Set up an AI-assisted delivery pipeline with Claude Code inside the company’s restricted-access policy: from a Jira ticket to a merge request with an e2e test, then to an automated release. Custom scripts handle repeated steps, which keeps token usage low.',
      'Brought in to reinforce other teams; productive in an unfamiliar codebase from day one.',
      'Translate Figma designs into pixel-perfect, responsive interfaces with complex animations.',
    ],
  },
  {
    company: 'Wintech',
    href: 'https://wintechplatform.com/',
    title: 'Frontend Engineer',
    place: 'Remote',
    period: '2023 – 2025',
    stack: ['Vue 3', 'Nuxt 3', 'React', 'TypeScript', 'Nitro', 'Redis', 'Strapi', 'jQuery', 'CI/CD'],
    points: [
      'Worked across the stack in Vue/Nuxt and React, roughly half each, on a multi-brand platform serving 20+ brands in regulated markets, including Canada.',
      'Raised Lighthouse from 27 to 82 (FCP 15 s → 1.3 s, LCP 20 s → 1.6 s, CLS to 0) with hybrid rendering in Nitro, SWR caching and Redis-based page revalidation.',
      'Migrated the platform from Nuxt 2 to Nuxt 3 with Nuxt layers: a core layer for shared business logic and a visual layer per brand.',
      'Redesigned CI/CD into a single build for 20+ brands with runtime config per project: a release takes ~8 minutes regardless of brand count, down from several hours per environment.',
      'Built payment widgets and admin panels in React, and owned the Strapi CMS (React) end to end: content models, config schemas, custom admin components, localization and caching. Cut API responses from 300 KB to 130 KB by shaping them around the front end.',
      'Built server endpoints in Nitro and maintained legacy jQuery sites with 1M+ monthly users.',
      'Built a custom i18n solution with runtime locale-based page generation, and a pipeline from Tokens Studio JSON to CSS variables with per-locale theming.',
      'Acting Head of Frontend (Dec 2024 – Mar 2025): planned work with other department heads, reported to the CTO, hired an engineer who passed probation, found the next Head of Frontend, and set up the review and release process.',
      'Onboarded 3 engineers with SMART probation goals.',
    ],
  },
  {
    company: 'IdaLite',
    href: 'https://idalite.ru/',
    title: 'Frontend Engineer',
    place: 'Moscow (hybrid)',
    period: '2020 – 2023',
    stack: ['Vue', 'Nuxt', 'TypeScript', 'Leaflet', 'Google Maps'],
    points: [
      'Developed a website builder with 500+ customizable blocks: content, color palettes, UI kits per block, and backend API integrations (real estate layouts, mortgage calculators, booking).',
      'Created an internal styleless UI library and a DX ecosystem — test libraries, linters, and CI/CD templates.',
      'Built a customer account platform integrating multiple backend APIs for authentication, profiles, bookings, and domain-specific services.',
      'Integrated third-party services: interactive maps on Leaflet and Google Maps (points of interest, routes, filtering) and PDF generation of apartment sheets for sales agents.',
    ],
  },
];

export const highlights = ['6+ years', 'Oeiras · Lisbon, PT', 'PT residence permit', 'No relocation needed'];

export const skills: { group: string; items: string }[] = [
  { group: 'Frontend', items: 'TypeScript, JavaScript, React, Next.js, Vue.js, Nuxt.js, Angular, Pinia, HTML, CSS/SCSS, Tailwind CSS, jQuery' },
  { group: 'Backend', items: 'Node.js, Nitro, tRPC, NestJS, REST APIs, PostgreSQL, Drizzle, Redis, Strapi' },
  {
    group: 'Architecture & performance',
    items: 'SSR, SSG, SWR, caching, multi-brand architecture, i18n, PWA, Core Web Vitals, Lighthouse, WebPageTest',
  },
  { group: 'AI-assisted delivery', items: 'Claude Code, custom skills, agents and hooks, scripted automation, code review of generated code' },
  { group: 'Testing', items: 'Vitest, Playwright, Cypress' },
  { group: 'Delivery', items: 'Git, GitHub, GitLab, CI/CD, Vite, Webpack, Storybook' },
  { group: 'Engineering', items: 'Code review, mentoring, team leadership, hiring, architecture planning' },
];

export const education = {
  school: 'A.A. Leonov State Technical University, Korolev',
  field: 'Control and Informatics in Technical Systems',
  period: '2017 – 2020 · completed 3 years',
};

export const languages = 'English (professional working proficiency) · Russian (native)';

export type Project = {
  name: string;
  href?: string;
  /** Umami event name for clicks on the project link. */
  event: string;
  tagline: string;
  period: string;
  points: string[];
  stack: string[];
};

// Numbers are real: counted from the PetPoint and claude-framework repositories and GitHub issues on 11 Dec 2026.
export const projects: Project[] = [
  {
    name: 'PetPoint',
    href: 'https://pet-point.app',
    event: 'click_petpoint',
    tagline: 'Multi-tenant SaaS for grooming businesses · Product Engineer (solo)',
    period: 'Oct 2026 – present',
    points: [
      'Own the product end to end: architecture, back end, releases. CRM for salons, staff, clients, pets and bookings; salon websites with online booking; platform site with Stripe subscriptions. Mobile-first, in English, Russian, Portuguese and Spanish.',
      'Back end: tRPC API on PostgreSQL with Drizzle (82 migrations), tenant isolation, passkey sign-in with better-auth, Stripe subscriptions, automated database backups, release and rollback workflows.',
      'Quality: 3,400+ automated tests incl. 94 Playwright E2E suites on mobile and desktop; sharded E2E runs in 11 instead of 28 min with zero flaky tests. Monorepo: 3 apps, 10 packages, 230 issues closed.',
      'AI-native delivery: role-scoped Claude Code agents for development, review, security and CI, held to my architecture, rules and test-first definition of done.',
    ],
    stack: ['Next.js', 'TypeScript', 'tRPC', 'Drizzle', 'PostgreSQL', 'better-auth', 'Stripe', 'next-intl', 'Playwright', 'Claude Code'],
  },
  {
    name: 'Claude Code framework',
    event: 'click_claude_framework',
    tagline: 'Personal AI delivery framework (private) · Author',
    period: '2026',
    points: [
      'A framework every one of my projects plugs into: shared rules, hooks, agents and skills, connected once and updated automatically; covered by ~250 tests in CI.',
      'Scripts take over repeated and complex steps so the model spends fewer tokens on routine work, and skills tell it when to apply each one and which model fits the task.',
    ],
    stack: ['Claude Code', 'Node.js', 'Skills', 'Hooks', 'Agents'],
  },
];

export const certificates: Link[] = [
  {
    label: 'Front End Development Libraries (React) — freeCodeCamp',
    href: 'https://www.freecodecamp.org/certification/fcc-93404d0a-6952-4cf2-905d-84eb9dde8147/front-end-development-libraries-v9',
  },
  {
    label: 'Responsive Web Design — freeCodeCamp',
    href: 'https://www.freecodecamp.org/certification/fcc-93404d0a-6952-4cf2-905d-84eb9dde8147/responsive-web-design-v9',
  },
];
