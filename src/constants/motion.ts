import type { Variants } from "framer-motion";

/** The site's reveal curve: fast start, long soft landing. */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** Parent that reveals its children one after another. */
export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
});

/** Standard entrance: fade in while rising a few pixels. */
export const FADE_UP: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT },
  },
};

/** A headline word coming into focus. */
export const HEADLINE_WORD: Variants = {
  hidden: { opacity: 0, y: "0.3em", filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: EASE_OUT },
  },
};

/** Entrance timings for the hero's text column and logo strip, in seconds. */
export const HERO_ENTRANCE = {
  columnStagger: 0.1,
  columnDelay: 0.15,
  wordStagger: 0.07,
  marqueeDelay: 0.7,
  marqueeDuration: 0.9,
} as const;

/** Entrance of the header bar and the mobile menu panel. */
export const HEADER_ENTRANCE = {
  hidden: { opacity: 0, y: -8 },
  visible: { opacity: 1, y: 0 },
} as const;

/** Horizontal nudge played on the search form when it is submitted empty. */
export const SHAKE = {
  x: [0, -6, 6, -3, 3, 0],
  transition: { duration: 0.35 },
};

/** Timing shared by the menu icon's rotation and its dash morph. */
export const MENU_ICON_TRANSITION = { duration: 0.5, ease: "easeInOut" } as const;
