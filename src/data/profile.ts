import type { Profile } from '../types/index.ts';

/**
 * Your identity. Fields left as empty strings are hidden on the site, so
 * nothing placeholder-looking ships by accident. In development, the page
 * shows a hint wherever something still needs filling in.
 */
export const profile: Profile = {
  name: 'Solomon',
  brand: 'SOL',
  title: 'Full-Stack Developer',
  roles: ['Full-Stack Developer', 'Frontend Developer', 'Backend Developer'],
  heroStack: ['React', 'TypeScript', 'Node.js', 'Spring Boot', 'PostgreSQL'],
  heroOrbit: ['Docker', 'Tailwind CSS', 'Next.js', 'Prisma'],
  intro:
    "I build web apps for everyday work, from tracking phone repairs to helping clinics manage health clearances.",
  photo: '/solomon-portrait.webp',
  photoSmall: '/solomon-portrait-small.webp',
  email: 'solomonshmels@gmail.com',
  location: 'Bole, Addis Ababa, Ethiopia',
  socials: {
    github: 'https://github.com/Sol-Reactor',
    linkedin: 'https://www.linkedin.com/in/solomon-shmels',
  },
  resumeUrl: '/cv.pdf',
};
