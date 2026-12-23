# Love For Code 2.0 — Zero Hour

The official event website and registration experience for **Love For Code 2.0**, the flagship hackathon by **Web & Coding Club, NIT Patna**.

36 hours. 6 tracks. 8 themes. ₹17,000 prize pool. **12–14 February 2027**, NIT Patna.

## Event At A Glance

| | |
| --- | --- |
| **Dates** | 12–14 February 2027 (36 hours) |
| **Venue** | NIT Patna, Bihar |
| **Team size** | 2–4 members |
| **Registration deadline** | 20 January 2027 |
| **Prize pool** | ₹17,000 total |
| **Tracks** | Web Development, App Development, Blockchain, AI/ML, Cybersecurity, Open Innovation |

### Prizes

- **Champion** — ₹7,000
- **First Runner-Up** — ₹5,000
- **Second Runner-Up** — ₹3,000
- **Best 1st Year Team** — ₹2,000
- **Total** — ₹17,000

### Timeline

1. **05 Jan 2027** — Registrations Open
2. **20 Jan 2027** — Idea Submission
3. **28 Jan 2027** — Shortlist Revealed
4. **12 Feb 2027 · 18:00** — Hackathon Begins
5. **14 Feb 2027 · 06:00** — Submissions Close
6. **14 Feb 2027 · 16:00** — Grand Finale

## Features

- **Home page (`/`)** — Hero with live countdown to zero hour and IST clock, sticky scroll manifesto, tracks accordion, 8-theme coverflow carousel, prize stage, 3D helix timeline, ID card generator, team status lookup, about section, sponsors, and final CTA.
- **Registration (`/register`)** — Client-side validated team registration form (name, email, phone, college, team name, team size, track, idea, code of conduct) with success state and generated team ID. Includes links to make an ID card.
- **ID Card Generator** — Enter name, role, team, and track, upload a photo (up to 6 MB), preview the card, and download a PNG built entirely in the browser.
- **Team Status Lookup** — Look up a team ID to view stage, track, members, mentor, room, score, and rank. Try the demo IDs `LFC-0427`, `LFC-1190`, and `LFC-2208`.
- **Motion & Accessibility** — GSAP + ScrollTrigger animations, Lenis smooth scrolling, reveal-on-scroll, session-based intro loader, and `prefers-reduced-motion` fallbacks. WebGL has a fallback list when unavailable.
- **Design System** — Dark near-black/maroon (`#0B0305`) palette, Archivo variable font (with width axis for expanded heavy display type), native browser cursor, uppercase UI typography with sentence-case body copy, and a full-width navigation bar with a responsive mobile menu.

> **Note:** Registration, team status, and sponsor content are front-end demos — there is no backend/API. Registrations are persisted in `localStorage` under `lfc-zero-hour-registration`, and team lookup uses static demo data.

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router, static prerendering)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/) + custom CSS design system
- [GSAP + ScrollTrigger](https://gsap.com/) for scroll-driven animation
- [Lenis](https://lenis.darkroom.engineering/) for smooth scrolling
- [Three.js](https://threejs.org/) for the 3D helix timeline
- [lucide-react](https://lucide.dev/) for icons
- [html-to-image](https://github.com/bubkoo/html-to-image) for ID card PNG export

## Getting Started

### Prerequisites

- Node.js 20.9+ (required by Next.js 16)
- npm

### Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | Run TypeScript with `tsc --noEmit` |
| `npm run analyze` | Open the Next.js/Turbopack bundle analyzer |

## Project Structure

```text
app/
  layout.tsx            Root layout, Archivo font, metadata, nav, loader
  page.tsx              Home page composition
  register/page.tsx     Team registration route
  globals.css           Design tokens, typography, shared styles
  styles/
    hero.css            Navbar, hero, loader, mobile menu
    sections-a.css      Tracks, themes, prizes, timeline
    sections-b.css      Team status, ID card
    sections-c.css      About, sponsors, register, footer
components/
  Nav.tsx               Full-width responsive navigation
  Hero.tsx              Sticky hero, countdown, manifesto
  Tracks.tsx            Six-track accordion rail
  Themes.tsx            3D coverflow theme carousel
  Prizes.tsx            Podium and special award
  Timeline.tsx          Timeline section shell (server component)
  TimelineClock.tsx     Live countdown strip client island
  HelixTimelineMount.tsx Lazy-mounts the helix near the viewport (IntersectionObserver)
  HelixTimeline.tsx     Three.js helix timeline + WebGL fallback
  IdCardSection.tsx     Interactive ID card builder and PNG export
  IdCardArt.tsx         ID card artwork
  TeamStatus.tsx        Team ID lookup dashboard
  About.tsx             Story, stats, marquee gallery
  Sponsors.tsx          Sponsor tiers
  RegisterForm.tsx      Registration form and success state
  Footer.tsx            Final CTA + minimal footer (compact on /register)
  PageLoader.tsx        Intro loader
  SmoothScroll.tsx      Lenis + anchor scroll integration
  Reveal.tsx            Scroll reveal helper
  MagneticButton.tsx    Animated button/link wrapper
  BrandShapes.tsx       Brand starburst helper
lib/
  data.ts               Tracks, themes, timeline, prizes, sponsors data
  teams.ts              Demo teams and team lookup
public/images/          Event, theme, and atmosphere imagery
```

## Editing Content

- **Event copy, tracks, themes, timeline, sponsors** — `lib/data.ts`
- **Team status demo data and lookup latency** — `lib/teams.ts`
- **Event date for hero countdown** — `EVENT_START` in `lib/data.ts`
- **Colors, fonts, typography rules** — `app/globals.css` and `app/styles/*.css`
- **Registration fields, validation, and storage key** — `components/RegisterForm.tsx`
- **Site metadata and Open Graph tags** — `app/layout.tsx`

## Deployment

```bash
npm run build
npm run start
```

`/` and `/register` are statically prerendered. `next.config.ts` enables Next's image optimizer with AVIF/WebP output, so production deployment needs a Node server (`npm run start` / Vercel) rather than a purely static file host unless you pre-generate optimized images. Next.js dev indicators are hidden.

## Contact

Questions or support: **hello@loveforcode.in**

Built for **Love For Code 2.0 — Zero Hour** by Web & Coding Club, NIT Patna.
