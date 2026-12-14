import type { NavLink } from "@/types";

const SITE_URL = "https://www.monetunes.com";
const APP_URL = "https://app.monetunes.com";

export const LINKS = {
  home: SITE_URL,
  signIn: `${APP_URL}/login`,
  signUp: `${APP_URL}/signup`,
  bookDemo: "https://cal.com/team/monetunes",
  calculator: `${SITE_URL}/free-royalty-calculator`,
} as const;

export const NAV_LINKS: readonly NavLink[] = [
  { label: "Pricing", href: `${SITE_URL}/pricing` },
  { label: "Partners", href: `${SITE_URL}/partners` },
  { label: "How it works", href: `${SITE_URL}/how-it-works` },
  { label: "Blog", href: `${SITE_URL}/blog` },
];

/** Spread onto links that open another site in a new tab. */
export const NEW_TAB_PROPS = { target: "_blank", rel: "noreferrer" } as const;
