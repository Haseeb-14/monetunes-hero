import { motion } from "framer-motion";
import logo from "@/assets/monetunes-logo.png";
import { ButtonLink } from "@/components/ui/Button";
import { NAV_COPY } from "@/constants/content";
import { HEADER_SCROLL_THRESHOLD, MOBILE_MENU_ID } from "@/constants/layout";
import { LINKS, NAV_ITEMS, NEW_TAB_PROPS } from "@/constants/links";
import { EASE_OUT, HEADER_ENTRANCE } from "@/constants/motion";
import { useMobileMenu } from "@/hooks/useMobileMenu";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/cn";
import { isNavGroup } from "@/lib/nav";
import { MenuIcon } from "./MenuIcon";
import { MobileMenu } from "./MobileMenu";
import { NavDropdown } from "./NavDropdown";
import { CALCULATOR_LINK_CLASS, NAV_LINK_CLASS } from "./styles";

export function Header() {
  const menu = useMobileMenu();
  const scrolled = useScrolled(HEADER_SCROLL_THRESHOLD);

  // Transparent over the hero; solid once the page scrolls or the menu opens.
  const solid = scrolled || menu.open;

  return (
    <>
      <motion.header
        variants={HEADER_ENTRANCE}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.6, ease: EASE_OUT }}
        className={cn(
          "fixed top-0 z-50 w-full border-b transition-colors duration-300",
          solid ? "border-fg/12 bg-canvas/85 backdrop-blur-sm" : "border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-6 md:gap-6">
          <a href={LINKS.home} className="flex shrink-0 items-center">
            <img src={logo} alt="Monetunes" width={150} height={28} className="h-7 w-auto" />
          </a>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) =>
              isNavGroup(item) ? (
                <NavDropdown key={item.label} group={item} />
              ) : (
                <a key={item.href} href={item.href} className={NAV_LINK_CLASS}>
                  {item.label}
                </a>
              ),
            )}
            <a href={LINKS.calculator} className={cn(CALCULATOR_LINK_CLASS, "ml-1 px-2.5 py-1")}>
              {NAV_COPY.calculator}
            </a>
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <div className="hidden items-center gap-3 lg:flex">
              <ButtonLink href={LINKS.bookDemo} {...NEW_TAB_PROPS}>
                {NAV_COPY.bookDemo}
              </ButtonLink>
              <div className="flex items-center border-l border-fg/15 pl-2.5">
                <ButtonLink variant="ghost" href={LINKS.signIn}>
                  {NAV_COPY.signIn}
                </ButtonLink>
                <ButtonLink variant="ghost" href={LINKS.signUp}>
                  {NAV_COPY.signUp}
                </ButtonLink>
              </div>
            </div>

            <a
              href={LINKS.signUp}
              className="inline-flex h-9 items-center rounded-sm border border-fg/20 px-3 text-sm font-semibold text-fg transition-colors duration-150 hover:border-fg/40 lg:hidden"
            >
              {NAV_COPY.signUp}
            </a>
            <button
              type="button"
              onClick={menu.toggle}
              aria-expanded={menu.open}
              aria-controls={MOBILE_MENU_ID}
              aria-label={menu.open ? NAV_COPY.closeMenu : NAV_COPY.openMenu}
              className="-mx-1.5 flex size-10 items-center justify-center text-fg-secondary transition-colors duration-150 hover:text-fg lg:hidden"
            >
              <MenuIcon open={menu.open} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* A sibling of the header, not a child: the header's transform and
          backdrop filter would otherwise become the containing block for
          the menu's `fixed` positioning. */}
      <MobileMenu open={menu.open} onNavigate={menu.close} />
    </>
  );
}
