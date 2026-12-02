# قائمة المهام للمبرمجين (تُنشأ كـ GitHub Issues بالترتيب)

لكل بند: **العنوان** · **Labels** · الوصف. البنود التي عليها **BLOCKER** مطلوبة قبل ربط النطاق saudibods.com بالموقع الجديد.
مرجع التفاصيل: `handoff/05-backend-integration.md` (الحقول والـ endpoints) و`handoff/04-interactions-and-states.md` (السلوك الحالي).

---
### 1. Legal pages: internal /terms and /privacy — BLOCKER
**Labels:** `frontend`, `content`, `blocker`
الفوتر يربط الآن بـ `https://saudibods.com/terms` و`/privacy` (الموقع القديم). بعد ربط النطاق ستشير الروابط للموقع الجديد وتظهر 404. أنشئ صفحتين داخليتين `/terms` و`/privacy` (والأسئلة الشائعة `/faq` إن وُجدت) بالنص الحالي من الموقع القديم، واستبدل الروابط في `src/content/site.ts`.
**Done when:** الصفحات موجودة بالعربي والإنجليزي، والفوتر يفتحها داخلياً، ولا روابط خارجية لنفس النطاق.

### 2. Backend foundation: API conventions, CORS, sessions, errors
**Labels:** `backend`
اعتماد صيغة الأخطاء (`422 { errors }`)، CORS، الجلسات (كوكي HttpOnly أو JWT)، rate limiting، ومتغيرات البيئة. ثم إضافة طبقة جلب في الواجهة (`src/api/`) تستخدمها بقية المهام.
**Done when:** يوجد `src/api/client.ts` وعنوان الـ API كمتغير بيئة (`VITE_API_URL`) موثّق، ولا أسرار في git.

### 3. Replace `src/content/*.ts` with API data (news, events, guide, library, plans)
**Labels:** `backend`, `frontend`
استبدال البيانات التجريبية بجلب من API مع ترقيم حقيقي (حالياً `pages={3}` ثابت) وحالات التحميل/الفراغ/الخطأ. الأنواع في ملفات content تبقى كما هي. صفحات التفاصيل (`/news/:id`, `/calendar/:id`, `/library/:cat/:id`, `/guide/:id`) تعرض بيانات المعرّف الحقيقي (حالياً نص ثابت).
**Done when:** لا بيانات ثابتة في الصفحات، والبحث في الدليل من الخادم.

### 4. Authentication: register, login, forgot/reset, protected routes — BLOCKER (if accounts launch)
**Labels:** `backend`, `frontend`
تنفيذ `POST /auth/register|login|forgot|reset` و`AuthContext`، وحماية `/account`, `/subscription/*`, `/membership`, `/data` حسب الباقة، وحالة المستخدم وزر «تسجيل الخروج» في الهيدر (الهيدر يعرض الآن دائماً «تسجيل الدخول/إنشاء حساب»).
**Done when:** تسجيل دخول/خروج يعمل، والمسارات المحمية تحوّل لـ `/sign-in`.

### 5. Password reset page (design needed)
**Labels:** `design-needed`, `frontend`
رابط الاستعادة في البريد يحتاج صفحة `/reset-password?token=`. لا يوجد تصميم في Figma؛ يُصمَّم بنفس نمط صفحة تسجيل الدخول.

### 6. Account API: profile, password, subscription, sub-users, support message
**Labels:** `backend`, `frontend`
ربط تبويبات `/account` (البيانات، كلمة المرور، الاشتراك، إدارة المستخدمين بحد 15، تواصل مع الإدارة) بالـ endpoints في ملف 05.
**Done when:** كل تبويب يقرأ/يحفظ من الخادم، والدعوات ترسل بريداً فعلياً.

### 7. Favorites: sync saved items with the user account
**Labels:** `backend`, `frontend`
`src/ui/Saved.tsx` يحفظ في `localStorage` (مفتاح `majalis:saved`). اربطه بـ `GET/PUT/DELETE /me/favorites` للمستخدم المسجّل مع الإبقاء على التخزين المحلي للزائر ودمجه عند تسجيل الدخول. وسّع تبويب «المفضلة» ليعرض الفعاليات والمستندات المحفوظة (يعرض الأخبار فقط الآن).

