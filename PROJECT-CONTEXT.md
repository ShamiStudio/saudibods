# PROJECT CONTEXT — Saudi Councils (مجالس سعودية)

One self-contained briefing so an engineer or AI agent can understand the whole project without asking questions. Read top to bottom once; later use it as a reference. Deeper per-topic docs live in `handoff/` (Arabic); this file is the single English entry point.

---
## 1. What this is
**Saudi Councils / مجالس سعودية** (saudibods.com) is a specialised platform for **board members and board secretaries in Saudi companies/organisations**: news, an events calendar, a directory ("guide") of board figures, a knowledge library, board-membership/compensation data dashboards, smart tools, subscription plans, accounts, and advisory/communication services. Part of the "Kaleem Al-Arabia" group (كليم العربية).

This repository is the **new front-end**, a pixel-faithful React implementation of the Figma design, **bilingual (Arabic RTL default, English LTR)** and fully responsive (desktop 1440 / tablet / mobile 390). It replaces the current live site (a different app, still serving `saudibods.com`).

**Status: front-end complete, no backend.** Everything interactive works in the browser, but forms, auth, favorites and content are simulated/static. See §10 for exactly what is real vs simulated.

Primary language of the people involved: Arabic. The owner communicates in Arabic (Levantine/Gulf). Reply to the owner in Arabic; code, commits and docs for developers can be English.

