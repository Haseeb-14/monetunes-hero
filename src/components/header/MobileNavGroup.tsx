import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";
import { ChevronDownIcon } from "@/components/ui/Icons";
import { EASE_OUT, FADE_UP } from "@/constants/motion";
import { cn } from "@/lib/cn";
import type { NavGroup } from "@/types";
import { MOBILE_NAV_LINK_CLASS } from "./styles";

type Props = {
  group: NavGroup;
  /** Called when one of the group's links is followed. */
  onNavigate: () => void;
};

/** A mobile-menu row that expands to show a list of links. */
export function MobileNavGroup({ group, onNavigate }: Props) {
  const [open, setOpen] = useState(false);
  const listId = useId();

  return (
    <>
      <motion.button
        type="button"
        variants={FADE_UP}
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={listId}
        className={cn(MOBILE_NAV_LINK_CLASS, "flex items-center justify-between")}
      >
        {group.label}
        <ChevronDownIcon
          className={cn("size-4 transition-transform duration-200", open && "rotate-180")}
        />
      </motion.button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={listId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-0.5 pl-4">
              {group.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={onNavigate}
                  className={cn(MOBILE_NAV_LINK_CLASS, "py-2.5")}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
