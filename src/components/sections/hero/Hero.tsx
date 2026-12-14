import { m } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { experience } from '../../../data/experience';
import { profile } from '../../../data/profile';
import { skillCategories } from '../../../data/skills';
import { ButtonLink } from '../../ui/ButtonLink';
import { Container } from '../../ui/Container';
import { ResumeButton } from '../../ui/ResumeButton';
import { SkillIcon } from '../../ui/SkillIcon';
import { SocialLinks } from '../../ui/SocialLinks';
import { HeroBackdrop, HeroPhoto } from './HeroPhoto';
import { TypingRoles } from './TypingRoles';

const ease = [0.21, 0.6, 0.35, 1] as const;
const rise = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
};

const allSkills = skillCategories.flatMap((c) => c.skills);
const pick = (names: string[]) => names.map((n) => allSkills.find((s) => s.name === n)).filter((s) => s !== undefined);
const heroStack = pick(profile.heroStack);
// The current role (if any) is shown above the name, so recruiters see it first.
const currentRole = experience.find((e) => e.current);
// Extra tools shown after the core stack on large screens, where the portrait takes the right side.
const moreTools = pick(profile.heroOrbit).slice(0, 4);

const iconBadge =
  'grid size-11 place-items-center rounded-full bg-surface-2 transition duration-200 hover:-translate-y-1 hover:shadow-[0_8px_18px_-8px_rgb(var(--tint)/0.5)]';

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-svh items-center overflow-hidden bg-bg pt-28 pb-24 lg:pt-24"
    >
      {/* Large screens: the portrait fills the right side and fades into the page, as in the design reference. */}
      <HeroBackdrop />
      {/* One soft gold glow behind the text. */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/4 -z-10 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <Container className="grid items-center gap-12">
        {/* Who I am, what I build, where to go next. */}
        <m.div initial="hidden" animate="show" transition={{ staggerChildren: 0.08 }} className="min-w-0 lg:max-w-[34rem]">
          {currentRole && (
            <m.p variants={rise} className="mb-5">
              <a
                href="#experience"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm text-muted transition-colors duration-200 hover:border-accent-soft/60 hover:text-ink"
              >
                <span aria-hidden="true" className="relative flex size-2">
                  <span className="absolute inset-0 rounded-full bg-emerald-500/60 motion-safe:animate-ping" />
                  <span className="relative size-2 rounded-full bg-emerald-500" />
                </span>
                Currently <span className="font-semibold text-ink">{currentRole.role}</span> at{' '}
                <span className="font-semibold text-ink">{currentRole.organization}</span>
              </a>
            </m.p>
          )}
          <m.p variants={rise} className="text-sm font-medium tracking-[0.14em] text-muted uppercase">
            Hello, I'm
          </m.p>
          <m.h1
            id="hero-heading"
            variants={rise}
            className="mt-3 text-[clamp(3rem,7.5vw,5.5rem)] leading-[0.95] font-bold tracking-[-0.035em]"
          >
            {profile.name}
            <span className="text-heading-em">.</span>
          </m.h1>
          {/* Handwritten gold line, the reference's signature: Kalam reads small, so it is sized up. */}
          <m.p
            variants={rise}
            className="mt-3 font-script text-[clamp(1.75rem,3.8vw,2.6rem)] leading-tight tracking-[-0.02em] text-heading-em"
          >
            <TypingRoles roles={profile.roles} />
          </m.p>
          <m.p variants={rise} className="mt-5 max-w-[46ch] text-[1.05rem] leading-[1.72] font-medium text-muted text-pretty">
            {profile.intro}
          </m.p>

          <m.div variants={rise} className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="#projects" className="hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-10px_rgb(var(--tint)/0.7)]">
              Explore My Work
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink
              href="#contact"
              variant="secondary"
              className="border-accent-soft/50 text-accent-soft hover:-translate-y-0.5 hover:border-accent-soft hover:bg-accent/10"
            >
              Contact Me
            </ButtonLink>
            <ResumeButton />
          </m.div>

          <m.div variants={rise} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            {heroStack.length > 0 && (
              <ul aria-label="Core stack" className="flex items-center gap-2.5">
                {heroStack.map((s) => (
                  <li key={s.name} title={s.name} className={iconBadge}>
                    <SkillIcon icon={s.icon} color={s.color} className="size-6" />
                    <span className="sr-only">{s.name}</span>
                  </li>
                ))}
              </ul>
            )}
            {moreTools.length > 0 && (
              <ul aria-label="More tools I use" className="hidden items-center gap-2.5 lg:flex">
                {moreTools.map((s) => (
                  <li key={s.name} title={s.name} className={iconBadge}>
                    <SkillIcon icon={s.icon} color={s.color} className="size-6" />
                    <span className="sr-only">{s.name}</span>
                  </li>
                ))}
              </ul>
            )}
            {/* The left side rail carries these on wide screens; from lg they wrap onto their own row, so no divider. */}
            <span aria-hidden="true" className="hidden h-6 w-px bg-line sm:block lg:hidden" />
            <SocialLinks className="-ml-2.5 sm:ml-0 xl:hidden" />
          </m.div>
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease }}
          className="min-w-0 lg:hidden"
        >
          <HeroPhoto />
        </m.div>
      </Container>

      {/* Scroll cue: a mouse outline with a moving wheel. */}
      <a
        href="#about"
        aria-label="Scroll to About"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block"
      >
        <span className="relative block h-10 w-6.5 rounded-full border-2 border-accent-soft/50 transition-colors group-hover:border-accent-soft">
          <span className="absolute top-2 left-1/2 h-2 w-1 -translate-x-1/2 animate-scroll-wheel rounded-full bg-accent-soft" />
        </span>
      </a>
    </section>
  );
}
