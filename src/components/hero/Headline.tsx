import { motion } from "framer-motion";
import { Fragment } from "react";
import { HEADLINE } from "@/constants/content";
import { HEADLINE_WORD, HERO_ENTRANCE, stagger } from "@/constants/motion";

/** The hero headline, which comes into focus one word at a time. */
export function Headline() {
  return (
    <motion.h1
      variants={stagger(HERO_ENTRANCE.wordStagger)}
      className="max-w-2xl text-5xl leading-[0.98] font-extrabold tracking-tight text-balance text-fg md:text-6xl md:leading-none lg:text-7xl"
    >
      {HEADLINE.map((word, index) => (
        <Fragment key={word.text}>
          {/* Real spaces between the words keep wrapping and screen readers natural. */}
          {index > 0 && " "}
          <motion.span variants={HEADLINE_WORD} className="inline-block">
            <span className={word.highlight ? "text-brand" : undefined}>{word.text}</span>
            {word.suffix}
          </motion.span>
        </Fragment>
      ))}
    </motion.h1>
  );
}
