import { AnimatePresence, motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { NAV_COPY } from "@/constants/content";
import { MOBILE_MENU_ID } from "@/constants/layout";
import { LINKS, NAV_ITEMS, NEW_TAB_PROPS } from "@/constants/links";
import { EASE_OUT, FADE_UP, HEADER_ENTRANCE, stagger } from "@/constants/motion";
import { cn } from "@/lib/cn";
import { isNavGroup } from "@/lib/nav";
import { MobileNavGroup } from "./MobileNavGroup";
import { CALCULATOR_LINK_CLASS, MOBILE_NAV_LINK_CLASS } from "./styles";

type Props = {
  open: boolean;
  /** Called when a link is followed, so the menu does not stay open behind it. */
  onNavigate: () => void;
};

/** Full-screen navigation for widths below `lg`. */
export function MobileMenu({ open, onNavigate }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id={MOBILE_MENU_ID}
          variants={HEADER_ENTRANCE}
          initial="hidden"
          animate="visible"
          exit="hidden"
          transition={{ duration: 0.25, ease: EASE_OUT }}
          className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-canvas pb-6 lg:hidden"
        >
          <motion.div variants={stagger(0.04, 0.05)} className="mx-auto max-w-7xl">
            <nav aria-label="Mobile" className="flex flex-col gap-1 px-4 pt-4">
              {NAV_ITEMS.map((item) =>
                isNavGroup(item) ? (
                  <MobileNavGroup key={item.label} group={item} onNavigate={onNavigate} />
                ) : (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    variants={FADE_UP}
                    className={MOBILE_NAV_LINK_CLASS}
                  >
                    {item.label}
                  </motion.a>
                ),
              )}
              <motion.a
                href={LINKS.calculator}
                onClick={onNavigate}
                variants={FADE_UP}
                className={cn(CALCULATOR_LINK_CLASS, "mt-2 px-4 py-3")}
              >
                {NAV_COPY.calculator}
              </motion.a>
            </nav>

            <motion.div
              variants={FADE_UP}
              className="mt-4 flex flex-col gap-2 border-t border-fg/12 px-4 pt-4"
            >
              <ButtonLink
                href={LINKS.bookDemo}
                {...NEW_TAB_PROPS}
                onClick={onNavigate}
                size="md"
                className="w-full"
              >
                {NAV_COPY.bookDemo}
              </ButtonLink>
              <div className="flex gap-2">
                <ButtonLink variant="outline" size="md" href={LINKS.signIn} className="w-full">
                  {NAV_COPY.signIn}
                </ButtonLink>
                <ButtonLink variant="outline" size="md" href={LINKS.signUp} className="w-full">
                  {NAV_COPY.signUp}
                </ButtonLink>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
