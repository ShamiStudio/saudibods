# 01 — نظرة عامة على المشروع

## التقنيات
| | |
|---|---|
| Framework | React 19 + TypeScript |
| Build | Vite 8 (هدف البناء ES2020) |
| Routing | react-router-dom 7 (BrowserRouter) |
| Styling | CSS عادي مع logical properties (`inline-start/end`) ليعكس RTL/LTR تلقائياً — بدون مكتبات UI |
| الخط | IBM Plex Sans Arabic (أوزان 400–700 من Google Fonts) |
| Lint | oxlint (`npm run lint`) — نظيف بدون تحذيرات |

لا توجد مكتبات تشغيلية إضافية: 3 dependencies فقط (react, react-dom, react-router-dom).

## الأوامر
```bash
npm install
npm run dev        # تطوير: http://localhost:5173 (?lang=en للإنجليزي)
npm run build      # فحص TypeScript + بناء الإنتاج → dist/
npm run preview    # معاينة نسخة الإنتاج: http://localhost:4173
npm run lint
```

## النشر
**الهدف الأساسي: Cloudflare Workers (static assets).** الإعداد جاهز: `wrangler.jsonc` (يخدم `dist/` مع SPA fallback)، `public/_headers` (headers أمنية)، `public/_redirects` (تحويلات 301 من روابط الموقع القديم). الأمر: `npm run deploy`، أو ربط المستودع مع Workers Builds (نشر تلقائي وروابط معاينة لكل PR). الخطوات الكاملة ومعها GitHub في [`../AGENT-HANDOFF.md`](../AGENT-HANDOFF.md).

بدائل: Vercel (`vercel.json`)، Apache/cPanel (`public/.htaccess`)، Nginx (`try_files $uri /index.html;`)، Netlify (`/* /index.html 200` في `_redirects` بدل ملف الحالي).
CI: `.github/workflows/ci.yml` يشغّل lint + build على كل PR.

متطلبات الاستضافة: HTTPS وضغط. `index.html` بدون cache، والملفات المبنية بأسماء hash.

## بنية المجلدات
```
src/
  App.tsx                 المسارات (lazy) + الهيدر/الفوتر + تخطي إلى المحتوى
  main.tsx                Providers: Language → Toast → Saved → Router
  index.css               يستورد styles/
  styles/
    tokens.css            ألوان/أنصاف أقطار/ظلال (من Figma variables)
    base.css              reset + أزرار + حقول + كروت
    motion.css            الحركة والهوفر والـ reveal وdrag-scroll (يحترم reduced-motion)
  i18n/                   LanguageContext (t() للنصوص المشتركة، pick({ar,en}) للمحتوى)
  content/*.ts            كل المحتوى بصيغة {ar, en} — هنا يُستبدل بـ API لاحقاً
  pages/<page>/           صفحة + ملف CSS خاص بها
  components/             مكوّنات مشتركة (NewsCard, PersonCard, Pagination, Form, layout/…)
  ui/                     طبقة التفاعل: Toast, Saved (المفضلة), Actions (حفظ/مشاركة/تحميل), Modal, useSubmit, FormDone
  hooks/                  useSwipe, useDragScroll, useReveal
  utils/readTime.ts
public/
  _headers / _redirects   إعدادات Cloudflare (headers + تحويلات الروابط القديمة)
  assets/                 كل الصور (WebP) والأيقونات (SVG)
  files/                  ملف PDF نموذجي (مؤقت)
  favicon.* / icon-*.png / og-image.jpg / manifest.webmanifest / robots.txt
handoff/                  هذه الحزمة (backlog-issues.md = المهام للمبرمجين)
.github/                  CI + قوالب PR/Issues
wrangler.jsonc            إعداد Cloudflare
AGENT-HANDOFF.md          تعليمات وكيل الذكاء الاصطناعي للنشر والتسليم
```

## اللغة واتجاه الكتابة
- الافتراضي عربي RTL. يحفظ المتصفح الاختيار في `localStorage` (`lang`)، ويمكن فرضه برابط `?lang=en|ar`.
- `document.documentElement.lang/dir` يتغيران تلقائياً، وكل CSS بـ logical properties، والأيقونات الاتجاهية تنعكس بالصنف `flip-ltr`.
- نص مشترك: `t('key')` من `i18n/dict.ts`. محتوى الصفحات: `pick({ ar, en })`.

## الأداء (قياس نسخة الإنتاج)
- الصفحة الرئيسية ≈ 177KB نقل. كل الصور WebP (≈2MB للأصول كلها بدل 80MB للأصلية).
- Code splitting: الرئيسية فقط eager، وكل صفحة أخرى chunk مستقل. React في chunk مستقل (vendor) طويل التخزين.
- الصور خارج الشاشة `loading="lazy"`، وصورة الهيرو لها نسخة جوال و`preload`.
- الأصلية للصور محفوظة في `assets-source/` (مستبعدة من git ومن النشر).

## الوصولية
- رابط «تخطي إلى المحتوى»، `:focus-visible` واضح، `aria-label` للأزرار الأيقونية، `aria-pressed/aria-expanded` للحالات.
- النوافذ (Modal): `role="dialog"`، إغلاق بـ Esc والنقر على الخلفية، وإعادة التركيز للعنصر السابق.
- `prefers-reduced-motion` يوقف الحركة بالكامل.

## المتصفحات
آخر نسخ Chrome / Edge / Safari / Firefox. يستخدم `:has()` و`dvh` وlogical properties (متوفرة في كل المتصفحات الحديثة).

## SEO والمشاركة
`index.html` يحتوي: title/description، Open Graph + Twitter card (`og-image.jpg`)، favicon (SVG + ICO + PNG)، apple-touch-icon، manifest (PWA icons) و`robots.txt`.
**ملاحظة:** الموقع Client-side rendering؛ إذا لزم SEO للأخبار والمكتبة يُنصح بإضافة SSR/Prerender لاحقاً.
