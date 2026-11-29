/**
 * Combinations of Tailwind classes used in several places (instead of CSS of its own: globals.css
 * only configures Tailwind).
 */

/** The small uppercase label above a heading (its line height, the text's: text-xs would set one). */
export const EYEBROW = "font-mono text-[0.75rem] tracking-[0.12em] text-accent uppercase";

/** The faint engineering-paper grid behind the hero (and the 404 and offline pages). */
export const HERO_GRID =
  "bg-[linear-gradient(var(--color-grid)_1px,transparent_1px),linear-gradient(90deg,var(--color-grid)_1px,transparent_1px)] bg-size-[32px_32px]";

/** A header rising into place on arrival (none when the visitor prefers reduced motion)… */
export const REVEAL = "motion-safe:animate-rise";
/** …and what follows it, a moment later. */
export const REVEAL_NEXT = "motion-safe:animate-rise [animation-delay:0.12s]";

/**
 * The tinted backdrop a project's screenshot rises from (cards and documentation pages): a glow of
 * the project's hue (--project, see projects/project-hue.ts) over the paper grid. One `background`
 * shorthand, sizes included (`/24px 24px`): a separate background-size class could come before it.
 */
export const PROJECT_STAGE =
  "[background:radial-gradient(120%_100%_at_0%_0%,color-mix(in_srgb,var(--project)_24%,transparent),transparent_62%),linear-gradient(var(--color-grid)_1px,transparent_1px)_0_0/24px_24px,linear-gradient(90deg,var(--color-grid)_1px,transparent_1px)_0_0/24px_24px,color-mix(in_srgb,var(--project)_6%,var(--color-surface))]";

/** A <details> whose <summary> has no browser marker (each one draws its own chevron)… */
export const PLAIN_SUMMARY = "cursor-pointer list-none [&::-webkit-details-marker]:hidden";
/** …which turns over while it is open (the <details> needs `group`). */
export const CHEVRON = "transition-transform group-open:rotate-180";

/** Long-form text on the project documentation pages: its links and code (blocks are spaced by space-y). */
export const PROSE_DOC =
  "[&_a]:font-semibold [&_a]:text-accent [&_a:hover]:underline [&_code]:rounded-[0.3rem] [&_code]:bg-raised [&_code]:px-[0.35em] [&_code]:py-[0.1em] [&_code]:font-mono [&_code]:text-[0.875em]";
