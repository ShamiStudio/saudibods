# Saudi Councils (مجالس سعودية)

Official bilingual front-end web application for **Saudi Councils** (`saudibods.com`), a specialized platform serving board members and board secretaries in Saudi companies and organizations. Built with **React 19**, **Vite 8**, and **TypeScript**, featuring **Arabic (RTL default)** and **English (LTR)** support and full responsive coverage (`390px` / `768px` / `1440px`).

- **Live Staging Preview:** https://saudibods.shamistudio.workers.dev
- **Repository:** https://github.com/ShamiStudio/saudibods

---

## Key Features

- **Bilingual & Direction-Aware (`ar` / `en`):** Instant RTL/LTR switching via `t()` (`src/i18n/dict.ts`) and `{ ar, en }` content objects via `pick()`, with logical CSS properties throughout.
- **Figma-Aligned Design System:** Design tokens in `src/styles/tokens.css`, custom motion/scroll-reveal layer in `src/styles/motion.css`, and zero external UI/CSS framework bloat (only 3 runtime dependencies: `react`, `react-dom`, `react-router-dom`).
- **Complete Platform Pages:** Home, News & Article Details, Events Calendar & Details, Board Members Directory & Profile (with print-to-PDF and submission form), Knowledge Library & Document View, Governance Data Dashboards, Smart Tools, Membership Portal, Subscription Plans, Account & Upgrade Flow, Advisory Services, Publishing Channels, Auth, and Contact.
- **Performance Optimized:** Route-level lazy code splitting (`React.lazy`), optimized WebP assets (`public/assets/`, ~2 MB), and preloaded hero assets.
- **Interactive Client Layer (`src/ui/`):** Toast notifications, persistent `localStorage` favorites (`majalis:saved`), native/clipboard sharing, form validation and loading/success states, and accessible modal dialogs.

---

## Quick Start

Requires **Node.js >= 22.12** (see `.nvmrc`).

```bash
git clone https://github.com/ShamiStudio/saudibods.git
cd saudibods
nvm use
npm ci
npm run dev
```

- Arabic (default RTL): `http://localhost:5173/`
- English (LTR): `http://localhost:5173/?lang=en`

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local Vite development server |
| `npm run lint` | Run `oxlint` across the codebase |
| `npm run typecheck` | Run TypeScript type checking (`tsc -b`) |
| `npm run build` | Type-check and build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally (`http://localhost:4173`) |
| `npm run deploy` | Build and deploy static assets to Cloudflare Workers (`saudibods`) |

---

## Project Structure & Documentation

- [`PROJECT-CONTEXT.md`](PROJECT-CONTEXT.md) — Complete engineering briefing (architecture, routes, simulated vs real behavior, conventions).
- [`CONTRIBUTING.md`](CONTRIBUTING.md) — Developer workflow, branching rules, and coding standards.
- [`AGENT-HANDOFF.md`](AGENT-HANDOFF.md) — Publishing, Cloudflare deployment, and domain cut-over runbook.
- [`handoff/`](handoff/README.md) — Detailed handoff documentation (design system, pages, interactions, backend API contract, QA checklist, and [`backlog-issues.md`](handoff/backlog-issues.md)).
- `src/` — Application source code (`pages/`, `components/`, `content/`, `i18n/`, `ui/`, `styles/`, `hooks/`).
- `public/` — Static assets (`assets/`, favicons, `manifest.webmanifest`, `_headers`, `_redirects`).
- `assets-source/` — Original high-resolution assets (git-ignored, never deployed).

---

## Deployment & Production Safety

- **Target Hosting:** Cloudflare Workers Static Assets configured in [`wrangler.jsonc`](wrangler.jsonc) (`not_found_handling: "single-page-application"`), security headers in `public/_headers`, and legacy `301` redirects in `public/_redirects`.
- **CI/CD:** GitHub Actions runs `npm run lint` and `npm run build` on every push and pull request targeting `main` (`.github/workflows/ci.yml`).
- **Important:** Do **not** route `saudibods.com` production DNS to this Worker without explicit owner approval and completion of all `blocker` issues in [`Issues`](https://github.com/ShamiStudio/saudibods/issues).
