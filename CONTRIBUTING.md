# المساهمة في المشروع / Contributing

## التشغيل / Setup
```bash
git clone <repo-url> && cd saudibods-website
nvm use            # Node 22 (.nvmrc)
npm ci
npm run dev        # http://localhost:5173  (أضف ?lang=en للإنجليزي)
```
قبل أي Pull Request شغّل:
```bash
npm run lint && npm run build
```

## سير العمل / Workflow
1. أنشئ فرعاً من `main`: `feature/<short-name>` أو `fix/<short-name>`.
2. اربط الـ PR بالـ Issue، وأكمل قائمة الفحص في قالب الـ PR.
3. مراجعة واحدة على الأقل، ونجاح فحص `build` في GitHub Actions، ثم Merge إلى `main`.
4. كل PR يحصل على رابط معاينة تلقائي من Cloudflare (إن فُعّل Workers Builds). الدمج في `main` ينشر تلقائياً.

## قواعد الكود / Code rules
- النصوص ثنائية اللغة دائماً: `t('key')` أو `pick({ ar, en })`. المحتوى في `src/content/*.ts`.
- RTL أولاً: خصائص CSS المنطقية (`margin-inline-*`, `inset-inline-*`, `text-align: start`). لا تستخدم left/right.
- الألوان والأنصاف والظلال من `src/styles/tokens.css`. لا تضف ألواناً ثابتة جديدة دون مراجعة المصمم.
- طابق Figma: https://www.figma.com/design/yUkfwm4WRg86G1rfBVVIGt
- اختبر على 390 / 768 / 1440 عرضاً بالعربي والإنجليزي، بدون تمرير أفقي.
- لا تضف مكتبات ثقيلة دون نقاش (المشروع يعمل بثلاث dependencies تشغيلية فقط).
- لا ترفع أسراراً أو ملفات `.env`.

## التوثيق / Docs
انظر `handoff/README.md` (التصميم، الصفحات، التفاعلات، ربط الباك إند، قائمة ما قبل الإطلاق) و`handoff/backlog-issues.md` للمهام.
