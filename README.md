# Vixfolio

Repository for the `vixotic` personal portfolio by Bikram Kumar Jena, built with Vite, React, TypeScript, Tailwind CSS, Framer Motion, Lenis, GSAP, and lucide-react.

## Local Setup

Use Node `22.13+`, `20.19+`, or `24+`.

```bash
npm install
npm run dev
```

## Scripts

```bash
npm run dev
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Project Shape

- [PLAN.md](/Users/bikramjena/Documents/vixfolio/PLAN.md) keeps the product and interaction plan.
- [src/data/portfolio.ts](/Users/bikramjena/Documents/vixfolio/src/data/portfolio.ts) stores profile, metrics, projects, and skills.
- [src/hooks/useLenis.ts](/Users/bikramjena/Documents/vixfolio/src/hooks/useLenis.ts) initializes smooth scrolling with a reduced-motion fallback.
- [src/App.tsx](/Users/bikramjena/Documents/vixfolio/src/App.tsx) contains the current single-page shell.

## Next Build Step

Move from the initialized static shell into richer scroll choreography:

- Add GSAP ScrollTrigger for pinned project sections.
- Add a short intro loader.
- Add case-study detail pages or accordions.
- Add resume download and project media assets.
