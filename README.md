# مجالس سعودية — Saudi Councils (React)

React 19 + Vite + TypeScript. Bilingual (Arabic RTL default, English LTR), responsive (desktop / tablet / mobile).

> **حزمة الهاند أوف الكاملة في مجلد [`handoff/`](handoff/README.md)** (التصميم، الصفحات، التفاعلات، ربط الباك إند، قائمة ما قبل الإطلاق).

## التشغيل محلياً
```bash
npm install
npm run dev        # http://localhost:5173  (أضف ?lang=en للإنجليزي)
```

## البناء والنشر
```bash
npm run build      # الناتج في مجلد dist/
npm run preview    # معاينة نسخة الإنتاج على http://localhost:4173
npm run deploy     # بناء + نشر على Cloudflare (Workers static assets)
```
- **Cloudflare (الهدف الأساسي):** الإعداد جاهز في `wrangler.jsonc` (SPA fallback)، والـ headers في `public/_headers`، وتحويلات الروابط القديمة في `public/_redirects`. خطوات النشر الكاملة والتسليم لـ GitHub في [`AGENT-HANDOFF.md`](AGENT-HANDOFF.md).
- **GitHub Actions:** `.github/workflows/ci.yml` (lint + build على كل PR)، و`deploy-cloudflare.yml` (نشر يدوي اختياري).
- **استضافات أخرى:** `vercel.json` (Vercel)، `.htaccess` (Apache/cPanel)، Nginx: `try_files $uri /index.html;`، Netlify: أضف `/* /index.html 200` في `_redirects`.
- **تنبيه:** لا تربط النطاق saudibods.com بالموقع الجديد إلا بموافقة المالك (النطاق يخدم الموقع القديم حالياً).

## الأداء
- كل الصور WebP (حجم الأصول ~2MB بدل 80MB)، والأصلية محفوظة في `assets-source/` (لا تُنشر).
- كل صفحة تُحمَّل عند فتحها فقط (code splitting)، والصور خارج الشاشة تُحمَّل بكسل.
- صورة الهيرو لها نسخة خاصة بالموبايل وتُحمَّل مسبقاً.

## البنية
- Design tokens: `src/styles/tokens.css` (وملف `handoff/design-tokens.json`) — الحركة والهوفر: `src/styles/motion.css`.
- اللغة: `src/i18n/` (`t()` للنصوص المشتركة و`pick({ar, en})` للمحتوى).
- المحتوى: `src/content/*.ts` بصيغة `{ ar, en }` — الروابط الثابتة (بريد، جوال، حسابات): `src/content/site.ts`.
- طبقة التفاعل (رسائل، حفظ، مشاركة، تحميل، نوافذ، تحقق النماذج): `src/ui/`.
- الأيقونات والصور: `public/assets/` — favicon وأيقونات التطبيق وصورة المشاركة في `public/`.
