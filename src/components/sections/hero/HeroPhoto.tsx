import { useState } from 'react';
import { profile } from '../../../data/profile';
import { DevHint } from '../../ui/DevHint';

/*
 * The portrait's light backdrop is blended into the page: multiply in the light theme, normal and a touch dimmer in
 * the dark theme. The photo is black and white apart from a faint mint backdrop, so it is set fully greyscale and then
 * warmed slightly, which makes that backdrop read as cream. The section must paint its own background for the blend
 * to work (Hero sets bg-bg).
 */
const blend =
  'mix-blend-multiply [filter:grayscale(1)_sepia(0.15)] dark:mix-blend-normal dark:[filter:grayscale(1)_sepia(0.15)_brightness(0.88)]';

/**
 * Small screens: the portrait sits below the text, its edges fading into the page.
 * Large screens use HeroBackdrop instead.
 */
export function HeroPhoto() {
  const [failed, setFailed] = useState(!profile.photo);

  return (
    <div className="relative isolate mx-auto w-full max-w-sm lg:hidden">
      <div className="aspect-[4/5]">
        {failed ? (
          <div className="grid h-full place-items-center font-display text-8xl font-bold text-accent-soft">
            {profile.name.charAt(0)}
          </div>
        ) : (
          <img
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            className={`h-full w-full [mask-image:radial-gradient(ellipse_closest-side,black_60%,transparent_100%)] object-cover object-[center_15%] ${blend}`}
            onError={() => setFailed(true)}
          />
        )}
      </div>

      {failed && (
        <div className="mt-4">
          <DevHint>Add your photo as public/me.jpg (or change profile.photo in src/data/profile.ts).</DevHint>
        </div>
      )}
    </div>
  );
}

/**
 * Large screens (lg and up): the portrait fills the right side of the hero, top to bottom, and fades into the page
 * on its left and bottom edges, like the design reference. Hidden when there is no photo.
 */
export function HeroBackdrop() {
  const [failed, setFailed] = useState(!profile.photo);
  if (failed) return null;

  return (
    <div className="absolute inset-y-0 right-0 -z-10 hidden w-[45%] max-w-[680px] lg:block">
      <img
        src={profile.photo}
        alt={`Portrait of ${profile.name}`}
        className={`h-full w-full [mask-image:linear-gradient(to_right,transparent,black_38%),linear-gradient(to_top,transparent,black_18%)] [mask-composite:intersect] object-cover object-[center_10%] ${blend}`}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
