type L = { ar: string; en: string }

export const guidePage = {
  title: { ar: 'الدليل', en: 'The Guide' } as L,
  subtitle: { ar: 'تعرّف على العشرات من أعضاء مجالس الإدارة، مع معلومات تفصيلية حول خبراتهم العملية، خاصة في مجال الحوكمة وقيادة المجالس', en: 'Meet dozens of board members, with detailed information on their professional experience, especially in governance and board leadership' } as L,
  search: { ar: 'ابحث عن شخصيات...', en: 'Search for figures...' } as L,
  requestAdd: { ar: 'طلب إضافة شخصية', en: 'Request to add a figure' } as L,
}

export const guidePeople: { id: string; name: L; role: L }[] = [
  { id: 'wajdi', name: { ar: 'وجدي بن محمد الغبان', en: 'Wajdi Mohammed Al-Ghabban' }, role: { ar: 'الرئيس التنفيذي في شركة الخطوط السعودية للتموين', en: 'CEO, Saudi Airlines Catering' } },
  { id: 'alwaleed', name: { ar: 'الوليد بن عبدالرزاق الدريعان', en: 'Alwaleed Abdulrazzaq Al-Dryaan' }, role: { ar: 'العضو المنتدب والرئيس التنفيذي في شركة الخليج للتدريب والتعليم', en: 'Managing Director & CEO, Al Khaleej Training and Education' } },
  { id: 'jameel', name: { ar: 'جميل عبدالله الملحم', en: 'Jameel Abdullah Al-Molhem' }, role: { ar: 'عضو مجلس الإدارة، ورئيس لجنة الترشيحات والمكافآت(مستقل)', en: 'Board member, Chair of the Nominations & Remuneration Committee (independent)' } },
  { id: 'yousef', name: { ar: 'يوسف عبدالغني الخريجي', en: 'Yousef Abdulghani Al-Khuraiji' }, role: { ar: 'المدير التنفيذي في شركة الأندلس التعليمية', en: 'CEO, Al Andalus Educational Company' } },
  { id: 'anmar', name: { ar: 'أنمار القرشي', en: 'Anmar Al-Qurashi' }, role: { ar: 'العضو المنتدب في شركة ماجد الفطيم بالسعودية والبحرين', en: 'Managing Director, Majid Al Futtaim KSA & Bahrain' } },
  { id: 'raed', name: { ar: 'رائد بن حسن الإدريسي', en: 'Raed Hassan Al-Idrisi' }, role: { ar: 'الرئيس التنفيذي في الشركة السعودية للخدمات الأرضية', en: 'CEO, Saudi Ground Services' } },
  { id: 'mohammed', name: { ar: 'محمد بن إبراهيم أبو نيان', en: 'Mohammed Ibrahim Abunayyan' }, role: { ar: 'الرئيس التنفيذي في شركة الحسن غازي إبراهيم شاكر', en: 'CEO, Al Hassan Ghazi Ibrahim Shaker' } },
  { id: 'sultan', name: { ar: 'سلطان بن بدر العتيبي', en: 'Sultan Badr Al-Otaibi' }, role: { ar: 'الرئيس التنفيذي في شركة دور للضيافة', en: 'CEO, Dur Hospitality' } },
]

