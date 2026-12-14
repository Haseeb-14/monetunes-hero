import type { HeadlineWord } from "@/types";

export const HEADLINE: readonly HeadlineWord[] = [
  { text: "Find" },
  { text: "royalties" },
  { text: "you’re" },
  { text: "owed", highlight: true, suffix: "." },
];

export const HERO_COPY = {
  description:
    "Monetunes scans 200+ collection societies to find black box royalties that belong to you. Keep 100% ownership.",
  demoPrompt: "Label, publisher or manager?",
  demoCta: "Book a demo",
  marqueeLabel: "We reconcile across 200+ societies",
  networkLabel:
    "Monetunes collecting royalties from PRS for Music, GEMA, SACEM, ASCAP, JASRAC, and 200+ collection societies worldwide",
} as const;

export const SEARCH_COPY = {
  placeholder: "Artist name or Spotify link",
  submit: "Find my royalties",
  searching: "Searching",
  emptyError: "Enter an artist name or a Spotify link.",
  failedError: "Something went wrong. Please try again.",
} as const;

export const NAV_COPY = {
  calculator: "Free Royalty Calculator",
  bookDemo: "Book a demo",
  signIn: "Sign in",
  signUp: "Sign up",
  openMenu: "Open menu",
  closeMenu: "Close menu",
} as const;
