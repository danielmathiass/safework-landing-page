# SafeWork Landing Page Design

## Objective

Build a responsive, single-page SafeWork marketing site that converts industrial safety managers and business owners into qualified WhatsApp conversations.

## Audience and conversion

- Primary audiences: SST managers/coordinators and company owners.
- Primary action: open WhatsApp with a prefilled SafeWork introduction message.
- Secondary action: scroll to the "Como funciona" section.
- The interface must not imply capabilities beyond SafeWork's current validation stage.

## Visual direction

The approved reference is visual option 1, "Industrial Signal": cinematic industrial photography, Obsidian surfaces, Chalk typography, Signal Orange detection cues, sparse Electric Violet/Hazard Lime status accents, strong editorial typography, and restrained computer-vision metadata.

The identity must feel like a system that observes and interprets industrial environments. It must avoid generic shield/helmet/eye symbols, cyberpunk clutter, glossy SaaS cards, ornamental gradients, and surveillance framing.

## Content architecture

1. Sticky header with anchor navigation and WhatsApp CTA.
2. Hero with the approved positioning, industrial visual, detection metadata, WhatsApp CTA, and "Como funciona" anchor.
3. Problem statement: limited coverage, unregistered deviations, hidden patterns.
4. Solution and supported analysis examples.
5. Four-step process.
6. Structured outputs and dashboard indicators.
7. Benefits for SST teams.
8. Business value and prevention rationale.
9. Target industrial sectors.
10. Current validation stage and pilot framing.
11. Future vision, clearly separated from current capabilities.
12. About SafeWork.
13. Final WhatsApp conversion block and footer.

## Design system

- Colors: Obsidian `#080808`, Carbon `#151515`, Graphite `#242424`, Chalk `#F4F4F0`, Steel `#9C9C98`, Signal Orange `#FF4B18`, Electric Violet `#7165FF`, Hazard Lime `#DBFF4A`, Critical Risk `#FF3030`.
- Typography: Space Grotesk for display/body and IBM Plex Mono for technical labels.
- Grid: 12 columns desktop, 8 tablet, 4 mobile; content max width 1280px.
- Spacing: 8px base scale; 120-160px section rhythm on large screens with reduced mobile spacing.
- Corners: 6-12px; borders and separators preferred over heavy shadows.
- Motion: scan, detection, text reveal, counters, and dot resolve. Respect `prefers-reduced-motion`.

## Responsive behavior

- Desktop hero uses an asymmetric split with dominant industrial imagery.
- Tablet collapses high-density metadata while retaining the visual hierarchy.
- Mobile uses one column, a compact accessible menu, full-width CTAs, readable type, and no horizontal overflow.
- The primary CTA remains available in the mobile header/menu and final conversion block.

## Functional behavior

- Anchor navigation scrolls to valid sections.
- Mobile navigation opens, closes, and closes after selecting an anchor.
- WhatsApp links use a configurable phone placeholder and the approved prefilled message.
- Motion is progressive enhancement and cannot block content or conversion.
- Semantic landmarks, visible focus states, descriptive image alternatives, and accessible contrast are required.

## Verification

- Unit/component tests cover WhatsApp URL generation, navigation targets, mobile menu behavior, and core content rendering.
- TypeScript, tests, production build, and Sites worker checks pass.
- Browser QA covers desktop and mobile, primary interactions, console errors, responsive overflow, and comparison with visual option 1.

