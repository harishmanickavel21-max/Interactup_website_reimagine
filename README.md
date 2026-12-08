# InteractUp — Official Website

A modern, accessible, and interactive web platform for **InteractUp**, a registered national-level NGO empowering young people across India through opportunities, leadership, innovation, and collaboration.

## Tech Stack

- **Next.js 15 (App Router)** + **TypeScript**: Fast static/hybrid rendering, file-based routing, built-in SEO (`sitemap.ts`, `robots.ts`, Open Graph, JSON-LD).
- **Tailwind CSS**: Utility-first styling with Dark & Light theme support.
- **Framer Motion**: Purposeful, reduced-motion-aware animations (`MotionConfig reducedMotion="user"`).
- **Lucide React**: Crisp, accessible SVG icons.

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Build for production
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `src/data/siteData.ts` — **Admin-ready content store** (edit programs, events, opportunities, stats, partners, India network hubs, stories, and community profiles here).
- `src/data/translations.ts` — English (`en`) and Hindi (`hi`) UI copy.
- `src/context/AppContext.tsx` — Theme (Dark/Light) and Language (EN/HI) state.
- `src/components/` — Reusable UI components (`Navbar`, `Footer`, `CountdownBanner`, `IndiaNetworkMap`, `JourneyQuiz`, `AnimatedCounter`, `StoriesCarousel`).
- `src/app/` — App Router pages (`/`, `/programs`, `/events`, `/opportunities`, `/colleges`, `/partners`, `/community`, `/get-involved`, `/contact`).

## Deployment

- **Vercel**: Push to GitHub and import the repository in Vercel. Zero extra configuration needed.
- **Netlify**: Connect the repository with build command `npm run build` and Next.js runtime.

## Placeholder Content to Replace

Search for `[PLACEHOLDER]` in `src/data/siteData.ts` and `src/app/` to replace:
1. Impact statistics (`IMPACT_STATS`)
2. Partner names & sponsorship tier pricing (`PARTNERS`, `src/app/partners/page.tsx`)
3. Alumni stories & community member profiles (`STORIES`, `COMMUNITY_MEMBERS`)
4. Official contact email (`contact@interactup.in`) and form backend endpoints
