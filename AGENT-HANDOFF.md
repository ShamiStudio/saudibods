# AGENT HANDOFF — Publish the project to GitHub + Cloudflare and hand it to the developers

> **ملخص بالعربي:** هذا الملف موجّه لوكيل الذكاء الاصطناعي. مهمتك: (1) رفع المشروع إلى مستودع GitHub خاص، (2) نشره على Cloudflare (Workers Static Assets) على عنوان تجريبي `*.workers.dev`، (3) تجهيز المستودع وتسليمه للمبرمجين مع مهام جاهزة (Issues). **لا تغيّر نطاق saudibods.com** إلا بموافقة صريحة من المالك، فالنطاق حالياً يخدم الموقع القديم الحي.

You are an AI agent. Read this whole file first, then execute the steps in order. When something needs a decision or a credential you do not have, **stop and ask the owner** (reply in Arabic) instead of guessing.

## 0. Context
- Project: **Saudi Councils / مجالس سعودية** — bilingual (Arabic RTL default, English LTR) React 19 + Vite 8 + TypeScript SPA, matching the Figma design `https://www.figma.com/design/yUkfwm4WRg86G1rfBVVIGt` (page "✨Final UI").
- State: front-end complete and tested. There is **no backend**: forms/auth/favorites are simulated in the browser. Backend integration is the developers' job (see `handoff/05-backend-integration.md`).
- Full documentation: `handoff/README.md` (overview, design system, pages, interactions, backend contract, QA checklist). Read `handoff/01-project-overview.md` and `handoff/05-backend-integration.md` before opening issues.
- Hosting target: **Cloudflare Workers static assets** (config already in `wrangler.jsonc`, headers in `public/_headers`, old-URL redirects in `public/_redirects`).
- Source control target: **GitHub**, private repository, developers get write access.

## 1. Hard rules (do not break)
1. **Never point `saudibods.com` (or any production DNS) at the new site without the owner's explicit written approval in the chat.** That domain currently serves the old live site (a different app). First deploy only to `*.workers.dev` (or a staging subdomain the owner names).
2. **No secrets in git.** Never commit API tokens, `.env` files, wrangler auth files or credentials. Use `wrangler login`/`gh auth login` or environment variables, and GitHub/Cloudflare secret stores.
3. Do **not** force-push `main`, rewrite history, or delete branches/repos/workers that you did not create in this task.
4. Do **not** change the design or application code to "make deploy work" without telling the owner. Config files (`wrangler.jsonc`, workflows) are fair game.
5. Do not publish `assets-source/` (original large images, git-ignored). Tell the owner to share it separately (e.g. Drive) if the developers need it.
6. Report outcomes faithfully. If a step fails, say so with the error — do not claim success.

## 2. Inputs to collect from the owner (ask in ONE message, in Arabic, before step 4)
| Input | Why | Default if the owner says "you decide" |
|---|---|---|
| GitHub owner (user or organisation) and repo name | where the repo is created | owner = the account `gh` is logged into; name = `saudibods-website` |
| Repository visibility | privacy | **private** |
| GitHub usernames of the developers (and who reviews PRs) | access + CODEOWNERS | none yet — skip step 4.5 and say so |
| Cloudflare account to use | where it deploys | the account `wrangler whoami` shows |
| Worker name / staging address | URL | `saudibods-website` → `https://saudibods-website.<account>.workers.dev` |
| Production domain cut-over | go-live | **do not do it now** |

## 3. Preflight (local, in the project folder)
```bash
node -v                 # must be >= 22.12 (see .nvmrc)
npm ci
npm run lint            # expect: no warnings
npm run build           # expect: "✓ built in …ms", output in dist/
npx wrangler deploy --dry-run    # expect: "Read ~283 files from the assets directory" and no errors
npx wrangler dev --port 8788     # optional local Workers run: / and /news/featured -> 200, /directory -> 301 /guide (already verified by the author)
git status              # expect: clean working tree on branch main
git log --oneline | head -5
```
If anything fails, fix only config/tooling issues or report to the owner.

Sanity facts: 3 runtime dependencies (react, react-dom, react-router-dom); `wrangler` is a devDependency; npm may print `allow-scripts` warnings for `esbuild`/`workerd` — harmless for `build` and `deploy`.

## 4. GitHub
Prerequisite: `gh auth status` is OK (ask the owner to run `gh auth login` otherwise).

