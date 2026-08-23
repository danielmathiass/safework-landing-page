# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Keep all page navigation actions visible directly in the desktop header. On mobile, place “Problema”, “Solução”, “Como funciona”, “Benefícios”, “Sobre”, and the orange WhatsApp CTA inside an accessible hamburger menu.

Keep the hero message centered, compact, and visually simple, with part of the following content near the fold to encourage scrolling. Use clear, customer-oriented copy throughout the page: explain the problem, solution, process, deliverables, benefits, and pilot in direct language with scannable text hierarchy.

Use Workia only as a reference for copy architecture: specific promise, concrete problem, clear explanation of what the solution is and is not, process, deliverables, benefits, next step, and objection handling. Do not copy Workia's wording, claims, metrics, visual identity, components, or layout.

Treat the revised SafeWork narrative supplied in `safework-copy-revisado.md` as the source of truth for visible messaging and section order. Preserve its progression from camera to prevention, including impact, Safety Intelligence, operation flow, differentiators, product outputs, business value, implementation, target industries, future vision, and final pilot CTA.

Use `SafeWork_Identidade_Visual_Design_System.md` as the visual source of truth. Keep black and graphite clearly predominant across the landing page, reserve off-white for rare editorial contrast, and use orange, blue, green, and red only as restrained semantic accents. Preserve the current hero copy and its interactive kinetic-grid background during visual refinements.

Do not show page-level section numbers such as `01–09`. Center the main text throughout the landing page—including headings, descriptions, lists, cards, and editorial statements—within consistent readable widths, especially on mobile, so headings do not overflow or break awkwardly.

Keep every primary page heading explicitly centered within its own readable max-width, including the hero `h1` and all section `h2` headings; use balanced line wrapping for multi-line titles.

Keep the current landing-page journey focused on: Hero, Problema, Impacto/dados reais, Solução, Como funciona, Benefícios, Sobre, final CTA, and footer. The header order is Problema, Solução, Como funciona, Benefícios, and Sobre, followed by the WhatsApp CTA. Do not reintroduce the removed Diferenciais, Outputs, Valor financeiro, Implementação, or Setores sections unless explicitly requested.

Keep the hero, its interactive grid, and its content at a minimum height of `100svh` on every breakpoint so the first viewport is fully composed by the hero and does not reveal the following section.

Separate every main landing-page section with a subtle one-pixel horizontal rule. Use the light semantic divider on dark sections and the graphite divider on off-white sections; do not add a divider above the hero.

Keep the “Como funciona” section on the same off-white editorial background and dark text treatment used by the “Problema” section.

In the two-column benefits card grid, use the final eighth position beside “Medir evolução entre ciclos” as a centered “Saiba mais →” WhatsApp CTA.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.
