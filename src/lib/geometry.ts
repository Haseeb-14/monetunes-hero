import type { Line } from "@/types";

/** SVG path data for a straight line. */
export const linePath = ({ x1, y1, x2, y2 }: Line) => `M${x1},${y1} L${x2},${y2}`;

export const lineLength = ({ x1, y1, x2, y2 }: Line) => Math.hypot(x2 - x1, y2 - y1);