1. **Create + push** (replace `OWNER` / `REPO`):
   ```bash
   gh repo create OWNER/REPO --private \
     --description "Saudi Councils (مجالس سعودية) — bilingual React front-end" \
     --source=. --remote=origin --push
   gh repo edit OWNER/REPO --add-topic react --add-topic vite --add-topic rtl --add-topic arabic --add-topic cloudflare
   ```
2. **Verify CI ran:** `gh run list --repo OWNER/REPO --limit 3` → the `CI` workflow (`.github/workflows/ci.yml`: lint + build) must pass. If it fails, read `gh run view --log-failed` and fix tooling issues.
3. **Labels:**
   ```bash
   for l in "backend:0e8a16" "frontend:1d76db" "design-needed:d93f0b" "blocker:b60205" "content:fbca04" "qa:5319e7" "devops:006b75"; do
     gh label create "${l%%:*}" --color "${l##*:}" --repo OWNER/REPO --force; done
   ```
4. **Branch protection on `main`** (after the first CI run so the `build` check exists). Goal: PR required, 1 approval, `build` check required, no force-push.
   ```bash
   gh api -X PUT repos/OWNER/REPO/branches/main/protection --input - <<'JSON'
   {
     "required_status_checks": { "strict": true, "contexts": ["build"] },
     "enforce_admins": false,
     "required_pull_request_reviews": { "required_approving_review_count": 1 },
     "restrictions": null,
     "allow_force_pushes": false,
     "allow_deletions": false
   }
   JSON
   ```
   If this returns 403/“Upgrade to GitHub Pro” (private repo on a free plan), tell the owner; fall back to repository **rulesets** if available, otherwise report that protection is not enabled.
5. **Developers' access** (only with the usernames from step 2): `gh api -X PUT repos/OWNER/REPO/collaborators/USERNAME -f permission=push` (use `maintain` for the tech lead). For an org, prefer a team: add the team with `push` permission. Optionally create `.github/CODEOWNERS` with `* @TECH-LEAD`.
6. **Security features:** enable secret scanning/push protection and Dependabot alerts if the plan allows (`gh api -X PUT repos/OWNER/REPO/vulnerability-alerts`; secret scanning in Settings → Code security).
7. **Issues for the developers:** create one GitHub issue per item in `handoff/backlog-issues.md` (title, labels, body are given there). Example:
   ```bash
   gh issue create --repo OWNER/REPO --title "…" --label "backend" --body-file /tmp/issue.md
   ```
   Keep the order; items marked **BLOCKER** are required before go-live. Report the number of issues created.
8. **Repository polish:** confirm the default branch is `main`, README renders (Arabic), and `handoff/` is in the repo. Do **not** commit the `release/` folder (git-ignored zips).

