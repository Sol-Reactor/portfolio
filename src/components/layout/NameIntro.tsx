import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { profile } from '../../data/profile';

const seenKey = 'sol.nameIntro';
const reducedMotion = '(prefers-reduced-motion: reduce)';
const letters = [...profile.name];
const lead = 'I build web apps that help teams'.split(' ');
const words = [...lead, ...'cut down on paperwork.'.split(' ')];
const letterStep = 240;
const wordStep = 200;
const periodAt = letters.length * letterStep;
const messageAt = periodAt + 480;
const exitAt = messageAt + words.length * wordStep + 1600;
const flightDuration = 450;

function shouldPlay() {
  if (location.hash || window.scrollY || matchMedia(reducedMotion).matches) return false;
  if (new URLSearchParams(location.search).get('intro') === '1') return true;
  try {
    return !sessionStorage.getItem(seenKey);
  } catch {
    return false;
  }
}

/** A decorative wordmark. Never gate navigation or page rendering on the animation. */
export function NameIntro() {
  const [playing, setPlaying] = useState(shouldPlay);
  const word = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!playing) return;
    const motion = matchMedia(reducedMotion);
    const finish = () => setPlaying(false);
    try {
      sessionStorage.setItem(seenKey, '1');
    } catch {
      // Storage may be unavailable in a private browser.
    }

    const events = ['keydown', 'pointerdown', 'wheel', 'scroll', 'resize', 'hashchange'];
    events.forEach((name) => window.addEventListener(name, finish, { passive: true }));
    motion.addEventListener('change', finish);

    // Measure the real heading after the letters have entered.
    const move = window.setTimeout(() => {
      const source = word.current;
      const heading = document.querySelector('#hero-heading');
      if (!source || !heading || !source.animate) return finish();
      const from = source.getBoundingClientRect();
      const to = heading.getBoundingClientRect();
      const scale = parseFloat(getComputedStyle(heading).fontSize) / parseFloat(getComputedStyle(source).fontSize);
      const flight = source.animate(
        [
          { transform: 'none' },
          { transform: `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${scale})` },
        ],
        { duration: flightDuration, easing: 'cubic-bezier(.76,0,.18,1)', fill: 'forwards' },
      );
      flight.onfinish = finish;
    }, exitAt);
    const fallback = window.setTimeout(finish, exitAt + flightDuration + 250);
    return () => {
      window.clearTimeout(move);
      window.clearTimeout(fallback);
      events.forEach((name) => window.removeEventListener(name, finish));
      motion.removeEventListener('change', finish);
    };
  }, [playing]);

  if (!playing) return null;
  return (
    <div
      aria-hidden="true"
      className="name-intro pointer-events-none fixed inset-0 z-[70] flex flex-col items-center justify-center gap-[clamp(1.5rem,5vw,4rem)] px-5"
      style={{ '--intro-exit': `${exitAt}ms` } as CSSProperties}
    >
      <div ref={word} className="relative origin-top-left font-display text-[clamp(2rem,15vw,9rem)] leading-[0.95] font-bold tracking-[-0.035em] text-heading">
        {letters.map((letter, index) => (
          <span key={index} className="intro-letter inline-block" style={{ animationDelay: `${index * letterStep}ms` }}>
            {letter}
          </span>
        ))}
        <span className="intro-period inline-block text-heading-em" style={{ animationDelay: `${periodAt}ms` }}>.</span>
        <svg viewBox="0 0 400 32" fill="none" className="absolute top-full left-0 w-full text-heading-em">
          <path d="M6 26Q150 2 321 10T375 20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" pathLength="1"
            style={{ animationDelay: `${periodAt}ms` }} />
        </svg>
      </div>
      <p className="intro-message relative max-w-[34ch] text-center text-[clamp(1rem,2vw,1.5rem)] leading-snug font-medium text-balance text-ink">
        {words.map((text, index) => (
          <span key={index} className={index >= lead.length ? 'font-semibold text-accent-soft' : undefined}>
            {index > 0 && ' '}
            <span className="intro-word inline-block" style={{ animationDelay: `${messageAt + index * wordStep}ms` }}>
              {text}
            </span>
          </span>
        ))}
      </p>
    </div>
  );
}
