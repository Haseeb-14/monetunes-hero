import type { NavItem } from "@/types";

const SITE_URL = "https://www.monetunes.com";
const APP_URL = "https://app.monetunes.com";

export const LINKS = {
  home: SITE_URL,
  signIn: `${APP_URL}/login`,
  signUp: `${APP_URL}/signup`,
  bookDemo: "https://cal.com/team/monetunes",
  calculator: `${SITE_URL}/free-royalty-calculator`,
} as const;

/** The main navigation, in display order. "Use Cases" opens a list of pages. */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Pricing", href: `${SITE_URL}/pricing` },
  { label: "Partners", href: `${SITE_URL}/partners` },
  { label: "How it works", href: `${SITE_URL}/how-it-works` },
  {
    label: "Use Cases",
    links: [
      { label: "For Booking Agencies", href: `${SITE_URL}/for/booking-agencies` },
      { label: "For Management Agencies", href: `${SITE_URL}/for/management-agencies` },
      { label: "For Songwriters", href: `${SITE_URL}/for/songwriters` },
      { label: "For Record Labels", href: `${SITE_URL}/for/record-labels` },
      { label: "For Producers", href: `${SITE_URL}/for/producers` },
      { label: "For Artists", href: `${SITE_URL}/for/artists` },
    ],
  },
  { label: "Blog", href: `${SITE_URL}/blog` },
];

/** Spread onto links that open another site in a new tab. */
export const NEW_TAB_PROPS = { target: "_blank", rel: "noreferrer" } as const;