type Item = { text: L; year: string }
export const profile = {
  name: { ar: 'جميل عبدالله الملحم', en: 'Jameel Abdullah Al-Molhem' } as L,
  role: { ar: 'عضو مجلس الإدارة، ورئيس لجنة الترشيحات والمكافآت(مستقل)', en: 'Board member, Chair of the Nominations & Remuneration Committee (independent)' } as L,
  image: '/assets/people/jameel-profile.webp',
  update: { ar: 'تحديث البيانات', en: 'Update details' } as L,
  pdf: { ar: 'تصدير PDF', en: 'Export PDF' } as L,
  sections: [
    { icon: '/assets/icon-teacher.svg', title: { ar: 'المؤهلات العلميـة', en: 'Qualifications' }, items: [
      { text: { ar: 'ماجستير إدارة أعمال ـ جامعة بوسطن ـ الولايات المتحدة', en: 'MBA, Boston University, USA' }, year: '2024' },
      { text: { ar: 'بكالوريوس الهندسة ـ جامعة الملك فهد ـ السعودية', en: 'BSc Engineering, King Fahd University, Saudi Arabia' }, year: '2020' },
      { text: { ar: 'شهادة PMA ـ معهد إدارة الأعمال PMI ـ السعودية', en: 'PMA certificate, PMI, Saudi Arabia' }, year: '2019' },
    ] as Item[] },
    { icon: '/assets/icon-briefcase.svg', title: { ar: 'المناصب الحاليـة', en: 'Current positions' }, items: [
      { text: { ar: 'الرئيس التنفيذي - شركة سناد القابضة', en: 'CEO, Sanad Holding' }, year: '2023 – {now}' },
      { text: { ar: 'نائب الرئيس في شركة تي بي للعلوم والطاقة', en: 'Vice President, TP Science & Energy' }, year: '2023 – {now}' },
      { text: { ar: 'المدير العام في شركة آفاق المستقبل لتقنية المعلومات', en: 'General Manager, Afaq Al Mustaqbal IT' }, year: '2020-2024' },
    ] as Item[] },
    { icon: '/assets/icon-flag.svg', title: { ar: 'العضويات الحالية', en: 'Current memberships' }, items: [
      { text: { ar: 'عضو مستقل في شركة فرص – مساهمة عامة داخل المملكة', en: 'Independent member, Forus (public JSC, KSA)' }, year: '2023 . {now}' },
      { text: { ar: 'عضو مستقل في شركة آماد – مساهمة عامة داخل المملكة', en: 'Independent member, Amad (public JSC, KSA)' }, year: '2023 . {now}' },
      { text: { ar: 'عضو مستقل في شركة معادن – مساهمة مغلقة داخل المملكة', en: 'Independent member, Maaden (closed JSC, KSA)' }, year: '2023 . {now}' },
    ] as Item[] },
    { icon: '/assets/icon-flag.svg', title: { ar: 'العضويات السابقة', en: 'Previous memberships' }, items: [
      { text: { ar: 'عضو مجلس الإدارة  والرئيس التنفيذي - مجموعة تكوين المتطورة للصناعات', en: 'Board member & CEO, Takween Advanced Industries' }, year: '2017 – 2023' },
      { text: { ar: 'عضو مجلس الإدارة المنتدب والرئيس التنفيذي – مجموعة شاكر', en: 'Managing Director & CEO, Shaker Group' }, year: '2013 – 2017' },
      { text: { ar: 'مسؤول استثمار متدرب – البنك السعودي البريطاني', en: 'Investment officer trainee, SABB' }, year: '1995 – 1996' },
    ] as Item[] },
    { icon: '/assets/icon-briefcase.svg', title: { ar: 'المناصب السابقة', en: 'Previous positions' }, items: [
      { text: { ar: 'الرئيس التنفيذي للعمليات -', en: 'Chief Operating Officer -' }, year: 'STC' },
      { text: { ar: 'نائب الرئيس التنفيذي لقطاع الجوال -', en: 'EVP, Mobile -' }, year: 'STC' },
      { text: { ar: 'مدير عام التسويق بقطاع الجوال -', en: 'GM Marketing, Mobile -' }, year: 'STC' },
    ] as Item[] },
    { icon: '/assets/icon-award.svg', title: { ar: 'ابرز الإنجـازات', en: 'Key achievements' }, items: [
      { text: { ar: 'جائزة رائد الأعمال', en: 'Entrepreneur award' }, year: '2020' },
      { text: { ar: 'جائزة أفضل رئيس تنفيذي', en: 'Best CEO award' }, year: '2024' },
    ] as Item[] },
  ],
}

export type Field = { label: L; ph: L; type?: 'text' | 'date' | 'number' | 'select' | 'file' | 'year'; toggle?: boolean; options?: L[]; required?: boolean }
export type FormSection = { title: L; rows: Field[][]; addMore?: boolean }

const f = (ar: string, en: string, phAr: string, phEn: string, type: Field['type'] = 'text', extra: Partial<Field> = {}): Field => ({ label: { ar, en }, ph: { ar: phAr, en: phEn }, type, required: true, ...extra })
const pos = [f('مسمى المنصب', 'Job title', 'ادخل مسمي المنصب', 'Enter job title'), f('اسم الشركة', 'Company name', 'ادخل اسم الشركة', 'Enter company name'), f('مقر الشركة', 'Company HQ', 'ادخل مقر الشركة', 'Select company HQ', 'select'), f('تاريخ البداية', 'Start date', 'اختر السنة', 'Select year', 'year')]
const mem = [f('نوع العضوية', 'Membership type', 'ادخل نوع العضوية', 'Enter membership type'), f('اسم الشركة', 'Company name', 'ادخل اسم الشركة', 'Enter company name'), f('مقر الشركة', 'Company HQ', 'ادخل مقر الشركة', 'Select company HQ', 'select'), f('الشكل القانوني', 'Legal form', 'مساهمة مغلقة', 'Closed JSC', 'select')]
const mem2 = [f('صفة العضوية', 'Membership capacity', 'تنفذي', 'Executive', 'select'), f('طريقة التعيين', 'Appointment method', 'شخصية', 'Personal', 'select'), f('تاريخ البداية', 'Start date', 'اختر السنة', 'Select year', 'year')]
const endYear = f('تاريخ النهاية', 'End date', 'اختر السنة', 'Select year', 'year', { required: false })

