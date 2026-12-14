import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useId, useRef, useState } from "react";
import { ChevronDownIcon } from "@/components/ui/Icons";
import { EASE_OUT } from "@/constants/motion";
import { useDismiss } from "@/hooks/useDismiss";
import { cn } from "@/lib/cn";
import type { NavGroup } from "@/types";
import { NAV_LINK_CLASS } from "./styles";

type Props = {
  group: NavGroup;
};

/** A desktop navigation entry that opens a panel of links below it. */
export function NavDropdown({ group }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const close = useCallback(() => setOpen(false), []);

  useDismiss(ref, open, close);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        className={NAV_LINK_CLASS}
      >
        {group.label}
        <ChevronDownIcon
          className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            className="absolute top-full left-0 mt-2 w-[440px] rounded-md border border-fg/12 bg-surface-2 p-2"
          >
            <div className="grid grid-cols-2 gap-0.5">
              {group.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  className="block rounded-sm p-3 text-sm font-medium text-fg transition-colors duration-150 hover:bg-fg/6"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
