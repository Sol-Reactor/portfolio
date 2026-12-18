import { useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { useEffect, useState } from 'react';

const TYPE_MS = 70;
const ERASE_MS = 35;
const HOLD_MS = 1700;
const GAP_MS = 300;

/**
 * Types each role, holds it, erases it and moves to the next, forever.
 * Screen readers get the full list once; reduced motion shows the first role, still.
 */
export function TypingRoles({ roles }: { roles: string[] }) {
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [erasing, setErasing] = useState(false);

  useEffect(() => {
    if (paused || reduce || roles.length === 0) return;
    const word = roles[index]!;
    let delay: number;
    let next: () => void;
    if (!erasing && count < word.length) {
      delay = TYPE_MS;
      next = () => setCount((c) => c + 1);
    } else if (!erasing) {
      delay = HOLD_MS;
      next = () => setErasing(true);
    } else if (count > 0) {
      delay = ERASE_MS;
      next = () => setCount((c) => c - 1);
    } else {
      delay = GAP_MS;
      next = () => {
        setErasing(false);
        setIndex((i) => (i + 1) % roles.length);
      };
    }
    const id = window.setTimeout(next, delay);
    return () => window.clearTimeout(id);
  }, [roles, index, count, erasing, reduce, paused]);

  if (roles.length === 0) return null;
  const text = reduce ? roles[0] : paused ? roles[index] : roles[index]!.slice(0, count);

  return (
    <>
      <span className="sr-only">{roles.join(', ')}</span>
      <span aria-hidden="true" className="inline-grid min-h-[1.5em] items-center align-middle">
        {/* Give the pause button a stable position even while the word is being erased. */}
        {roles.map((role) => (
          <span key={role} className="invisible col-start-1 row-start-1 pr-1.5">{role}</span>
        ))}
        <span className="col-start-1 row-start-1 inline-flex items-center">
          {text}
          {!paused && !reduce && <span className="ml-1 h-[0.9em] w-[2px] animate-blink bg-heading-em" />}
        </span>
      </span>
      {!reduce && roles.length > 1 && (
        <button
          type="button"
          className="ml-1 inline-grid size-9 cursor-pointer place-items-center rounded-full align-middle text-accent-soft hover:bg-surface-2"
          aria-label={paused ? 'Resume role animation' : 'Pause role animation'}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play aria-hidden="true" size={15} /> : <Pause aria-hidden="true" size={15} />}
        </button>
      )}
    </>
  );
}
