# 05 — الربط مع الباك إند

الواجهة حالياً بدون خادم: المحتوى من `src/content/*.ts`، والنماذج تنتهي بحالة نجاح محلية، والحفظ في `localStorage`. هذا الملف يحدد ما يحتاجه الباك إند ليحلّ محلّها دون تغيير التصميم. الـ endpoints أدناه **مقترحة** (يمكن تغيير الأسماء)، المهم الحقول والسلوك.

## 1) القواعد العامة
- كل نص يعرضه الموقع ثنائي اللغة: يعيد الـ API الحقول كـ `{ "ar": "…", "en": "…" }` (نفس صيغة `{ar, en}` في الكود) ليبقى `pick()` يعمل كما هو.
- التواريخ ISO‑8601 (`2025-02-09`)، والواجهة تعرضها كما هي. الجوال السعودي بصيغة `5XXXXXXXX` (بدون 966).
- الأخطاء: `422` مع `{ "errors": { "email": "…" } }` لتلوين الحقول، و`4xx/5xx` برسالة عامة تظهر في Toast أحمر.
- CORS لنطاق الموقع، وكوكي جلسة `HttpOnly; Secure; SameSite=Lax` (أو JWT قصير العمر)، وحماية من الإرسال المتكرر (rate limit + reCAPTCHA/Turnstile على النماذج العامة).

## 2) نقاط الربط في الكود
| الوظيفة الحالية | الملف | ما يُستبدل |
|---|---|---|
| إرسال كل النماذج | `src/ui/useSubmit.ts` (يستدعي `onSuccess` بعد 700ms) | استبدل المؤقت بـ `await fetch(...)`؛ الدالة الثانية `check` للتحقق المحلي |
| المحتوى | `src/content/*.ts` | استبدل كل ملف بجلب من API مع الاحتفاظ بنفس الأشكال (الأنواع في الملفات نفسها) |
| الحفظ/المفضلة | `src/ui/Saved.tsx` | اجعل `toggle` يستدعي API ويحدّث الحالة؛ التخزين المحلي يبقى للزائر غير المسجّل |
| التحميل | `src/ui/Actions.tsx` → `useDownload(name, href)` | مرّر رابط الملف الحقيقي |
| الروابط الثابتة | `src/content/site.ts` | بريد، جوال، حسابات، روابط قانونية |
| تسجيل الدخول/الخروج | لا توجد حالة مستخدم عامة | أضف `AuthContext` يحمي `/account`, `/subscription/*`, `/membership`, `/data` حسب الباقة |

## 3) نماذج البيانات (مأخوذة من أنواع TypeScript الحالية)
```ts
type L = { ar: string; en: string }

NewsItem   { id, title: L, excerpt: L, date, readMin, image }             // content/news.ts
NewsDetail { id, title: L, top: L, tags: L[], body: ({ lead?: boolean } & L)[], related: Person[] }
CalEvent   { id, day, month: L, title: L, desc: L, location: L, category: L, readMin, logo, time: L, image }
Person     { id, name: L, role: L, image }                                // content/people.ts (الدليل)
Profile    { … } + نموذج الدليل (content/guide.ts: guideForm)
LibDoc     { id, category, title: L, excerpt: L, date, fileUrl }          // الفئات: articles, reports, systems, regulations, rules, forms, guides
LibFile    { name, meta, url }
Plan       { id, name: L, price6, price12, free?: L, badge?: L }          // 12 شهراً = نفس سعر 6 حالياً
```
بيانات «الأداء/لوحة البيانات» (`content/membership.ts`، `pages/data/Data.tsx`): أرقام ورسوم؛ تحتاج endpoint للإحصاءات يقبل الفلاتر `market`, `sector`, `company`, `year` ويعيد الأرقام المعروضة (إجمالي الأعضاء، الجنسيات، الأجور، النسب…). الفلاتر في الواجهة جاهزة لكنها لا تغيّر الأرقام الآن.

