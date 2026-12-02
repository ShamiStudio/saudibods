# حزمة الهاند أوف — مجالس سعودية

واجهة React ثنائية اللغة (عربي RTL / English LTR) متجاوبة (ديسكتوب، تابلت، جوال)، مطابقة لتصميم Figma «Final UI».
الواجهة جاهزة للنشر كنسخة ثابتة، وجاهزة للربط مع الباك إند (النماذج والحساب والمحتوى حالياً تعمل بشكل تجريبي داخل المتصفح).

| الملف | المحتوى | لمن |
|---|---|---|
| [01-project-overview.md](01-project-overview.md) | التقنيات، التشغيل، البناء، النشر، بنية المجلدات، الأداء | المطور / DevOps |
| [02-design-system.md](02-design-system.md) | الألوان، الخط، المسافات، المكوّنات، الحركة، قواعد RTL | المصمم / المطور |
| [03-pages-and-routes.md](03-pages-and-routes.md) | كل صفحة، مسارها، ورقم عقدتها في Figma | الجميع |
| [04-interactions-and-states.md](04-interactions-and-states.md) | كل زر وتفاعل وحالة، وما هو تجريبي | QA / المطور |
| [05-backend-integration.md](05-backend-integration.md) | ما يحتاجه الباك إند: نماذج البيانات، الـ endpoints، رفع الملفات | مطور الباك إند |
| [06-qa-and-launch-checklist.md](06-qa-and-launch-checklist.md) | ما تم اختباره، وقائمة ما قبل الإطلاق | QA / مدير المشروع |
| [backlog-issues.md](backlog-issues.md) | قائمة مهام المبرمجين (تُنشأ كـ GitHub Issues) | المبرمجون / مدير المشروع |
| [design-tokens.json](design-tokens.json) | الـ tokens بصيغة JSON | المصمم / المطور |
| [../PROJECT-CONTEXT.md](../PROJECT-CONTEXT.md) | الملخص الشامل للمشروع بالإنجليزية (نقطة دخول واحدة) | المطور / وكيل الذكاء الاصطناعي |
| [../AGENT-HANDOFF.md](../AGENT-HANDOFF.md) | تعليمات وكيل الذكاء الاصطناعي: GitHub + Cloudflare + التسليم | وكيل الذكاء الاصطناعي |

**Figma:** https://www.figma.com/design/yUkfwm4WRg86G1rfBVVIGt (صفحة «✨Final UI»)

## أسرع طريق للتشغيل
```bash
npm install
npm run dev        # http://localhost:5173  (أضف ?lang=en للإنجليزي)
npm run build      # الناتج في dist/
```

## ما يحتاج قراراً أو معلومات منكم قبل الإطلاق
1. روابط حقيقية للملفات: كل أزرار التحميل حالياً تنزّل ملف PDF نموذجي واحد (`public/files/majalis-document.pdf`).
2. ربط النماذج والحساب بالباك إند (التفاصيل في ملف 05).
3. نصوص «الأسئلة الشائعة» و«الشروط» و«الخصوصية» تفتح حالياً صفحات الموقع الحالي saudibods.com.
4. النصوص الإنجليزية كتبتها أنا لأن نسخة الإنجليزية في Figma فيها نصوص مؤقتة، ويفضل مراجعتها لغوياً.
5. أسعار باقة 12 شهراً غير موجودة في التصميم، فتظهر نفس أسعار 6 أشهر.