## 5. Cloudflare (staging first)
Docs: [Static assets / SPA routing](https://developers.cloudflare.com/workers/static-assets/routing/single-page-application/), [Workers Builds configuration](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/).

Config already in the repo: `wrangler.jsonc` → `{ name: "saudibods-website", assets: { directory: "./dist", not_found_handling: "single-page-application" } }`. Unknown paths such as `/news/featured` on refresh return `index.html` (200) so React Router renders them. **Do not** add a `/* /index.html 200` rule to `_redirects` (it conflicts).

### Option A — recommended: Workers Builds (Cloudflare ↔ GitHub, automatic deploys + preview per PR)
1. Cloudflare dashboard → **Workers & Pages → Create → Import a repository** → authorise the Cloudflare GitHub App for the repo.
2. Project/Worker name **must equal** `name` in `wrangler.jsonc` (`saudibods-website`).
3. Settings: production branch `main`; root directory `/`; **Build command:** `npm run build`; **Deploy command:** `npx wrangler deploy`.
4. If the build uses the wrong Node version, add build variable `NODE_VERSION=22`.
5. Push to `main` → Cloudflare builds and deploys; other branches/PRs create preview URLs.
If you cannot operate the dashboard, ask the owner to do steps 1–3 (give them exactly these values) and continue with verification.

### Option B — one-shot from your terminal
```bash
npx wrangler whoami            # if not logged in: npx wrangler login   (or export CLOUDFLARE_API_TOKEN / CLOUDFLARE_ACCOUNT_ID)
npm run deploy                 # = npm run build && wrangler deploy
```
The first deploy creates the Worker and prints `https://saudibods-website.<account-subdomain>.workers.dev`.

### Option C — GitHub Actions
`.github/workflows/deploy-cloudflare.yml` is a manual template (`workflow_dispatch`). Needs repo secrets `CLOUDFLARE_API_TOKEN` (Workers Scripts: Edit) and `CLOUDFLARE_ACCOUNT_ID`. Use only if the owner prefers it over Option A.

### Verify the staging deployment (all must pass; paste results in your report)
```bash
URL=https://saudibods-website.<account>.workers.dev
curl -sI $URL/                          | head -1   # 200
curl -sI $URL/news/featured             | head -1   # 200  (SPA deep link)
curl -sI "$URL/about?lang=en"           | head -1   # 200
curl -sI $URL/directory                 | grep -iE "^HTTP|^location"   # 301 -> /guide
curl -sI $URL/favicon.ico               | head -1   # 200
curl -sI $URL/files/majalis-document.pdf| head -1   # 200
curl -sI $URL/                          | grep -iE "x-content-type-options|x-frame-options|referrer-policy"
```
Then open the URL in a browser: switch language (Arabic ⇄ English), open the mobile menu, submit the contact form (shows success), save a news item then open `/account?tab=favorites`, refresh on a deep link. Check there are no console errors.

## 6. Domain cut-over (ONLY after explicit owner approval)
Do **not** start this unless the owner says so in the chat. Before cut-over the owner must have approved staging and the **BLOCKER** issues must be resolved — in particular:
- `/terms` and `/privacy` are not internal pages yet: the footer links to `https://saudibods.com/terms` and `/privacy`, which would point back to the **new** site after cut-over and hit the 404 page. They must exist internally first.
- Old-site URLs are redirected by `public/_redirects` (e.g. `/news/onenews/:id → /news/:id`, `/directory → /guide`, `/tools_and_solutions → /tools`, `/statistics_board → /data`, `/about_majales → /about`, `/whatsapp-channel → /channels`, `/signup → /sign-up`, `/packages → /plans`). Confirm no other old URLs matter (ask the owner for analytics).
Cut-over procedure: lower DNS TTL ahead of time → add the custom domain (Dashboard → Worker → Settings → Domains & Routes, or uncomment `routes` in `wrangler.jsonc`) → verify → keep the old site's rollback path (remove the custom domain / restore DNS). Update `og:image` in `index.html` if the final domain differs (currently `https://saudibods.com/og-image.jpg`).

## 7. Hand-over to the programmers
Create/verify and then tell the owner exactly where each item is:
1. Repo URL + that `README.md` (Arabic), `CONTRIBUTING.md` and `handoff/` are there.
2. Issues created from `handoff/backlog-issues.md` (count, link to the issue list).
3. Staging URL + how deploys work (Option A/B/C you used).
4. What the owner still has to provide (see below).
5. `Figma` access: the Figma link is in `handoff/README.md`; the owner must invite the developers to the Figma file (you cannot).
6. `assets-source/` originals (large, not in git): owner shares separately if needed.

Developer quick start (also in `CONTRIBUTING.md`):
```bash
git clone git@github.com:OWNER/REPO.git && cd REPO
nvm use            # Node 22
npm ci
npm run dev        # http://localhost:5173  (?lang=en for English)
```

## 8. Final report to the owner (Arabic, short)
Lead with the outcome, then list: repo URL; CI status; branch protection status (enabled / not possible + why); developers added; number of issues; Cloudflare staging URL + verification results; what is **not** done (domain cut-over, anything that failed); what you need from the owner. Do not paste secrets.

## 9. Troubleshooting
| Symptom | Fix |
|---|---|
| Deep link returns 404 on Cloudflare | `wrangler.jsonc` must contain `assets.not_found_handling: "single-page-application"` and `assets.directory` must match the build output (`./dist`) |
| Workers Builds: "name mismatch" | the dashboard project name must equal `name` in `wrangler.jsonc` |
| Build fails on Node version | set build variable `NODE_VERSION=22` |
| `_redirects` warning about loops | remove any `/* /index.html 200` line; only 301 rules belong there |
| `npm ci` prints `allow-scripts` warnings | harmless; `build` and `deploy` work |
| Branch protection API 403 | private repo on a free plan; report to owner or use rulesets |
| Arabic text looks wrong in a terminal | the files are UTF-8; view them in an editor/browser |
