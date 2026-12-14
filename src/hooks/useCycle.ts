import { animate, useMotionValue, type MotionValue } from "framer-motion";
import { useEffect } from "react";

type Options = {
  /** Length of one loop, in seconds. */
  duration: number;
  /** Seconds to wait before the first loop. */
  delay?: number;
  /** The loop only runs while this is true. */
  enabled: boolean;
};

/**
 * A motion value that loops linearly from 0 to 1 while enabled, and rests at 0
 * otherwise. Derive several animations from it with `useTransform` to keep
 * them in step.
 */
export function useCycle({ duration, delay = 0, enabled }: Options): MotionValue<number> {
  const cycle = useMotionValue(0);

  useEffect(() => {
    if (!enabled) return;

    const controls = animate(cycle, [0, 1], {
      duration,
      delay,
      ease: "linear",
      repeat: Infinity,
    });
    return () => {
      controls.stop();
      cycle.set(0);
    };
  }, [cycle, duration, delay, enabled]);

  return cycle;
}
