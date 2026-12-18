import { useState } from 'react';
import { profile } from '../../../data/profile';
import { DevHint } from '../../ui/DevHint';

const tone = '[filter:sepia(0.08)] dark:[filter:sepia(0.08)_brightness(0.95)]';

// Both layouts must select the same resource, including the CSS-hidden one.
function Portrait({ className, onError }: { className: string; onError: () => void }) {
  return (
    <picture className="contents">
      <source media="(width < 64rem)" srcSet={profile.photoSmall} />
      <img
        src={profile.photo}
        width={1024}
        height={1536}
        fetchPriority="high"
        alt={`Portrait of ${profile.name}`}
        className={className}
        onError={onError}
      />
    </picture>
  );
}

/**
 * Small screens: the portrait sits beside the name.
 * Large screens use HeroBackdrop instead.
 */
export function HeroPhoto() {
  const [failed, setFailed] = useState(!profile.photo);

  return (
    <div className="relative isolate mx-auto w-full max-w-sm lg:hidden">
      <div className="aspect-square overflow-hidden rounded-full bg-surface-2">
        {failed ? (
          <div className="grid h-full place-items-center font-display text-3xl font-bold text-accent-soft">
            {profile.name.charAt(0)}
          </div>
        ) : (
          <Portrait
            className={`h-full w-full object-cover object-top ${tone}`}
            onError={() => setFailed(true)}
          />
        )}
      </div>

      {failed && (
        <div className="mt-4">
          <DevHint>Add your photo as public/solomon-portrait.webp (or change profile.photo in src/data/profile.ts).</DevHint>
        </div>
      )}
    </div>
  );
}

/** Leave clearance for the fixed header and keep the entire portrait in proportion. */
export function HeroBackdrop() {
  const [failed, setFailed] = useState(!profile.photo);
  if (failed) return null;

  return (
    <div className="absolute top-24 bottom-0 left-[56%] -z-10 hidden w-[40%] max-w-[36rem] items-center justify-center lg:flex">
      <Portrait
        className={`h-auto max-h-full w-auto max-w-full [mask-image:linear-gradient(to_top,transparent,black_12%)] ${tone}`}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
