import { motion, useInView, useReducedMotion } from "framer-motion";
import { useCallback, useId, useRef, useState } from "react";
import mark from "@/assets/monetunes-mark.png";
import { HERO_COPY } from "@/constants/content";
import { EASE_OUT } from "@/constants/motion";
import { HUB, NETWORK_ENTRANCE, NETWORK_VIEW_BOX } from "@/constants/network";
import { NETWORK_SOCIETIES } from "@/constants/societies";
import { linePath } from "@/lib/geometry";
import { SocietySignal } from "./SocietySignal";

const LAST_SOCIETY = NETWORK_SOCIETIES.length - 1;

/**
 * Collection societies paying into Monetunes. Each society sends a pulse down
 * its rail; when the pulse lands, the hub rings.
 */
export function SocietyNetwork() {
  const ref = useRef<SVGSVGElement>(null);
  const railGradientId = useId();
  const inView = useInView(ref, { amount: 0.2 });
  const reducedMotion = useReducedMotion();
  const [entered, setEntered] = useState(false);
  const handleEntered = useCallback(() => setEntered(true), []);

  // Pulses wait for the entrance to finish, pause off screen, and never run
  // for people who ask for reduced motion.
  const live = entered && inView && !reducedMotion;

  return (
    <svg
      ref={ref}
      viewBox={NETWORK_VIEW_BOX}
      preserveAspectRatio="xMaxYMid meet"
      className="block h-auto w-full"
      fill="none"
      role="img"
      aria-label={HERO_COPY.networkLabel}
    >
      <defs>
        <linearGradient id={railGradientId} gradientUnits="userSpaceOnUse" x1="459" y1="0" x2="787" y2="0">
          <stop offset="0" stopColor="#F9F9F9" stopOpacity="0.14" />
          <stop offset="0.5" stopColor="#F9F9F9" stopOpacity="0.34" />
          <stop offset="1" stopColor="#F9F9F9" stopOpacity="0.14" />
        </linearGradient>
      </defs>

      <g stroke={`url(#${railGradientId})`} strokeWidth={1.5} strokeLinecap="round">
        {NETWORK_SOCIETIES.map((society, index) => (
          <motion.path
            key={society.name}
            d={linePath(society.rail)}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              duration: 0.7,
              delay: NETWORK_ENTRANCE.railDelay + index * NETWORK_ENTRANCE.step,
              ease: EASE_OUT,
            }}
          />
        ))}
      </g>

      {NETWORK_SOCIETIES.map((society, index) => (
        <SocietySignal
          key={society.name}
          society={society}
          live={live}
          enterDelay={NETWORK_ENTRANCE.nodeDelay + index * NETWORK_ENTRANCE.step}
          onEntered={index === LAST_SOCIETY ? handleEntered : undefined}
        />
      ))}

      {/* The outer group positions the hub; the inner one is free to scale. */}
      <g transform={`translate(${HUB.x} ${HUB.y})`}>
        <motion.g
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: NETWORK_ENTRANCE.hubDelay, ease: EASE_OUT }}
        >
          <rect
            x={-HUB.half}
            y={-HUB.half}
            width={HUB.half * 2}
            height={HUB.half * 2}
            rx={HUB.radius}
            className="fill-brand"
          />
          {/* The mark is red on transparent; the filter turns it white. */}
          <image
            href={mark}
            x={-HUB.markSize / 2}
            y={-HUB.markSize / 2}
            width={HUB.markSize}
            height={HUB.markSize}
            preserveAspectRatio="xMidYMid meet"
            style={{ filter: "brightness(0) invert(1)" }}
          />
        </motion.g>
      </g>
    </svg>
  );
}
