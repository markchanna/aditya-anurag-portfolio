# Aditya Anurag Bhyravajhula — Portfolio

A premium personal-brand website built with Next.js 15 (App Router), TypeScript,
TailwindCSS, Framer Motion and Lenis. Built to feel like Kenzo / Linear / Apple —
not a portfolio template.

## Run locally

```bash
npm install
npm run dev
# http://localhost:3000
```

## Production build

```bash
npm run build
npm start
```

## Stack

- Next.js 15 (App Router, RSC)
- TypeScript (strict)
- TailwindCSS + custom design tokens
- Framer Motion (all entry, scroll, magnetic, parallax, horizontal scroll)
- Lenis smooth scrolling with reduced-motion guard
- Lucide icons
- Built-in OG image generation (edge)
- robots + sitemap + JSON-LD Person schema

## Structure

```
app/                  # Router, layout, page, OG, robots, sitemap
components/
  animations/         # FadeUp, BlurReveal, Stagger, SplitText, Parallax
  layout/             # Navbar, Footer
  providers/          # LenisProvider
  sections/           # Hero, About, Impact, Experience, CareerJourney,
                      # Skills, FeaturedWork, Education, Leadership, Contact
  ui/                 # MagneticButton, CursorSpotlight, ScrollProgress,
                      # SectionProgress, GlassCard, AnimatedCounter
constants/content.ts  # All copy from the PRD
hooks/                # use-mouse-position, use-magnetic, use-in-view-once
lib/                  # cn(), motion variants
types/                # Shared TS types
```

## Customising copy

All copy lives in `constants/content.ts`. Update one file to rewrite hero,
experience, case studies, skills, education and principles.

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the project on [vercel.com/new](https://vercel.com/new).
3. Set `NEXT_PUBLIC_SITE_URL` if you change `SITE.url`.
4. Deploy — no further config required.

## Accessibility & performance

- Respects `prefers-reduced-motion` (Lenis + custom cursor disabled).
- Keyboard-focus rings on all interactive elements.
- Semantic landmarks (header, main, section, footer).
- Lazy-load and `optimizePackageImports` enabled for `framer-motion` + `lucide-react`.
- Inter loaded via `next/font` with `display: swap`.

## License

Personal portfolio — all rights reserved.
