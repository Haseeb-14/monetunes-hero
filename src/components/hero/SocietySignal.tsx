import { cubicBezier, motion, useTransform } from "framer-motion";
import { EASE_OUT } from "@/constants/motion";
import { COMET, HUB, NODE_RADIUS, NODE_STROKE, PULSE } from "@/constants/network";
import { useCycle } from "@/hooks/useCycle";
import { lineLength, linePath } from "@/lib/geometry";
import type { NetworkSociety } from "@/types";

// The comet speeds up out of the node, then eases as the hub takes it in.
const ACCELERATE = cubicBezier(0.35, 0, 0.65, 1);
const SETTLE = cubicBezier(0.4, 0, 0.3, 1);
const LINEAR = (value: number) => value;

/** Each comet layer's position along the tail: 0 at the head, 1 at the end. */
const COMET_LAYERS = Array.from({ length: COMET.layers }, (_, layer) => layer / (COMET.layers - 1));

type Props = {
  society: NetworkSociety;
  /** Whether the payment pulse should be running. */
  live: boolean;
  /** Seconds before the node fades in. */
  enterDelay: number;
  /** Called once the node's entrance has finished. */
  onEntered?: () => void;
};

/**
 * One society in the diagram: its node, the pulse travelling down its rail,
 * and the ring the hub gives off when the pulse lands.
 */
export function SocietySignal({ society, live, enterDelay, onEntered }: Props) {
  const { arrive, rail, logo } = society;
  const length = lineLength(rail);
  const path = linePath(rail);

  // One clock per society. The comet, the hub ring and the node's flash are all
  // derived from it, so they cannot drift apart.
  const cycle = useCycle({ duration: society.duration, delay: society.delay, enabled: live });

  // The rail is drawn hub → node, so the dash starts past the node's end
  // (hidden), travels to the hub, then slides under it.
  const hiddenUnderHub = length * (COMET.tailLength + 0.02);
  const dashOffset = useTransform(
    cycle,
    [0, arrive, arrive + PULSE.absorb, 1],
    [-length, 0, hiddenUnderHub, hiddenUnderHub],
    { ease: [ACCELERATE, SETTLE, LINEAR] },
  );

  const ringStops = [0, arrive, arrive + PULSE.ringPeak, arrive + PULSE.ringEnd, 1];
  const ringOpacity = useTransform(cycle, ringStops, [0, 0, 0.9, 0, 0]);
  const ringScale = useTransform(cycle, ringStops, [1.02, 1.02, 1.09, 1.24, 1.24]);
  const ringWidth = useTransform(cycle, [0, arrive, arrive + PULSE.ringEnd, 1], [3, 3, 0.8, 0.8]);

  // The node's outline flashes red as the payment leaves it.
  const nodeStroke = useTransform(
    cycle,
    [0, PULSE.flashPeak, PULSE.flashEnd, 1],
    [NODE_STROKE.idle, NODE_STROKE.active, NODE_STROKE.idle, NODE_STROKE.idle],
  );

  return (
    <>
      <g className="stroke-brand" strokeOpacity={COMET.layerOpacity}>
        {COMET_LAYERS.map((position) => {
          const dash = length * (COMET.headLength + (COMET.tailLength - COMET.headLength) * position);
          return (
            <motion.path
              key={position}
              d={path}
              strokeWidth={COMET.headWidth + (COMET.tailWidth - COMET.headWidth) * position}
              strokeDasharray={`${dash} ${length * 2}`}
              style={{ strokeDashoffset: dashOffset }}
            />
          );
        })}
      </g>

      <motion.rect
        x={HUB.x - HUB.half}
        y={HUB.y - HUB.half}
        width={HUB.half * 2}
        height={HUB.half * 2}
        rx={HUB.radius}
        className="stroke-brand"
        style={{ opacity: ringOpacity, scale: ringScale, strokeWidth: ringWidth }}
      />

      {/* The outer group positions the node; the inner one is free to scale. */}
      <g transform={`translate(${society.x} ${society.y})`}>
        <motion.g
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: enterDelay, ease: EASE_OUT }}
          onAnimationComplete={onEntered}
        >
          <motion.circle
            r={NODE_RADIUS}
            fill="#F9F9F9"
            fillOpacity={0.04}
            strokeWidth={1}
            style={{ stroke: nodeStroke }}
          />
          {logo ? (
            <image
              href={logo.src}
              x={-logo.size / 2}
              y={-logo.size / 2}
              width={logo.size}
              height={logo.size}
              preserveAspectRatio="xMidYMid meet"
            />
          ) : (
            <text
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={23}
              fontWeight={700}
              letterSpacing={-0.5}
              className="fill-brand"
            >
              {society.label}
            </text>
          )}
        </motion.g>
      </g>
    </>
  );
}
