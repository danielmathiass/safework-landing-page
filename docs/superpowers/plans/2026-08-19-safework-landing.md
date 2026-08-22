# SafeWork Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a production-ready responsive SafeWork landing page that faithfully translates visual option 1 and converts visitors through WhatsApp.

**Architecture:** A Vite React application uses typed content/configuration modules and focused section components composed by `App`. Tailwind handles the tokenized responsive layout, Motion handles progressive animation, and small CSS utilities cover the approved scan/detection treatment. Vitest and Testing Library exercise behavior through rendered user interactions.

**Tech Stack:** React 19, TypeScript, Vite 6, Tailwind CSS, Motion, Vitest, Testing Library.

**Spec:** `docs/superpowers/specs/2026-08-19-safework-landing-design.md`

## Global Constraints

- Preserve the approved Portuguese copy and WhatsApp-first conversion strategy.
- Reproduce displayed visual option 1: cinematic industrial photography, Obsidian/Chalk contrast, Signal Orange detection cues, and restrained technical metadata.
- Use React, TypeScript, Motion, and Tailwind CSS.
- Support desktop, tablet, and mobile without horizontal overflow.
- Respect reduced-motion preferences and semantic accessibility.
- Do not add backend, authentication, persistence, or unapproved product claims.

---

### Task 1: Bootstrap the typed application and test harness

**Files:**
- Create: `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`
- Create: `src/main.tsx`, `src/App.tsx`, `src/styles.css`
- Create: `src/test/setup.ts`, `src/App.test.tsx`
- Preserve: `worker/index.js`, `scripts/prepare-sites-build.mjs`, `tests/sites-worker.test.mjs`

**Interfaces:**
- Produces `npm run dev`, `npm run test`, `npm run build`, and `npm run test:sites`.
- Produces the root `App(): JSX.Element` consumed by all later tasks.

- [ ] **Step 1: Bootstrap the Product Design prototype template into the project root and convert entry files to TypeScript.**
- [ ] **Step 2: Install Motion, Tailwind, Vitest, jsdom, and Testing Library dependencies.**
- [ ] **Step 3: Write a failing smoke test.**

```tsx
render(<App />)
expect(screen.getByRole('main')).toBeInTheDocument()
```

- [ ] **Step 4: Run `rtk npm test -- --run` and verify the missing application structure fails.**
- [ ] **Step 5: Add the minimal semantic `App` shell and Tailwind setup.**
- [ ] **Step 6: Run `rtk npm test -- --run` and verify the smoke test passes.**

### Task 2: Add typed content and WhatsApp conversion behavior

**Files:**
- Create: `src/content/siteContent.ts`
- Create: `src/lib/whatsapp.ts`
- Create: `src/lib/whatsapp.test.ts`
- Create: `src/components/WhatsAppLink.tsx`
- Create: `src/components/WhatsAppLink.test.tsx`

**Interfaces:**
- Produces `createWhatsAppUrl(phone: string, message: string): string`.
- Produces `WhatsAppLink({ className?, children, location })` for all conversion points.
- Produces typed navigation, benefits, sectors, process steps, and approved page copy.

- [ ] **Step 1: Write failing tests for phone sanitization and encoded prefilled message.**

```ts
expect(createWhatsAppUrl('+55 (98) 99999-9999', 'Olá SafeWork'))
  .toBe('https://wa.me/5598999999999?text=Ol%C3%A1%20SafeWork')
```

- [ ] **Step 2: Run the focused test and confirm failure because the helper does not exist.**
- [ ] **Step 3: Implement the minimal URL helper and rerun until green.**
- [ ] **Step 4: Write a failing component test asserting an accessible external WhatsApp link.**
- [ ] **Step 5: Implement `WhatsAppLink`, then rerun focused and full tests.**

### Task 3: Build navigation and hero conversion path

**Files:**
- Create: `src/components/Header.tsx`, `src/components/Header.test.tsx`
- Create: `src/components/Hero.tsx`
- Create: `src/components/VisionFrame.tsx`
- Create: `public/assets/safework-industrial-hero.webp`
- Modify: `src/App.tsx`, `src/styles.css`

**Interfaces:**
- `Header` consumes typed navigation and closes its mobile menu after anchor selection.
- `Hero` consumes the approved headline and uses `WhatsAppLink` plus `#como-funciona`.
- `VisionFrame` overlays accessible detection metadata on the generated industrial hero asset.

- [ ] **Step 1: Write failing tests for menu toggle, valid anchor links, and menu close after selection.**
- [ ] **Step 2: Run the focused Header test and confirm expected behavior is missing.**
- [ ] **Step 3: Implement the responsive Header and rerun until green.**
- [ ] **Step 4: Generate and inspect the cinematic industrial hero asset matching visual option 1.**
- [ ] **Step 5: Implement Hero and VisionFrame with responsive layout and reduced-motion-safe animation.**
- [ ] **Step 6: Run the full test suite.**

### Task 4: Compose the approved narrative sections

**Files:**
- Create: `src/components/SectionHeading.tsx`
- Create: `src/components/ProblemSection.tsx`
- Create: `src/components/SolutionSection.tsx`
- Create: `src/components/ProcessSection.tsx`
- Create: `src/components/OutputsSection.tsx`
- Create: `src/components/BenefitsSection.tsx`
- Create: `src/components/BusinessValueSection.tsx`
- Create: `src/components/AudienceSection.tsx`
- Create: `src/components/ValidationSection.tsx`
- Create: `src/components/VisionSection.tsx`
- Create: `src/components/AboutSection.tsx`
- Create: `src/components/FinalCta.tsx`
- Create: `src/components/Footer.tsx`
- Modify: `src/App.tsx`, `src/App.test.tsx`

**Interfaces:**
- Each section owns one narrative responsibility and exposes a parameterless React component.
- Stable ids: `solucao`, `como-funciona`, `beneficios`, `tecnologia`, `sobre`.

- [ ] **Step 1: Add failing integration assertions for all stable landmarks and the final WhatsApp CTA.**
- [ ] **Step 2: Run the App test and verify missing sections fail.**
- [ ] **Step 3: Implement focused sections using typed content, semantic HTML, Tailwind tokens, and Motion reveals.**
- [ ] **Step 4: Compose sections in `App` and rerun tests until green.**
- [ ] **Step 5: Refactor repeated eyebrow/card patterns only after tests pass.**

### Task 5: Responsive polish, accessibility, and production verification

**Files:**
- Modify: `src/styles.css`, affected components
- Create: `design-qa.md`
- Create: `implementation-desktop.png`, `implementation-mobile.png`

**Interfaces:**
- Produces a browser-verified page at desktop and mobile viewports.
- Produces a QA record with exactly `final result: passed` or `final result: blocked`.

- [ ] **Step 1: Run TypeScript, tests, build, and Sites checks; fix failures without weakening tests.**
- [ ] **Step 2: Start the preview and inspect desktop navigation, hero CTAs, anchors, WhatsApp URL, and console.**
- [ ] **Step 3: Inspect mobile menu, stacked layout, touch targets, text wrapping, and horizontal overflow.**
- [ ] **Step 4: Capture desktop and mobile screenshots and compare the desktop hero against visual option 1.**
- [ ] **Step 5: Record P0-P2 mismatches in `design-qa.md`, fix them, recapture, and repeat until none remain.**
- [ ] **Step 6: Run fresh final verification and record the evidence in the handoff.**

