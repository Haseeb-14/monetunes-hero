import { motion } from "framer-motion";
import { MENU_ICON_TRANSITION } from "@/constants/motion";

// One continuous stroke: top bar, a loop down the middle, bottom bar. A dash
// pattern decides which parts of it show.
const STROKE_PATH =
  "M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22";

/** Closed: a short dash at each end of the stroke, the top and bottom bars. */
const CLOSED = { strokeDasharray: "12 63", strokeDashoffset: 0 };
/** Open: one dash on the vertical stretch, which crosses the middle bar. */
const OPEN = { strokeDasharray: "20 300", strokeDashoffset: -32.42 };

type Props = {
  open: boolean;
};

/**
 * The site's menu icon: three staggered bars that become a cross. Opening
 * slides the dash onto the vertical stretch to make a plus, and turns the
 * whole icon 45°.
 */
export function MenuIcon({ open }: Props) {
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-7"
      initial={false}
      animate={{ rotate: open ? -45 : 0 }}
      transition={MENU_ICON_TRANSITION}
    >
      <motion.path
        d={STROKE_PATH}
        initial={false}
        animate={open ? OPEN : CLOSED}
        transition={MENU_ICON_TRANSITION}
      />
      <path d="M7 16 27 16" />
    </motion.svg>
  );
}
