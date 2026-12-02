# Notes for AI coding agents

- **Start with `PROJECT-CONTEXT.md`** — the complete project briefing (purpose, design source, architecture, what is real vs simulated, conventions).

- **Publishing / deployment task?** Follow `AGENT-HANDOFF.md` step by step. Never touch production DNS (`saudibods.com`) without the owner's explicit approval.
- Project docs: `handoff/README.md`. Backend contract: `handoff/05-backend-integration.md`. Work items: `handoff/backlog-issues.md`.
- Stack: React 19 + Vite 8 + TypeScript, plain CSS with logical properties. Node >= 22.12.
- Commands: `npm ci`, `npm run dev`, `npm run lint`, `npm run build` (must stay green), `npm run deploy` (Cloudflare Workers static assets).
- Rules of the codebase:
  - Bilingual everything: UI text goes through `t()` (`src/i18n/dict.ts`) or `pick({ ar, en })`; content lives in `src/content/*.ts` as `{ ar, en }`.
  - RTL first: use logical CSS (`margin-inline-start`, `inset-inline-end`, `text-align: start`), never left/right. Directional icons use the `flip-ltr` class.
  - Colors/radius/shadows come from `src/styles/tokens.css` (synced with Figma). Match Figma: https://www.figma.com/design/yUkfwm4WRg86G1rfBVVIGt
  - Verify every UI change at 390 / 768 / 1440 px in Arabic and English with no horizontal scroll.
  - Never commit secrets or `.env` files.