### 8. Public forms → API + email notifications + anti-spam
**Labels:** `backend`, `frontend`
النماذج: تواصل معنا، الاستفسار، الاستشارات (شركات/مرشحين)، قنوات النشر، طلب الإضافة للدليل. استبدل المؤقت في `src/ui/useSubmit.ts` بطلبات حقيقية، أضف إشعارات بريدية (advisory@saudibods.com للاستشارات، info@saudibods.com للتواصل)، وحماية من السبام (Turnstile/reCAPTCHA + rate limit). كرر قواعد التحقق في الخادم (ملف 05 §5).
**Done when:** كل نموذج يخزّن/يرسل فعلياً، والأخطاء `422` تُلوّن الحقول.

### 9. File storage: CV/photo uploads and real downloads
**Labels:** `backend`, `frontend`, `blocker`
رفع السيرة الذاتية (PDF/DOCX ≤ 5MB) وصورة الدليل (مثلاً Cloudflare R2). استبدل الملف النموذجي `public/files/majalis-document.pdf` بروابط الملفات الحقيقية في `useDownload(name, href)` (المكتبة، تقارير العضوية، النماذج، السياسات). تحميلات الباقات المدفوعة بروابط موقّعة.
**Done when:** لا زر تحميل يشير للملف النموذجي، وأُزيل الملف من `public/files/`.

### 10. Statistics API for Data and Membership pages
**Labels:** `backend`, `frontend`
`GET /stats?market=&sector=&company=&year=` يعيد الأرقام والرسوم المعروضة في `/data` و`/membership`. الفلاتر جاهزة في الواجهة لكنها لا تغيّر الأرقام الآن.

### 11. Payments and plan upgrade flow (design needed)
**Labels:** `design-needed`, `backend`, `frontend`
صفحة الترقية `/subscription/upgrade` تسجّل الاختيار فقط. تحتاج بوابة دفع وصفحة إتمام/فاتورة. أسعار 12 شهراً تساوي 6 أشهر حالياً — يجب اعتماد الأسعار الحقيقية.

### 12. SEO: prerender/SSR, per-page meta, sitemap
**Labels:** `frontend`, `devops`
الموقع Client-side rendering. أضف عنوان ووصف لكل صفحة (`document.title` حالياً ثابت لكل اللغة)، و`sitemap.xml`، وتحديث `robots.txt`، وprerender أو SSR للأخبار والمكتبة إن لزم. تحقق من `og:image` على النطاق النهائي.

### 13. Analytics and cookie notice
**Labels:** `frontend`
ربط التحليلات (GA4/Plausible) وإشعار الكوكيز إن لزم، دون أن يؤثر على الأداء.

### 14. Real-device QA, accessibility audit, Lighthouse
**Labels:** `qa`
قائمة الاختبار اليدوي في `handoff/06-qa-and-launch-checklist.md`: iPhone/Android، Safari، الطباعة/PDF، VoiceOver/TalkBack، Lighthouse على الاستضافة (هدف: Performance/Accessibility/SEO ≥ 90).

### 15. Content and language review
**Labels:** `content`
مراجعة النصوص الإنجليزية (كتبتها الواجهة لأن نسخة Figma الإنجليزية مؤقتة)، واعتماد الصفحات التي لا تملك تصميماً في Figma (`/advisory`, `/channels`, `/library/:cat/:id`, 404، تبويبات العضوية الثانوية).

### 16. Domain cut-over plan and redirects — BLOCKER
**Labels:** `devops`, `blocker`
خطة ربط `saudibods.com` بالموقع الجديد بعد الموافقة: خفض TTL، إضافة الدومين المخصص في Cloudflare، التحقق، وخطة تراجع. راجع تحويلات الروابط القديمة في `public/_redirects` وأضف ما ينقص (من تحليلات الموقع القديم). لا تنفذ قبل إغلاق بنود BLOCKER.
