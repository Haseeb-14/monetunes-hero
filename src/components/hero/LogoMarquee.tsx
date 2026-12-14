import { HERO_COPY } from "@/constants/content";
import { MARQUEE_SOCIETIES } from "@/constants/societies";
import { cn } from "@/lib/cn";

const EDGE_FADE = "pointer-events-none absolute inset-y-0 z-10 w-24 from-canvas to-transparent md:w-32";

// The list is rendered twice and the track slides left by exactly one copy,
// so the loop has no seam. The second copy is hidden from screen readers.
const COPIES = [0, 1] as const;

/**
 * Endless strip of society logos. It runs as a CSS animation, which stays on
 * the compositor and pauses on hover.
 */
export function LogoMarquee() {
  return (
    <div className="shrink-0 overflow-hidden border-t border-fg/8 pt-7 pb-10 md:pb-16">
      <p className="mb-4 text-[11px] font-medium tracking-[0.2em] text-fg-secondary uppercase">
        {HERO_COPY.marqueeLabel}
      </p>

      <div className="relative">
        <div className={cn(EDGE_FADE, "left-0 bg-linear-to-r")} />
        <div className={cn(EDGE_FADE, "right-0 bg-linear-to-l")} />

        <div className="flex w-max animate-marquee items-center will-change-transform hover:[animation-play-state:paused] motion-reduce:animate-none">
          {COPIES.map((copy) => (
            <ul key={copy} aria-hidden={copy > 0} className="flex items-center">
              {MARQUEE_SOCIETIES.map((society) => (
                <li
                  key={society.name}
                  className="flex h-14 w-[148px] shrink-0 items-center justify-center md:h-20 md:w-[178px]"
                >
                  <img
                    src={society.src}
                    alt={copy === 0 ? `${society.name} logo` : ""}
                    decoding="async"
                    draggable={false}
                    className="max-h-full max-w-full object-contain opacity-70 brightness-0 invert transition-opacity hover:opacity-100"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
