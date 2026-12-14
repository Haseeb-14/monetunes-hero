/**
 * Geometry and timing for the hero diagram. Lengths are in the SVG's own
 * coordinate space; times are in seconds or fractions of a payment cycle.
 */

export const NETWORK_VIEW_BOX = "360 150 532 336";

/** The Monetunes tile in the middle. `half` is half its side length. */
export const HUB = { x: 626, y: 318, half: 66, radius: 12, markSize: 66 } as const;

export const NODE_RADIUS = 48;

/** A node's outline at rest, and at the moment a payment leaves it. */
export const NODE_STROKE = {
  idle: "rgba(249, 249, 249, 0.18)",
  active: "rgba(216, 26, 55, 0.7)",
} as const;

/** Entrance order: hub, then the rails drawing outward, then the nodes. */
export const NETWORK_ENTRANCE = {
  hubDelay: 0.3,
  railDelay: 0.55,
  nodeDelay: 0.75,
  /** Gap between one rail or node and the next. */
  step: 0.06,
} as const;

/**
 * The pulse is a comet: stacked dashes that share a head and get shorter and
 * thicker toward it, so their overlap fades out along the tail.
 */
export const COMET = {
  layers: 8,
  /** Shortest and longest dash, as fractions of the rail. */
  headLength: 0.03,
  tailLength: 0.34,
  headWidth: 2.6,
  tailWidth: 1.4,
  layerOpacity: 0.28,
} as const;

/** Milestones of one payment cycle, as fractions of the cycle. */
export const PULSE = {
  /** After arriving, how long the hub takes to swallow the comet's tail. */
  absorb: 0.13,
  /** After arriving, when the hub's ring peaks and when it has faded. */
  ringPeak: 0.03,
  ringEnd: 0.21,
  /** When the node's outline flash peaks and ends. */
  flashPeak: 0.04,
  flashEnd: 0.24,
} as const;