export const guideForm: FormSection[] = [
  { title: { ar: 'المعلومات الرئيسية', en: 'Main information' }, rows: [
    [f('إرفاق صورة', 'Attach photo', 'ارفع الملف', 'Upload file', 'file'), f('الاسم', 'Name', 'ادخل الاسم', 'Enter name'), f('تاريخ الميلاد', 'Date of birth', 'dd /mm /yyyy', 'dd /mm /yyyy', 'date'), f('العمر', 'Age', 'ادخل العمر', 'Enter age', 'number')],
    [f('الجنسية', 'Nationality', 'اختار الجنسية', 'Select nationality', 'select')],
  ] },
  { title: { ar: 'المؤهلات العلمية', en: 'Qualifications' }, addMore: true, rows: [
    [f('الشهادة', 'Degree', 'ادخل الشهادة', 'Enter degree'), f('التخصص', 'Major', 'ادخل التخصص', 'Enter major'), f('الجهة المانحة', 'Issuer', 'ادخل الجهة المانحة', 'Enter issuer'), f('موقع الجهة المانحة', 'Issuer location', 'ادخل موقع الجهة المانحة', 'Select issuer location', 'select')],
    [f('تاريخ الحصول على الشهادة', 'Date obtained', 'dd /mm /yyyy', 'dd /mm /yyyy', 'date', { required: false })],
  ] },
  { title: { ar: 'المنصب الرئيسي الحالي', en: 'Current main position' }, rows: [pos] },
  { title: { ar: 'المناصب الحالية', en: 'Current positions' }, addMore: true, rows: [pos] },
  { title: { ar: 'المناصب السابقة', en: 'Previous positions' }, addMore: true, rows: [pos, [endYear]] },
  { title: { ar: 'العضويات الحالية', en: 'Current memberships' }, addMore: true, rows: [mem, mem2] },
  { title: { ar: 'العضويات السابقة', en: 'Previous memberships' }, addMore: true, rows: [mem, [...mem2, endYear]] },
  { title: { ar: 'الإنجازات', en: 'Achievements' }, addMore: true, rows: [[f('وصف', 'Description', 'اختر الوصف', 'Enter description', 'text', { required: false })]] },
  { title: { ar: 'بيانات الاتصال', en: 'Contact details' }, rows: [
    [f('رقم الجوال', 'Mobile number', 'ادخل رقم الجوال', 'Enter mobile number', 'text', { toggle: true }), f('حساب لينكدان', 'LinkedIn account', 'ادخل حساب لينكدان', 'Enter LinkedIn account', 'text', { toggle: true })],
    [f('البريد الإلكتروني', 'Email', 'ادخل البريد الإلكتروني', 'Enter email', 'text', { toggle: true }), f('حساب X', 'X account', 'ادخل حساب X', 'Enter X account', 'text', { toggle: true })],
  ] },
]

export const formText = {
  add: { ar: 'إضافة', en: 'Add' } as L,
  showOnSite: { ar: 'عرض في الموقع', en: 'Show on site' } as L,
  notice: { ar: 'لن يجري نشر بيانات الاتصال في الدليل للعموم ، وسيجري استخدامها داخلياً من قبل المنصة فقط في تقديم خدماتها للمشتركين في الدليل والأعضاء ، ومن ذلك التواصل في حال توفر فرص تعاون أو عضويات شاغرة في مجالس إدارة', en: 'Contact details will not be published in the public guide. They are used internally by the platform only to serve guide subscribers and members, including contacting you about collaboration opportunities or vacant board seats.' } as L,
  agree: { ar: 'أقر بموافقتي على نشر هذه البيانات في الدليل الخاص بالمنصة، مع تأكيدي على صحة البيانات الواردة في هذا النموذج', en: 'I agree to publish this information in the platform guide and confirm that the details in this form are correct' } as L,
  save: { ar: 'حفظ', en: 'Save' } as L,
  now: { ar: 'حتى الآن', en: 'Present' } as L,
}
