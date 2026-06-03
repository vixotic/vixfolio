# Vixfolio Plan

## Direction

Build `vixotic`, a sharp, frontend-forward portfolio for Bikram Kumar Jena. The site should feel like an engineering system walkthrough: dark, restrained, fast, tactile, and production-minded. Interaction ideas may be inspired by high-craft portfolio sites, but the identity must stay original to Bikram's healthcare SaaS, AI workflow, and frontend systems work.

## Current State

The portfolio is no longer a static shell. It currently includes:

- Vite, React, TypeScript, Tailwind CSS, Framer Motion, Lenis, GSAP ScrollTrigger, Three.js, and lucide-react.
- Full page flow: hero, systems narrative, metrics, project journey, experience, skills, current focus, and contact.
- Desktop sections use a full-viewport rhythm. Mobile stays content-led and avoids artificial height.
- Intro loader, fixed nav, resume download, custom cursor, three-line geometric cursor trail, section snapping, and reduced-motion fallback.
- GSAP hero pin, metric counter reveal, pinned horizontal project journey, reveal motion, and skill marquee.
- Lazy Three.js artifacts with custom drag, wheel zoom, offscreen render pause, and tech-stack focus controls.
- Resume asset at `/bikram-kumar-jena-resume.pdf`.

## Content Model

- Profile: name, title, location, email, phone, resume link, social links, short narrative.
- Metrics: PDF speedup, translation/API savings, healthcare record volume, billing enhancement count.
- Projects: Augastam HMIS, Doctor Dashboard Platform, Squmed AI, Squmed AI Showcase, BookCompass, Chalak Guru.
- Experience: Squbix Digital progression from Software Developer to Deputy Manager (SD-2).
- Skills: frontend systems, backend/API, data/caching, AI/LLMs, cloud/devops.
- Contact: email, resume, GitHub, work GitHub, LinkedIn, LeetCode.

## Page Flow

1. Intro loader with short system-building statements.
2. Name-first hero with fixed nav, resume CTA, social links, and orbital Three.js artifact.
3. Systems narrative explaining the portfolio's core positioning.
4. Impact metrics with scroll-scrubbed counters.
5. Featured work as a pinned horizontal roadmap/journey on desktop and native horizontal surface on mobile.
6. Experience timeline showing Squbix SD-1 to Deputy Manager SD-2 progression.
7. Tech arsenal with marquee/grouped chip rows.
8. Current focus panel with interactive tech-stack Three.js artifact.
9. Contact footer with resume and social links.

## Interaction Plan

- Lenis smooth vertical scroll must feel fast, not floaty.
- Framer Motion is for entrance and hover motion.
- GSAP ScrollTrigger is for scroll-linked choreography only: pinning, horizontal journey, metric count, reveal timing.
- Three.js artifacts must be lazy-loaded, interactive, and paused offscreen.
- The custom cursor should remain desktop-only and disabled for coarse pointer or reduced-motion users.
- The cursor trail should remain a three-line system: one center line follows the cursor path, while two super-thin offset lines resolve into grid-snapped geometric segments.
- Desktop section snapping should stay Lenis-aware and should not interrupt the pinned project journey range.
- Mobile should favor native gestures and readable spacing over pinned choreography.

## Build Phases

Completed:

1. Initialize Vite/React/TypeScript and styling system.
2. Create structured content files.
3. Build responsive portfolio layout.
4. Add scroll choreography, loader, custom cursor, and Three.js artifacts.
5. Add resume asset and download entry points.

Remaining:

1. Add project screenshots, short media loops, or live product stills.
2. Add richer project detail through route pages, accordions, or focused modal panels.
3. Run Lighthouse, accessibility, and performance pass.
4. Deploy to Vercel or Netlify.
5. Update GitHub README and public links once the deployment URL exists.

## AI Handoff Instructions

Any AI model or engineer working on this repo should follow these rules:

- Read this file, `README.md`, and `src/data/portfolio.ts` before editing UI.
- Keep portfolio content centralized in `src/data/portfolio.ts`; do not duplicate hard-coded project/profile data inside section components.
- Preserve the desktop full-viewport section rhythm unless the user explicitly changes that direction.
- Preserve mobile content-led layouts. Do not force every mobile section to `100vh`.
- Keep project showcase horizontal and roadmap-like. Cards must fit within a 768px-tall desktop viewport.
- Keep the top orbital artifact visible inside the hero; it should not drift off the right edge.
- Keep the second Three.js artifact tech-stack-specific and interactive: drag, wheel zoom, reset, and focus controls.
- Do not reintroduce `OrbitControls` unless there is a measured reason. The current custom controls reduce dependency weight and give better control over focus behavior.
- Keep Three.js render loops lazy/offscreen-aware. Avoid always-rendering hidden canvas scenes.
- Do not add heavy UI libraries for one-off effects.
- Use lucide-react icons for ordinary UI controls.
- Run `npm run typecheck`, `npm run lint`, and `npm run build` before handing off.
- After visual/layout changes, verify desktop and mobile in the browser and check that canvases are nonblank.
- If adding assets, put web-delivered assets in `public/` and reference them with absolute public paths such as `/asset-name.ext`.
