# SOL Design System

The source of truth for tokens is `src/index.css` (`@theme` for light, `.dark` for dark).
This file explains the intent behind them.

## Identity

- **Default theme:** warm light (cream pages, sand and sage bands, gold accents). A warm espresso dark variant is
  available from the navbar toggle and is remembered per visitor.
- **Logo:** `LogoMark` (an "S" with a terminal cursor on a gold circle) plus a handwritten Kalam wordmark that types
  `Solomon` and settles on `Sol`. `public/favicon.svg` mirrors the mark.
- **Voice:** practical, precise and honest. No invented metrics, clients or titles.

## Colour tokens

Palette and type follow a warm editorial reference (Figma "Untitled", December 2026): cream pages, alternating sand
and sage section bands, gold pill buttons, Montserrat headings with a handwritten gold accent, DM Sans body.

| Token | Light | Dark | Use |
|---|---|---|---|
| `bg` | `#fdf8f3` | `#17130f` | Page background (cream / espresso) |
| `band-sand` / `band-sage` | `#f5efe5` / `#e5e9e6` | `#1e1914` / `#1b201c` | Section bands, set by `Section`'s `tone` |
| `band-footer` | `#f5f0e8` | `#1c1713` | Footer |
| `surface` / `surface-2` | `#fffdfa` / `#f5ecdf` | `#201b16` / `#2a231c` | Cards, inputs, round icon badges, active pills |
| `line` / `line-strong` | `#ece2d3` / `#d9cab3` | `#362d24` / `#54473a` | Borders, timeline track |
| `ink` / `muted` | `#2b2620` / `#615b55` | `#f3ece2` / `#b5a998` | Body and secondary text |
| `accent` / `accent-hover` | `#94702b` / `#7f5f22` | `#94702b` / `#85641f` | Buttons (white text), root nodes |
| `accent-soft` | `#7a5b1d` | `#d9b56a` | Small gold text, icons, eyebrow numbers, active nav |
| `heading` / `heading-em` | `#1f1b16` / `#a67c30` | `#f3ece2` / `#d4a853` | Headings and their handwritten accent words |
| `danger` / `success` | `#b42318` / `#1f7a45` | `#ff8f85` / `#6fd59a` | Form feedback |

The light background values (`bg`, `band-sand`, `band-sage`, `band-footer`, `surface`, `surface-2`) are the exact
fills of the design reference's page, section bands, footer, cards and icon circles.

Contrast rules behind these values:

- The reference gold `#b48838` carries white text at only 3.2:1, so buttons use the deeper `#94702b` (4.55:1).
- `accent-soft` is at least 4.5:1 on cream, sand and sage, so it is safe for small text.
- `heading-em` is for large text only (the Kalam accent words); it is at least 3:1 on every band.

Shadow and glow tints use `rgb(var(--tint) / alpha)`: gold `148 112 43` in light, `212 168 83` in dark.
The About terminal stays dark in both themes, in warm espresso tones with a gold prompt.

## Typography

- **Montserrat** (400–800) for headings, buttons and the hero name. **DM Sans** (400–700) for body text, with
  0.01em tracking. **Kalam** (400) for the handwritten gold accent: `<em>` inside h1–h3, the hero role line and the
  wordmark. **Geist Mono** only for the About terminal. All self-hosted from `public/fonts` (SIL Open Font License).
- Hero name `clamp(3rem, 7.5vw, 5.5rem)`, weight 700, tracking -0.035em, line-height 0.95.
- Hero role line in Kalam `clamp(1.75rem, 3.8vw, 2.6rem)`, `heading-em`.
- Hero eyebrow 14px, weight 500, uppercase, tracking 0.14em, `muted`.
- Section titles `clamp(1.85rem, 4vw, 2.6rem)`, Montserrat 600, tracking -0.02em. Write `*word*` in a title for the
  handwritten accent; Kalam is set at 1.18em so it matches the Montserrat cap height.
- Section eyebrows: gold number, a short gold rule, then the label in `muted` uppercase.
- Body 16px with line-height about 1.7. Experience roles `clamp(1.05rem, 2.2vw, 1.3rem)`, company 12px bold uppercase.

## Components and patterns

- **Navbar:** fixed, a solid `bg` strip like the reference's header (a border appears once scrolled), with a shared
  sliding pill (`layoutId="nav-pill"`) for the active section.
  Below `lg` it becomes a right-side drawer (focus trapped, Esc to close, scroll locked).
- **Side rails (`xl` and up only):** socials on the left, section dots on the right. They are mouse shortcuts,
  hidden from screen readers and Tab, so the navbar stays the single primary navigation.
- **Experience:** vertical timeline with a scroll-filled track. Only a current role pulses.
- **Contact:** introduction and method cards on the left, a validated form on the right. The form delivers through
  `VITE_CONTACT_ENDPOINT` when set, otherwise it hands off to the email app and says so.
- **Cards:** 12–16px radius, 1px `line` border, soft gold-tinted shadow, small lift on hover.
- **Buttons:** fully rounded pills in Montserrat bold with 0.03em tracking. Primary is `accent` with white text;
  secondary is a gold outline. Tags, filter chips and category labels are pills too.
- **Section bands:** `App` cycles `tone` through plain, sand, plain, sage, the reference's order after its hero, so
  neighbouring sections read as separate strips without border lines. The hero is plain cream with no glow; the
  footer sits on `band-footer`.
- **Icon badges:** round `surface-2` or `band-sand` circles behind icons (hero tool row, Approach).
- **Hero portrait:** from `lg` up, `HeroBackdrop` fills the right 45% of the hero (max 680px), top to bottom, and
  fades into the page on its left and bottom edges, like the reference. Below `lg`, `HeroPhoto` shows it under the
  text with an oval fade. The photo is greyscale with `sepia(0.15)` and `mix-blend-multiply` in the light theme, so
  its light backdrop reads as cream (the hero paints `bg-bg` for the blend); the dark theme drops the blend and dims
  it slightly. The core stack and four extra tools share one icon row under the buttons.

## Motion

- Entrances: 0.3–0.6s, ease `[0.21, 0.6, 0.35, 1]`, triggered once in view.
- Micro-interactions: 150–300ms colour, shadow and transform changes. No layout-shifting hovers.
- Everything respects `prefers-reduced-motion` (`MotionConfig reducedMotion="user"` plus a CSS fallback).

## Layout

- Container `max-w-6xl` with `px-5 sm:px-8`. Sections `py-20 sm:py-28`.
- Touch targets are at least 44px. Inputs are 16px so iOS doesn't zoom.
- Z-index scale: content 0–10, side rails 30, navbar 40, drawer and overlay 50, skip link 60.