## 2. Source of truth for the design
- Figma: `https://www.figma.com/design/yUkfwm4WRg86G1rfBVVIGt` — page "✨Final UI" (`852:17144`). Each section has Arabic, English, tablet and mobile frames.
- Node ids (section frames): home `9001:40454`, about `5118:29914`, news `5123:45902`, calendar `5126:33263`, guide `9031:41221`, plans `9031:41222`, library `9031:41223`, sign-up `9031:41225`, sign-in `9031:41224`, contact `9031:41226`, tools `9031:41227`, membership performance `9031:41228`, subscription management/account `9031:41229`, data `9031:41230`.
- Design rules that were given and are implemented: font **IBM Plex Sans Arabic**; colours from the "Majalis Tokens" variables; cards with a thin border, light shadow and 16px radius; inputs with light-gray fill and **no border**; secondary text `#666666`; RTL for Arabic.
- Known intentional deviations from Figma: (a) the "About" feature cards have a black border in Figma caused by an unresolved variable fallback — implemented with the correct `#e6e6e6`; (b) 12-month prices are identical to 6-month prices because Figma has no 12-month prices; (c) English copy was written by us (Figma's English layers contain placeholder text); (d) pages with no Figma frame were built in the same style: `/advisory`, `/channels`, `/library/:cat/:id`, 404, and the 4 secondary Membership tabs; (e) the Home Data section preview card uses a native bilingual HTML/CSS Saudi governance dashboard instead of the static e-commerce placeholder image from Figma.

## 3. Tech stack
React 19 + TypeScript (strict) · Vite 8 (target ES2020, `vendor` manual chunk) · react-router-dom 7 (BrowserRouter) · **plain CSS** with logical properties (no CSS framework, no UI library) · oxlint. Only **3 runtime dependencies**: `react`, `react-dom`, `react-router-dom`. `wrangler` is a devDependency (Cloudflare deploy). Node `>=22.12` (`.nvmrc` = 22).

Commands: `npm ci` · `npm run dev` (http://localhost:5173, add `?lang=en`) · `npm run lint` · `npm run build` (= `tsc -b && vite build`, output `dist/`) · `npm run preview` · `npm run deploy` (build + `wrangler deploy`). Lint and build are currently clean (zero warnings) and must stay so.

## 4. Repository map
```
index.html                 meta/OG/favicons/manifest, font links, hero image preload
wrangler.jsonc             Cloudflare Workers static assets (SPA fallback)
vercel.json                alt host config
public/
  _headers                 security headers (Cloudflare)
  _redirects               301s from old saudibods.com URLs (see §14)
  .htaccess                alt host config
  assets/                  all images (WebP) + icons (SVG)  [~135 files, ~2 MB]
  files/majalis-document.pdf   PLACEHOLDER used by every download button
  favicon.* icon-*.png apple-touch-icon.png og-image.jpg manifest.webmanifest robots.txt
assets-source/             original large images — git-ignored, never deployed
src/
  main.tsx                 Providers: LanguageProvider > ToastProvider > SavedProvider > BrowserRouter
  App.tsx                  skip-link, ScrollTop, Header, <main key=pathname className="page-enter">, lazy Routes, Footer
  index.css                imports styles/tokens.css, base.css, motion.css
  styles/                  tokens.css (Figma variables), base.css (reset, .btn, .input, .card…), motion.css
  i18n/                    LanguageContext.tsx (useLang), dict.ts (shared strings, ar + en)
  content/                 *.ts — ALL page content as { ar, en } (the future API replacement point)
  components/              shared UI (see §7) ; components/layout/{Header,Footer,navItems}
  ui/                      interaction layer (see §8)
  hooks/                   useReveal, useSwipe, useDragScroll
  pages/<name>/            one folder per page: Name.tsx + Name.css
  utils/readTime.ts
handoff/                   Arabic docs for developers (overview, design system, pages, interactions, backend contract, QA, backlog-issues.md, design-tokens.json)
.github/                   CI workflow, manual deploy template, PR/issue templates
AGENT-HANDOFF.md           publishing/deployment runbook (GitHub + Cloudflare)
AGENTS.md CONTRIBUTING.md  rules for agents / contributors
```

## 5. Routing (`src/App.tsx`)
All pages except Home are `React.lazy` chunks behind `<Suspense fallback={<PageLoader/>}>`; Home is eager. `useReveal(pathname)` runs scroll-reveal; `ScrollTop` scrolls to top on navigation.

| Route | Component | Notes |
|---|---|---|
| `/` | `pages/home/Home` | sections in order: Hero, News, Events, About, Data, Library, Guide, Tools, Plans |
| `/about` | About | vision/goals, Kaleem group + partner logos |
| `/news` , `/news/:id` | News, NewsDetails | slider (swipe) + grid + pagination; detail text is a single static article for every id |
| `/calendar` , `/calendar/:id` | Calendar, EventDetails | timeline + cards; detail has `CenterGallery` |
| `/guide` , `/guide/:id` , `/guide/request` | Guide, Profile, GuideForm | search filters by name/role; profile has print-to-PDF; long add-more form |
| `/library` , `/library/:cat/:id` | Library, LibraryDoc | 7 category tabs; doc page is ours (no Figma) |
| `/plans` | Plans | reuses `PlansSection` from Home + inquiry form |
| `/sign-up` , `/sign-in` | SignUp, SignIn (both exported from `pages/auth/Auth.tsx`) | sign-in has forgot-password modal |
| `/contact` | Contact | |
| `/tools` | Tools | |
| `/membership` | Membership (+ `MembershipTabs.tsx`) | 5 tabs; panels switch via sidebar |
| `/data` | Data | 3 tabs (summary, basic, compensation) + filters + charts (pure CSS/SVG) |
| `/account?tab=` | Account | `profile`, `subscription`, `favorites`, `tools`, `users`, `contact` (tab kept in URL) |
| `/subscription/upgrade` | Upgrade (exported from `Account.tsx`) | |
| `/advisory` (`?tab=individual`) , `/channels` | Advisory, Channels (`pages/services/`) | copy taken from the live site |
| `*` | NotFound | |

Header menu (12 items, `navItems.ts`): Home, News, About, Data, Library, Guide, Tools, Calendar, Advisory services, Plans, Contact, Publishing channels. It collapses to a burger below **1279px**.

## 6. Internationalisation and RTL
- `LanguageContext` provides `{ lang, dir, setLang, toggleLang, t(key), pick({ar,en}) }`. Initial language: `?lang=ar|en` → `localStorage['lang']` → `'ar'`. It sets `<html lang dir>` and `document.title` (`dict[lang].siteName`).
- **Shared UI strings**: `t('nav_news')` from `src/i18n/dict.ts` (`DictKey` is type-checked). **Content and page copy**: bilingual objects `{ ar, en }` rendered with `pick(obj)`; page-local copy constants usually sit at the top of the page file, bulk content in `src/content/*.ts`.
- **CSS is RTL-first with logical properties** (`margin-inline-start`, `padding-inline`, `inset-inline-end`, `text-align: start`, `border-start-start-radius`…). Never use `left/right`. Directional icons carry the class `flip-ltr` (mirrors them in English). LTR data inside Arabic (emails, phones, passwords) uses `dir="ltr"` and a CSS rule keeps its icon on the correct side.
- Swipe/drag logic is direction-aware (in RTL dragging right = next).

## 7. Styling system
- `styles/tokens.css`: colours (`--primary-500 #1a5190`, `--primary-light #236dc2`, `--primary-50`, `--gradient-primary`, neutrals, `--text-secondary #666`, `--btn-gray #f2f2f2`…), radii (`--radius-card 16px`, `--radius-btn 10px`), `--shadow-card`, `--container 1440px`, `--gutter` (64 / 32 at ≤1100 / 16 at ≤640). Mirrors Figma variables; JSON copy in `handoff/design-tokens.json`.
- `styles/base.css`: reset, `.btn` (`--primary --outline --white --ghost --stroke`, `--sm --xl`), `.input`, `.card`, `.container`, `.icon-chip`, `.chip`, `.section-title` etc.
- `styles/motion.css`: page enter, scroll **reveal** (`.reveal` → `.is-in`, stagger via `--reveal-delay`), hover lifts/zooms, button shine, drifting background patterns, focus-visible, skip-link, `.drag-scroll`, `.swipeable`, page loader. Everything is disabled under `prefers-reduced-motion`. Durations `--dur-fast 160ms / --dur 260ms / --dur-slow 600ms`, `--ease-out cubic-bezier(.22,.61,.36,1)`.
- **Breakpoints in use**: `1400` (tighter navbar), `1279` (burger), `1240`/`1100` (tablet collapse), `640` (mobile). Page CSS sits next to its page; `ui/ui.css` holds toast/modal/form-feedback/print styles.
- `useReveal` marks elements matching a selector list (`main section > .container > *`, `.card`, `.section-heading`, `.tag`, etc.) as `.reveal`, skips ones visible on first paint, and uses a timer-throttled scroll check (NOT IntersectionObserver) so it behaves identically in every embedding. New sections get animation automatically; to opt out add a class that isn't matched.
- Images: all WebP; `loading="lazy"` everywhere except header/hero; hero has a mobile variant (`<picture>`) and a preload in `index.html`.

## 8. Components, hooks and the interaction layer
Shared components (`src/components`): `SectionHeading`, `PageHero`, `NewsCard`, `PersonCard`, `Pagination` (+ `rotate()` helper), `CenterGallery` (swipeable, full-bleed), `JoinCta`, `InquirySection`, `PageLoader`, `form/Form` (data-driven `FormSectionBlock`/`FieldInput` fed by `content/guide.ts: guideForm`), `layout/Header`, `layout/Footer`.

Hooks: `useSwipe(onNext,onPrev)` (pointer swipe, RTL-aware, ignores horizontally scrollable containers), `useDragScroll(ref)` (mouse drag-to-scroll for overflow rows), `useReveal`.

`src/ui` (the "everything works" layer):
- `Toast.tsx` — `useToast()(msg, 'success'|'info'|'error')`, bottom-centre, 3.4s.
- `Saved.tsx` — favorites store in **`localStorage['majalis:saved']`**, ids like `news:<id>`, `event:<id>`, `lib:<cat>:<id>`; `useSaved()` → `{ saved, has, toggle }`.
- `Actions.tsx` — `SaveButton`, `ShareButton` (native share on touch devices, else copy link), `DetailActions`, `useDownload(name, href)`, `SAMPLE_PDF` (`/files/majalis-document.pdf`).
- `Modal.tsx` — portal dialog (Esc, backdrop click, scroll lock, focus return).
- `useSubmit.ts` — `useSubmit(onSuccess, check?)` → `{ loading, onSubmit }`: native validity + custom check, marks `.is-invalid`/`aria-invalid`, focuses first error, error toast, 700 ms fake latency, then `onSuccess`. **This is where real API calls go.** `validateForm()` is exported.
- `FormDone.tsx` — success state shown in place of a form.

Home news ids: featured story `featured`, list stories `h1…hN` (`content/allNews.ts` builds `allNews` so favorites can list them). The Home "latest news" list is a scrollable box with a custom draggable progress thumb (`NewsList` inside `Home.tsx`).

## 9. Content model (`src/content`)
Everything user-visible is `{ ar: string, en: string }`. Key types: `NewsItem {id,title,excerpt,date,readMin,image,imgStyle?,imgBg?}`, `CalEvent {id,day,month,title,desc,location,category,readMin,logo,…}`, `Person {id,name,role,image}`, `Field/FormSection` (guide form), `PanelId` + `panels` (membership), `plans.items [{id,name,price6,price12,free?,badge?}]`. `site.ts` holds contact/social/legal links (email, advisory email, phone `+966555972445`, C.R `1010839277`, X `@SaudiBoards`, LinkedIn `saudi-boards`, terms/privacy/FAQ → saudibods.com, `eventUrl`). All data is demo data copied from Figma; replacing these files with API calls is the intended integration seam (shapes can stay).

## 10. Real vs simulated behaviour
**Real (works today, in-browser):** language switch (persisted); responsive layout and burger menu; all navigation; favorites (persisted in localStorage) incl. the Account → Favorites tab (lists saved news); share (native share / clipboard); downloads (sample PDF); print-to-PDF; form validation, error states, loading state and success states; Account sub-user management (add up to 15, invite validation, delete confirm, counters); password-change validation; Guide search; tabs, filters (UI), modals, "remind me" toggle, swipe/drag/scroll behaviours; 404 page; page-level code splitting.

**Simulated / static:** nothing is sent to any server — every form ends with a success state after a timer; there is **no auth state** (header always shows Sign in / Sign up; `/account` etc. are open); content is static; pagination only reorders the same items (`rotate()`); filters on Data/Membership don't change numbers; news/library detail pages show one fixed article; the downloaded file is a placeholder PDF; the upgrade flow records nothing and has no payment.

Backend contract and ordered work list: `handoff/05-backend-integration.md`, `handoff/backlog-issues.md` (16 issues; BLOCKERs: internal `/terms` & `/privacy` pages, real file storage/downloads, domain cut-over plan, auth if accounts launch).

## 11. Forms catalogue (all use `useSubmit`)
Sign-up (plan, period, name, email, password ≥8 + confirm, terms; live price) · Sign-in (+ forgot-password modal) · Contact · Inquiry (footer of several pages) · Guide request (multi-section, "add" duplicates groups, save disabled until consent) · Account: profile, change password, sub-users, contact subscriptions · Upgrade (plan, period) · Advisory org (6 services checkboxes ≥1, name, entity, optional Saudi mobile `5XXXXXXXX`, email, message, consent) · Advisory candidate (personal/professional data, board-experience radios, CV upload PDF/DOCX ≤5 MB, bio ≤800, 3 consents) · Channels (WhatsApp group join for members or secretaries; same-number rule). Saudi mobile pattern: `^5[0-9]{8}$`.

## 12. Verification already done (and how to repeat it)
- `npm run lint` and `npm run build` clean; no console errors across all routes after a fresh load.
- Automated sweep: 29 routes × {ar,en} × widths {360,390,768,1024,1280,1440} — no horizontal overflow, no broken images, no raw i18n keys. (Method: create same-origin iframes of each width in the page and inspect `documentElement.scrollWidth`, broken `img`, and `innerText` for `undefined`/`nav_`.) Bugs this found and fixed: Data page overflow at 768, Tools page overflow at 1280.
- Visual comparison with Figma screenshots for Home, About, Events/date badge; full-page screenshots reviewed on desktop and ~500 px mobile; subsequent QA pass replaced the static Home Data dashboard image with a native bilingual preview card, aligned `/data` chart units (headcounts vs SAR), added an accessible `<h1>` to `/account`, tightened Plans feature-list alignment, improved tablet hero contrast and mobile news metadata wrapping, and polished Arabic orthography/punctuation.
- Verified on Cloudflare's local Workers runtime (`wrangler dev`): deep links return 200, old URLs 301, security headers present.
- **Testing tips/gotchas:** headless Chrome has a ~500 px minimum window width (use iframes or the browser's device emulation for 390); use `--force-prefers-reduced-motion` so reveal animations don't hide content in screenshots; a hidden/background browser pane pauses `requestAnimationFrame`, scroll events and animations — dispatch a manual `scroll` event after `scrollTo` when testing reveal; full-page reloads from Vite HMR reset ad-hoc test state.
- **Not verified** (needs real devices/tools): iPhone/Android touch, Safari, VoiceOver/TalkBack, print output across browsers, Lighthouse on the live host.

## 13. Conventions when changing things
1. Bilingual always (`t()` / `pick()`); never hard-code a single language in UI.
2. Logical CSS only; mirror directional icons with `flip-ltr`.
3. Use tokens, not new hex colours; match Figma; reuse existing components/classes before adding new ones.
4. Check 390 / 768 / 1280 / 1440 in both languages with no horizontal scroll before finishing; keep `npm run lint` and `npm run build` green; keep runtime dependencies minimal.
5. New interactive elements must work (toast/validation/aria) — nothing decorative-only.
6. No secrets, tokens or `.env` in git. `assets-source/` and `release/` are git-ignored on purpose.
7. Commit messages are plain English; the history so far: initial version → scroll/swipe → buttons functional → advisory/channels + official links → favicon → date badge → visual fixes + handoff → Cloudflare/CI/agent docs.

## 14. Relationship with the live site and deployment
- Live `saudibods.com` currently runs a different app. Facts taken from it: menu (الرئيسية، الأخبار، المكتبة، الدليل، التقويم، الأدوات والحلول، خدماتنا الاستشارية، باقات الاشتراك، تواصل معنا، قنوات النشر), contact `info@saudibods.com` / `+966555972445`, advisory `advisory@saudibods.com`, subscriptions `subscriptions@saudibods.com`, C.R `1010839277`, X `https://x.com/SaudiBoards`, LinkedIn `https://www.linkedin.com/company/saudi-boards`, favicon (the logo mark), advisory and WhatsApp-channel page content, terms text.
- Old → new URL map (already in `public/_redirects`, 301): `/news/onenews/:id→/news/:id`, `/directory→/guide`, `/tools_and_solutions→/tools`, `/statistics_board→/data`, `/about_majales→/about`, `/whatsapp-channel→/channels`, `/signup→/sign-up`, `/packages→/plans`. Same paths: `/news /library /calendar /contact /advisory`. Old `/terms /privacy` have **no internal page yet** (footer links out to the old site — must be built before pointing the domain at this project).
- Hosting target: **Cloudflare Workers static assets** — `wrangler.jsonc` serves `./dist` with `not_found_handling: "single-page-application"`; `_headers` adds nosniff / frame / referrer / permissions policies. Do not add a `/* /index.html 200` rule. Repo target: **GitHub** (private), CI = `.github/workflows/ci.yml` (lint + build on PR/push to main). Step-by-step runbook: `AGENT-HANDOFF.md`.
- **Never switch production DNS for `saudibods.com` without the owner's explicit approval**; stage on `*.workers.dev` first. `og:image` is `https://saudibods.com/og-image.jpg` (absolute, as required).

## 15. Known gaps / honest limitations
No backend/auth/payment; placeholder PDF; English copy needs native review; no SSR/prerender or sitemap (client-side rendered, per-page `<title>` is a constant); legal pages external; password-reset and payment pages don't exist (and have no design); detail pages show fixed text; tablet visual review was automated (overflow) rather than pixel-by-pixel; social links and phone are real but event link points to the live calendar.

## 16. If you only have 2 minutes
- Entry: `src/main.tsx` → `src/App.tsx` → `src/pages/<page>/`. Content: `src/content`. Text: `t()`/`pick()`. Looks: `styles/tokens.css` + page CSS (logical properties). Behaviour: `src/ui`. Deploy: `npm run deploy` / `AGENT-HANDOFF.md`. Work list: `handoff/backlog-issues.md`.
