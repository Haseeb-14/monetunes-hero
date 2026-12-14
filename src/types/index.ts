/**
 * Runs an artist lookup. Resolve with a message to show under the form (or
 * nothing), and reject if the lookup fails.
 */
export type SearchHandler = (query: string) => Promise<string | void>;

export type NavLink = {
  label: string;
  href: string;
};

/** A navigation entry that opens a list of links instead of navigating. */
export type NavGroup = {
  label: string;
  links: readonly NavLink[];
};

export type NavItem = NavLink | NavGroup;

/** One word of the hero headline. */
export type HeadlineWord = {
  text: string;
  /** Draw the word in the brand colour. */
  highlight?: boolean;
  /** Punctuation that follows the word and keeps the default colour. */
  suffix?: string;
};

/** A straight segment in the diagram's SVG coordinate space. */
export type Line = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
};

/** A society logo in the marquee. */
export type SocietyLogo = {
  name: string;
  src: string;
};

/** A society node in the hero diagram. */
export type NetworkSociety = {
  name: string;
  /** Centre of the node. */
  x: number;
  y: number;
  /** Logo and the size of the square it is drawn in. Without one, the node shows `label`. */
  logo?: { src: string; size: number };
  label?: string;
  /** Rail from the hub's edge to the node's edge. */
  rail: Line;
  /** Length of one payment cycle, in seconds. */
  duration: number;
  /** Seconds before the first cycle starts. */
  delay: number;
  /** Fraction of the cycle (0 to 1) at which the payment reaches the hub. */
  arrive: number;
};
