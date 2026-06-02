# Vixfolio Plan

## Direction

Build `vixotic`, a minimal, frontend-forward portfolio for Bikram Kumar Jena, using Vite, React, TypeScript, Tailwind CSS, Framer Motion, Lenis, GSAP ScrollTrigger, and lucide-react. The visual language should be sharp, dark, restrained, and engineering-heavy, with interaction ideas inspired by shrixtacy.in without copying its identity.

## Content Model

- Profile: name, title, location, email, social links, short narrative.
- Metrics: performance wins, workflow scale, record volume, delivery count.
- Projects: Augastam HMIS, Doctor Dashboard Platform, Squmed AI, Squmed AI Showcase, Chalak Guru, BookCompass.
- Skills: frontend systems, backend/API, data/caching, AI/LLMs, cloud/devops.
- Contact: email, GitHub, LinkedIn, LeetCode, resume link after asset is added.

## Page Flow

1. Loader or intro reveal with short system-building statements.
2. Name-first hero with fixed nav and contact action.
3. Impact metrics with scroll-scrubbed reveal.
4. Featured work with horizontal pinned scroll on desktop and native horizontal scroll fallback.
5. Experience timeline showing Squbix SD-1 to Deputy Manager SD-2 progression.
6. Tech arsenal with marquee or grouped chip rows.
7. Current focus panel for BookCompass, Go backend architecture, LeetCode, and portfolio evolution.
8. Contact footer.

## Interaction Plan

- Lenis smooth vertical scroll.
- Framer Motion for entrance and hover motion.
- GSAP ScrollTrigger for pinned narrative, horizontal featured-work section, and metric count reveal.
- CSS/native scroll fallback for mobile and reduced-motion users.
- Fixed nav with anchor jumps and contact action.

## Build Phases

1. Initialize Vite/React/TypeScript and styling system.
2. Create structured content files.
3. Build static responsive layout.
4. Add scroll choreography after the layout is stable.
5. Add resume asset, project screenshots, and richer case-study detail.
6. Run Lighthouse/accessibility/performance pass.
7. Deploy to Vercel or Netlify.
