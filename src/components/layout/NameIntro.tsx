import { useEffect, useRef, useState } from 'react';
import { profile } from '../../data/profile';

const seenKey = 'sol.nameIntro';
const reducedMotion = '(prefers-reduced-motion: reduce)';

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
        { duration: 400, easing: 'cubic-bezier(.76,0,.18,1)', fill: 'forwards' },
      );
      flight.onfinish = finish;
    }, 500);
    const fallback = window.setTimeout(finish, 1150);
    return () => {
      window.clearTimeout(move);
      window.clearTimeout(fallback);
      events.forEach((name) => window.removeEventListener(name, finish));
      motion.removeEventListener('change', finish);
    };
  }, [playing]);

  if (!playing) return null;
  return (
    <div aria-hidden="true" className="name-intro pointer-events-none fixed inset-0 z-[70] grid place-items-center">
      <div ref={word} className="relative origin-top-left font-display text-[clamp(2rem,15vw,9rem)] leading-[0.95] font-bold tracking-[-0.035em] text-heading">
        {[...profile.name].map((letter, index) => (
          <span key={index} className="intro-letter inline-block" style={{ animationDelay: `${index * 30}ms` }}>
            {letter}
          </span>
        ))}
        <span className="intro-period inline-block text-heading-em">.</span>
        <svg viewBox="0 0 400 32" fill="none" className="absolute top-full left-0 w-full text-heading-em">
          <path d="M6 26Q150 2 321 10T375 20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" pathLength="1" />
        </svg>
      </div>
    </div>
  );
}
