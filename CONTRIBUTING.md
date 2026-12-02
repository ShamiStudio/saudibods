# Contributing to Saudi Councils (`saudibods`)

Thank you for contributing to the **Saudi Councils (مجالس سعودية)** front-end repository.

---

## Local Setup

Requires **Node.js >= 22.12** (see `.nvmrc`).

```bash
git clone https://github.com/ShamiStudio/saudibods.git
cd saudibods
nvm use
npm ci
npm run dev        # http://localhost:5173/  (add ?lang=en for English LTR)
```

Before opening or updating a Pull Request, verify that linting, type-checking, and the production build pass with zero warnings or errors:

```bash
npm run lint && npm run build
```

---

## Git & Pull Request Workflow

1. Create a descriptive branch from `main`:
   - `feature/<short-name>` for new features or API integrations
   - `fix/<short-name>` for bug fixes
2. Link your Pull Request to the corresponding item in [GitHub Issues](https://github.com/ShamiStudio/saudibods/issues) and complete the PR checklist.
3. Direct pushes to `main` are restricted by branch protection: every PR requires **at least 1 approving review** and a passing **`build`** check in GitHub Actions.
4. Keep commits clean, focused, and written in plain English.

---

## Code & Design Standards

- **Bilingual Everything:** Never hardcode single-language UI copy. Shared strings belong in `src/i18n/dict.ts` via `t('key')`; structured/page content belongs in `src/content/*.ts` or bilingual `{ ar, en }` objects rendered with `pick()`.
- **RTL-First Logical CSS:** Use CSS logical properties (`margin-inline-*`, `padding-inline-*`, `inset-inline-*`, `text-align: start`, `border-start-start-radius`). Avoid physical `left` / `right` properties. Apply `.flip-ltr` to directional icons.
- **Design Tokens & Figma Alignment:** Use variables from `src/styles/tokens.css` rather than introducing ad-hoc hex colors or radii. Match the [Figma design](https://www.figma.com/design/yUkfwm4WRg86G1rfBVVIGt).
- **Responsive Verification:** Test every UI change in both **Arabic (RTL)** and **English (LTR)** across **`390px`**, **`768px`**, and **`1440px`** viewports with zero horizontal scroll.
- **Minimal Dependencies:** This project intentionally uses only 3 runtime dependencies (`react`, `react-dom`, `react-router-dom`). Discuss before adding new packages.
- **Security:** Never commit `.env` files, API tokens, keys, or credentials.

---

## Documentation

- [`PROJECT-CONTEXT.md`](PROJECT-CONTEXT.md) — Architecture overview and codebase map
- [`handoff/README.md`](handoff/README.md) — Design system, pages, interactions, backend API contract, and QA checklist
- [`handoff/backlog-issues.md`](handoff/backlog-issues.md) — Ordered implementation roadmap
