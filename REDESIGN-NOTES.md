# Aneesh Kishor K — Portfolio redesign

## Creative direction

**Beyond the Code — From Digital Interfaces to the Smart Factory.** The experience brings together three connected areas: frontend engineering, software development and Manufacturing IT / MES.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Hero portrait visibility

- The profile image is loaded from `public/heroImg.png` and uses Next Image `priority` plus `fetchPriority="high"`.
- The uploaded square image had wide black side margins. The supplied portrait asset has been cropped to the portrait itself while preserving the `/heroImg.png` path.
- The hero portrait is intentionally not included in the scroll-reveal hidden state. It is visible without waiting for GSAP or JavaScript.
- On narrow screens the portrait moves above the introduction so it is visible in the first screen. On desktop it sits beside the headline.
- To replace the portrait later, replace `public/heroImg.png` and keep the same filename and portrait framing.

## Original vector illustration assets

The following original SVG assets are included in `public/illustrations/`:

- `frontend-engineering.svg` — responsive browser UI, components and frontend workspace.
- `software-architecture.svg` — API, service and database connections.
- `smart-factory.svg` — production line, factory and MES live-monitoring panel.

They are used in the three-discipline focus section; the smart-factory illustration also appears in the hero composition.

## Sections

1. Hero — profile, role positioning, social links and resume download.
2. About — working approach and manufacturing software experience.
3. Focus — frontend engineering, software development and Manufacturing IT / MES.
4. Impact — resume-backed achievements.
5. Experience — career timeline.
6. Projects — selected projects from the existing portfolio content.
7. Skills — grouped technical toolkit.
8. Contact — email, LinkedIn and contact form.

## Motion and accessibility

GSAP ScrollTrigger powers progressive section reveals, impact counters and timeline progress. The hero portrait is visible before animation initialization. Motion is disabled when visitors request reduced motion. SVG illustrations include descriptive alternative text where they communicate section content; decorative hero artwork is hidden from assistive technology.

## Content and pre-publish checks

- Update `app/content.ts` to maintain resume-backed content and verify each project URL.
- Set the EmailJS public environment variables from `.env.example` before expecting the contact form to send messages.
- Replace the public resume PDF when the resume changes.
- Run `npm install`, `npm run lint` and `npm run build` before deployment.
