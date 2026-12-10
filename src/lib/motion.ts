/**
 * Shared motion tokens for user-triggered micro-interactions (framer-motion).
 * Scroll-driven motion stays on GSAP — see DESIGN.md §7.
 * Springs, not fixed durations, so a change of mind mid-animation picks up from the current velocity.
 */
export const spring = {
  snappy: { type: "spring", stiffness: 500, damping: 30, mass: 0.8 }, // press, toggles
  smooth: { type: "spring", stiffness: 300, damping: 30 }, // layout, tabs, cards
  gentle: { type: "spring", stiffness: 180, damping: 24 }, // counters, slides
} as const;

export const fade = { duration: 0.15, ease: [0.2, 0, 0, 1] } as const;

/** Forward steps enter from the right, back steps from the left. Pass direction as `custom`. */
export const slide = {
  enter: (d: number) => ({ x: d > 0 ? 32 : -32, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (d: number) => ({ x: d > 0 ? -32 : 32, opacity: 0 }),
};
