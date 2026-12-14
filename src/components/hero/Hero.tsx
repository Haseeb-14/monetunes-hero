import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { HERO_COPY } from "@/constants/content";
import { LINKS, NEW_TAB_PROPS } from "@/constants/links";
import { EASE_OUT, FADE_UP, HERO_ENTRANCE, stagger } from "@/constants/motion";
import type { SearchHandler } from "@/types";
import { Headline } from "./Headline";
import { LogoMarquee } from "./LogoMarquee";
import { RoyaltySearch } from "./RoyaltySearch";
import { SocietyNetwork } from "./SocietyNetwork";

type Props = {
  onSearch: SearchHandler;
};

export function Hero({ onSearch }: Props) {
  return (
    <section className="relative bg-canvas">
      {/* Slightly shorter than the viewport, so the next section peeks in. */}
      <div className="mx-auto flex min-h-[calc(100dvh-80px)] w-full max-w-7xl flex-col px-6 md:min-h-[calc(100dvh-96px)]">
        <div className="flex flex-1 flex-col justify-center pt-20 pb-10 md:pt-32 lg:pt-36">
          <div className="grid gap-10 md:grid-cols-2 xl:gap-16">
            <motion.div
              variants={stagger(HERO_ENTRANCE.columnStagger, HERO_ENTRANCE.columnDelay)}
              initial="hidden"
              animate="visible"
            >
              <Headline />

              <motion.p
                variants={FADE_UP}
                className="mt-6 max-w-[48ch] text-base leading-relaxed text-fg-secondary md:mt-7 md:text-lg md:leading-7"
              >
                {HERO_COPY.description}
              </motion.p>

              <motion.div variants={FADE_UP} id="find-royalties" className="mt-8 scroll-mt-24">
                <RoyaltySearch onSearch={onSearch} />
              </motion.div>

              <motion.div
                variants={FADE_UP}
                className="mt-6 flex flex-wrap items-center gap-2 sm:gap-x-3"
              >
                <span className="text-sm text-fg-secondary">{HERO_COPY.demoPrompt}</span>
                <ButtonLink
                  variant="outline"
                  href={LINKS.bookDemo}
                  {...NEW_TAB_PROPS}
                  className="px-3 sm:px-3.5"
                >
                  {HERO_COPY.demoCta}
                </ButtonLink>
              </motion.div>
            </motion.div>

            {/* The diagram needs a column of its own, so it starts at tablet width. */}
            <div className="hidden self-start md:block md:pt-2">
              <SocietyNetwork />
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: HERO_ENTRANCE.marqueeDuration,
            delay: HERO_ENTRANCE.marqueeDelay,
            ease: EASE_OUT,
          }}
        >
          <LogoMarquee />
        </motion.div>
      </div>
    </section>
  );
}
