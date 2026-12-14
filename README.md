# Monetunes hero rebuild

The hero section of [monetunes.com](https://monetunes.com), rebuilt in React, Tailwind CSS and Framer Motion.

**Live:** https://monetunes-hero.vercel.app

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck, then production build
npm run lint       # ESLint
npm run typecheck  # TypeScript only
```

Needs Node 20.19 or newer. Stack: Vite, React 19, TypeScript, Tailwind CSS 4, Framer Motion.

## Structure

```
src/
  components/
    header/     Header, NavDropdown, MobileMenu, MobileNavGroup, MenuIcon
    hero/       Hero, Headline, RoyaltySearch, SocietyNetwork, SocietySignal, LogoMarquee
    ui/         Button, Icons
  constants/    copy, links, society data, diagram geometry, animation timings
  hooks/        useCycle, useDismiss, useMobileMenu, useScrolled
  lib/          cn (class merging), geometry and navigation helpers
  types/        shared types
  index.css     design tokens as a Tailwind theme
```

| Component | What it does |
| --- | --- |
| `hero/Hero.tsx` | Layout of the section and the order things enter in |
| `hero/Headline.tsx` | The headline, revealed word by word |
| `hero/RoyaltySearch.tsx` | Search form with empty, searching and result states |
| `hero/SocietyNetwork.tsx` | The diagram: rails, hub, and one `SocietySignal` per society |
| `hero/SocietySignal.tsx` | One society's node, its travelling pulse, and the hub's ring |
| `hero/LogoMarquee.tsx` | The looping strip of society logos |
| `header/Header.tsx` | Navigation bar; the "Use Cases" dropdown, mobile menu and menu icon sit beside it |

Components hold layout and behaviour only. Text lives in `constants/content.ts`, the societies in `constants/societies.ts`, and the shared easings, variants and diagram timings in `constants/motion.ts` and `constants/network.ts`. Imports use the `@/` alias for `src/`.

## Responsive behaviour

The breakpoints follow the live site.

- **Mobile (under 768px):** one column. The diagram is hidden, the search button sits under the input below 640px, and the navigation collapses into a full-screen menu.
- **Tablet (768px to 1023px):** two columns, with the diagram on the right. The search form stays stacked so it fits the narrower column.
- **Desktop (1024px and up):** full navigation, and the input and button share one row.

The diagram is a single SVG, so it scales with its column. The page was checked at 320, 390, 820, 1024 and 1440px wide in Chrome, with no horizontal overflow at any of them.

## Animation

- **Entrance.** The headline comes into focus word by word, then the copy, form and secondary action rise in turn. In the diagram the hub appears first, the rails draw outward from it, and the six nodes fade in.
- **Payment pulses.** Each society sends a red pulse down its rail. When it lands, a ring expands from the hub, and the node's outline flashes as the pulse leaves. Each society has its own period, so the six never settle into a repeating beat.
- **One clock per society.** A single looping motion value drives each society's pulse, hub ring and node flash through `useTransform`, so the three stay in step without separately timed animations.
- **Marquee.** A CSS animation, not Framer Motion: it runs off the main thread and pauses on hover.
- **Small touches.** The "Use Cases" panel fades in under its tab, the menu icon folds into a cross, the form shakes briefly on an empty submit, and messages under the form open and close smoothly.

The pulses wait for the entrance to finish and pause while the diagram is off screen.

With the operating system's reduced-motion setting on, the pulses and marquee do not run and entrances become plain fades.

## Differences from the live site

- **Search is not connected.** The live form calls the Monetunes API. Here `RoyaltySearch` takes an `onSearch` callback, and `App.tsx` passes a stand-in that waits a moment and reports that it is a demo.
- **"Book a demo" opens the Cal.com booking page in a new tab.** The live site embeds the same page in a dialog.
- **The "Use Cases" entries are a fixed list.** The live site loads them from its CMS; here the six current pages are listed in `constants/links.ts`.
- **Navigation links point at the live site,** since this project contains only the hero.
- **The cookie banner and chat widget are not included.**

Logos and society marks are copied from the live site and stored in `src/assets`, so the page makes no third-party requests.
