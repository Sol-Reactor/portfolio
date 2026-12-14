import type { Project } from '../types';

const prqmsHome = {
  src: '/projects/prqms-home.png',
  alt: 'Phone repair shop homepage with appointment booking and a repair tracking link',
  width: 1876,
  height: 823,
  position: 'left',
} as const;

/**
 * Featured projects, shown in this order. Only list real work — add
 * `links.repo` / `links.live` when they exist, and an `image` (put the file
 * in /public/projects, ideally WebP about 1200px wide) when you have one.
 */
export const projects: Project[] = [
  {
    slug: 'prqms',
    category: 'Client project · In use',
    image: prqmsHome,
    caseStudyImages: [
      prqmsHome,
      {
        src: '/projects/prqms-staff-login.png',
        alt: 'PRQMS staff sign-in screen with empty email and password fields',
        width: 772,
        height: 792,
      },
    ],
    name: 'PRQMS — Phone Repair Queue & Stock System',
    summary:
      'A repair queue and stock system I built for a real phone repair shop: customers book appointments, get an email when their phone is ready, and can check its status on the web or a Telegram bot.',
    problem:
      'Many customers brought their phones to the same small repair shop, and requests were tracked by hand, so keeping the order of who came first, telling customers when their phone was ready and keeping track of stock all depended on the owner, and customers had to come in or call to ask.',
    contribution:
      'Spotted the problem by observing the shop, proposed the system to the owner, and built it alone, end to end: the PostgreSQL schema with Prisma, a typed Express.js API and the React and TypeScript interface. Delivered it to the client, who uses it in the business today.',
    decisions: [
      'Customers book an appointment and the queue is ordered by appointment time, so they are served fairly and the owner always knows who is next.',
      'When a repair is finished the system emails the customer, and customers can also check their repair status on the web or through a Telegram bot, so they no longer need to call or visit to ask.',
      'Stock management lives in the same system as the repairs, so the owner runs the queue and the stock from one place.',
      'Typed end to end: a Prisma schema, a typed Express API and a TypeScript React client, so data shapes stay consistent across the stack.',
      "Features were shaped around the owner's day-to-day routine rather than a generic template.",
    ],
    stack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Express.js', 'Prisma', 'PostgreSQL', 'Telegram Bot API'],
    links: {},
  },
  {
    slug: 'haya-school-management',
    category: 'School management system',
    image: { src: '/projects/haya.webp', alt: "Haya administrator dashboard with student, class, attendance and average-grade cards, an 8-week school attendance chart and a recent activity feed", width: 1200, height: 750 },
    name: 'Haya — School Management System',
    summary:
      'A full-stack school management app for administrators, teachers, students and parents, covering attendance, exams and gradebooks, timetables and AI-written progress summaries.',
    problem:
      'Schools juggle attendance registers, grades and timetables across paper and spreadsheets, so students who are falling behind are often noticed only when the report card arrives. Each role also needs to see different information, and only that information.',
    contribution:
      'Built the whole system: the Express 5 and Prisma API on PostgreSQL, cookie-based authentication with central access rules, the React dashboards for all four roles, the Claude-powered Haya Insights features, and the tests and CI pipeline.',
    decisions: [
      'Haya Insights: plain SQL rules flag students whose attendance or marks are dropping, and Claude only explains the numbers in plain language, so the AI never decides who is flagged. Progress summaries stream token by token and teachers can copy them as report-card drafts.',
      'The AI only receives a minimal snapshot (first name, class level, attendance and grades, no emails or ids), follows the same access rules as the data, is cached until grades or attendance change, and is rate-limited per user.',
      'Sessions live in an httpOnly, SameSite cookie with an Origin check against CSRF, and every list and record is scoped centrally to what the caller may see, not just checked by role.',
      'A read-only, one-click demo for every role, light and dark themes, keyboard and reduced-motion support, and layouts tested from 375 px phones to desktops.',
      'Integration tests with Vitest and Supertest against a real Postgres, Playwright and axe accessibility checks, and GitHub Actions CI.',
    ],
    stack: ['React', 'Redux Toolkit', 'Tailwind CSS', 'Recharts', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Claude API'],
    links: {
      repo: 'https://github.com/Sol-Reactor/school-management',
      live: 'https://manageschool-fawn.vercel.app',
    },
  },
  {
    slug: 'familia',
    category: 'Social network',
    image: { src: '/projects/familia.webp', alt: 'Familia profile page with a cover photo, avatar, bio and website link, a sidebar for feed, friends, messages, notifications and settings, and a post composer', width: 1200, height: 750 },
    name: 'Familia — Social Network',
    summary:
      'A full-stack social network with posts and image uploads, friends, real-time chat with typing indicators and read receipts, and live notifications.',
    problem:
      'A social app has to handle accounts, posts with images, friendships and live activity between users, and every one of those is a place where one user could read or spoof another user’s data.',
    contribution:
      'Built the frontend and the backend: the Express API with Prisma on PostgreSQL, real-time chat and notifications with Socket.IO, image uploads to Cloudinary and the React client, then hardened its security and redesigned the UI.',
    decisions: [
      'Socket.IO uses the same authentication as the REST API, and clients may only send typing events (to friends). Messages and notifications are emitted by the server only after they are saved, so they cannot be spoofed.',
      'JWTs are pinned to HS256 and carry a password fingerprint, so changing a password signs out every other session. Login returns one generic error with constant-time checks, so accounts cannot be enumerated.',
      'Rate limits on login, sign-up, messages and the whole API, Joi validation on every request, and only http(s) website links and Cloudinary image URLs are accepted.',
      'A redesigned interface with a design system, dark mode, skeleton loaders and empty states, a bottom tab bar and single-pane chat on phones, and keyboard and reduced-motion support.',
      'TanStack Query handles server data with optimistic updates, while Zustand keeps the small amount of client state.',
    ],
    stack: ['React', 'TanStack Query', 'Zustand', 'Tailwind CSS', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Socket.IO', 'Cloudinary'],
    links: {
      repo: 'https://github.com/Sol-Reactor/familia',
      live: 'https://familia-sable.vercel.app',
    },
  },
  {
    slug: 'myquiz',
    category: 'Learning platform',
    image: { src: '/projects/myquiz.webp', alt: "AuraQuiz home page in a dark theme, with a 'Level up your coding brain' headline, quiz and topic counts, and a sample data-structures question answered correctly", width: 1200, height: 600 },
    name: 'AuraQuiz — Quiz Platform',
    summary:
      'A full-stack quiz app for practising software topics, with timed challenges, a local multiplayer mode, score tracking and an admin dashboard for creating quizzes.',
    problem:
      'Students learn better by answering questions than by re-reading notes, but need somewhere to take quizzes and see how they are improving over time.',
    contribution:
      'Built the Express REST API on PostgreSQL, JWT authentication with user and admin roles, and the React frontend with user and admin dashboards, then redesigned the UI with a light and dark theme and better mobile layouts.',
    decisions: [
      'Three ways to play: solo practice, timed challenges where answers submit automatically when the clock runs out, and a 2–4 player pass-the-device mode where each player gets their own questions and a live scoreboard.',
      'Role-based access: users take quizzes and review their results, while admins create and manage quizzes.',
      'Plain SQL through the pg driver on PostgreSQL, with seed scripts to set up quizzes and an admin account.',
      'A RESTful API with protected routes for submitting answers and reading results.',
    ],
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL', 'JWT'],
    links: {
      repo: 'https://github.com/Sol-Reactor/Ma-Quiz',
      live: 'https://ma-quiz-mu.vercel.app',
    },
  },
  {
    slug: 'rakeb-store',
    category: 'E-commerce',
    image: { src: '/projects/rakeb.webp', alt: 'Rakeb Store product grid showing items with prices and edit and delete controls', width: 1200, height: 600 },
    name: 'Rakeb — E-commerce Store',
    summary:
      'My first deployed project, built after three months of learning React: an online store with a product catalog and theme switching.',
    problem:
      'An online shop needs a product catalog that loads from a real database, works on any screen size and is protected against abuse.',
    contribution:
      'Built the React frontend and the Node.js and Express backend on PostgreSQL, and deployed it to Render.',
    decisions: [
      'Zustand for lightweight state management instead of a heavier store.',
      'Helmet sets security headers, and Arcjet adds rate limiting to the API.',
      'Tailwind CSS with DaisyUI for a responsive layout with switchable themes.',
    ],
    stack: ['React', 'Zustand', 'Tailwind CSS', 'DaisyUI', 'Node.js', 'Express', 'PostgreSQL'],
    links: {
      repo: 'https://github.com/Sol-Reactor/RAKEB',
      live: 'https://rakeb-8wul.onrender.com',
    },
  },
  {
    slug: 'sola-portfolio',
    category: 'Personal website',
    image: { src: '/projects/portfolio.webp', alt: "This portfolio's cream and gold hero section with the name Solomon, a handwritten role line, call-to-action buttons and a large portrait on the right", width: 1200, height: 601 },
    name: 'SOL — Developer Portfolio',
    summary: 'This site: a fast, accessible, content-driven portfolio built with React, TypeScript and Tailwind CSS.',
    problem:
      'A portfolio has to communicate engineering ability within seconds, work on any device, and be easy to keep current without touching layout code.',
    contribution:
      'Designed and built the whole site: information architecture, visual design, component system, typed content layer and tooling.',
    decisions: [
      'All content lives in typed data files, so updating projects or experience never means editing components.',
      'Sections with no real data hide themselves in production instead of shipping placeholder content.',
      'Motion is limited to short entrance and hover transitions and is disabled for visitors who prefer reduced motion.',
      'No UI framework or CSS-in-JS runtime: Tailwind CSS plus a handful of small components keeps the JavaScript bundle lean.',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Vitest'],
    links: {},
  },
  // Add your projects here, for example:
  // {
  //   slug: 'task-api',
  //   name: 'Task Management API',
  //   category: 'REST API',
  //   summary: '…',
  //   problem: '…',
  //   contribution: '…',
  //   decisions: ['…'],
  //   stack: ['Java', 'Spring Boot', 'PostgreSQL'],
  //   links: { repo: 'https://github.com/…', live: 'https://…' },
  //   image: { src: '/projects/task-api.webp', alt: 'Dashboard showing…', width: 1200, height: 750 },
  // },
];
