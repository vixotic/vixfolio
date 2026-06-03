# Vixfolio

Interactive portfolio for Bikram Kumar Jena (`vixotic`), built with Vite, React, TypeScript, Tailwind CSS, Framer Motion, Lenis, GSAP ScrollTrigger, Three.js, and lucide-react.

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

## Current Shape

- [PLAN.md](./PLAN.md) stores the product direction, current state, and AI handoff rules.
- [src/data/portfolio.ts](./src/data/portfolio.ts) stores profile, resume path, social links, metrics, projects, experience, skills, and focus areas.
- [src/providers/MotionProvider.tsx](./src/providers/MotionProvider.tsx) initializes Lenis and keeps GSAP ScrollTrigger synced.
- [src/components/InteractiveObject.tsx](./src/components/InteractiveObject.tsx) owns the optimized Three.js artifacts and custom drag/zoom/focus controls.
- [public/bikram-kumar-jena-resume.pdf](./public/bikram-kumar-jena-resume.pdf) is the downloadable resume asset.

## Development State

Implemented:

- Full single-page portfolio flow: hero, systems narrative, metrics, work journey, experience, skills, focus, and contact.
- Desktop full-viewport section rhythm with content-led mobile spacing.
- Intro loader, fixed nav, resume download, custom cursor, three-line geometric cursor trail, section snapping, and smooth scrolling.
- GSAP-driven hero pin, metric count reveal, horizontal project journey, section reveals, and skill marquee.
- Two lazy-loaded Three.js artifacts: orbital system object and interactive tech-stack object.

Next work:

- Add project screenshots or short media loops.
- Add richer case-study detail pages or expandable project details.
- Run a Lighthouse/accessibility pass after deployment target is chosen.
- Deploy to Vercel or Netlify and update public portfolio links.