## 4) Endpoints المقترحة
**المحتوى (عام، GET، ترقيم `?page=&pageSize=`):**
`/api/news`, `/api/news/:id`, `/api/events`, `/api/events/:id`, `/api/guide?q=`, `/api/guide/:id`, `/api/library?category=`, `/api/library/:cat/:id`, `/api/plans`, `/api/stats?market=&sector=&company=&year=`

الترقيم الحالي ثابت بـ 3 صفحات؛ استبدل `pages={3}` بإجمالي الصفحات القادم من الـ API.

**الحساب:**
| Method | Path | Body / ملاحظات |
|---|---|---|
| POST | `/api/auth/register` | `{ plan, period: 6\|12, name, email, password }` → جلسة؛ ثم يذهب لـ `/account?tab=subscription` |
| POST | `/api/auth/login` | `{ email, password, remember }` |
| POST | `/api/auth/forgot` | `{ email }` — نفس الرد دائماً (لا تكشف وجود الحساب) |
| POST | `/api/auth/reset` | `{ token, password }` (صفحة جديدة مطلوبة لرابط الاستعادة) |
| GET/PATCH | `/api/me` | `{ name, email }` |
| POST | `/api/me/password` | `{ current, next }` — يرفض إن تطابقتا أو أخطأت الحالية |
| GET | `/api/me/subscription` | الباقة، تاريخ الانتهاء، العدّادات (الحالي/المتاح/الأقصى = 15) |
| POST | `/api/subscription/upgrade` | `{ plan, period }` (+ بوابة دفع) |
| GET/POST/DELETE | `/api/me/users` , `/api/me/users/:id` | إدارة المستخدمين الفرعيين؛ `POST /:id/invite` يرسل الدعوة. الحد الأقصى حسب الباقة |
| GET/PUT/DELETE | `/api/me/favorites` | `{ type: news\|event\|library, id }` — بديل `localStorage` |
| POST | `/api/me/support` | `{ subject, message }` (تواصل مع إدارة الاشتراكات) |

**النماذج العامة (POST):**
| Path | الحقول |
|---|---|
| `/api/contact` | `{ email, name, subject?, message? }` |
| `/api/inquiry` | `{ firstName, lastName, email, message? }` |
| `/api/advisory/org` | `{ services: number[] (≥1), name, organization, mobile?, email, message?, consent: true }` — يرسل بريداً إلى advisory@saudibods.com |
| `/api/advisory/candidate` | `multipart/form-data`: `{ fullName, city, mobile, email, linkedin?, position, employer, boardExperience: 0\|1\|2, cv (pdf/doc/docx ≤5MB), bio? ≤800, consents: [true,true,true] }` |
| `/api/channels/join` | `{ group: members\|secretaries, name, whatsapp, email?, entity?, confirmed: true, consents }` — يُراجع يدوياً ويُرد بواتساب |
| `/api/guide/request` | بيانات الدليل بأقسامها (مؤهلات، مناصب، عضويات…، `show` لكل وسيلة اتصال) + صورة |

**الملفات:** روابط التحميل الموقّعة أو المحمية بالباقة. زر «معاينة» (العين) يفتح الرابط نفسه في تبويب جديد.

## 5) قواعد التحقق (يجب تكرارها في الخادم)
- البريد صحيح، كلمة المرور ≥ 8 محارف، تأكيدها مطابق، الجديدة ≠ الحالية.
- الجوال السعودي: `^5[0-9]{8}$`.
- السيرة: PDF/DOC/DOCX، ≤ 5MB. النبذة ≤ 800 حرف. حقول الدليل المطلوبة معلّمة بـ `required` في `content/guide.ts`.
- الإقرارات والموافقات إلزامية.

## 6) ما يحتاج صفحات/تصاميم إضافية
- صفحة إعادة تعيين كلمة المرور (الرابط من البريد).
- صفحة/نافذة الدفع وإتمام الاشتراك (الترقية حالياً تكتفي بتسجيل الاختيار).
- حماية المسارات للمستخدم غير المسجّل (تحويل لـ `/sign-in`)، وزر تسجيل الخروج وحالة المستخدم في الهيدر (الهيدر يعرض دائماً «تسجيل الدخول/إنشاء حساب»).
- SSR/Prerender للأخبار والمكتبة إن كان SEO مهماً.
