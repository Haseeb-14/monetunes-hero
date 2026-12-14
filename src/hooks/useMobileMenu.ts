import { useCallback, useEffect, useState } from "react";
import { DESKTOP_MEDIA_QUERY } from "@/constants/layout";

type MobileMenu = {
  open: boolean;
  toggle: () => void;
  close: () => void;
};

/**
 * State for the full-screen mobile menu. While it is open the page behind
 * cannot scroll, Escape closes it, and so does growing the window to desktop
 * width, where the menu does not exist.
 */
export function useMobileMenu(): MobileMenu {
  const [open, setOpen] = useState(false);
  const toggle = useCallback(() => setOpen((value) => !value), []);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const desktop = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const onBreakpoint = () => {
      if (desktop.matches) close();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open, close]);

  return { open, toggle, close };
}
