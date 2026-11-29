type L = { ar: string; en: string }
const l = (ar: string, en: string): L => ({ ar, en })

export const mp = {
  title: l('اداء عضوية المجالس', 'Board Membership Performance'),
  sub: l('هنا تساعدك على الترشح لعضوية مجالس الادارة في الشركات المدرجة بالسوق المالية', 'Helping you run for board membership in companies listed on the financial market'),
  tabs: [l('الفرص المتاحة', 'Available opportunities'), l('ملفات الشركات', 'Company profiles'), l('سيرتي', 'My CV'), l('طلبات الترشيح', 'Nomination requests'), l('الأدلة والنماذج', 'Guides and forms')],
  filters: { market: l('السوق المالية', 'Financial market'), sector: l('القطاع', 'Sector'), company: l('الشركة', 'Company'), all: l('الكل', 'All') },
  markets: [l('الرئيسية', 'Main market'), l('نمو', 'Nomu')],
  sectors: [l('البنوك', 'Banks'), l('التأمين', 'Insurance'), l('الطاقة', 'Energy')],
  companies: [l('مصرف الراجحي', 'Al Rajhi Bank'), l('جرير', 'Jarir'), l('صافولا', 'Savola')],
  crumbs: [l('السوق الماليه', 'Financial market'), l('البنوك', 'Banks'), l('مصرف الراجحي', 'Al Rajhi Bank')],
  pdf: l('تصدير PDF', 'Export PDF'),
  more: l('عرض المزيد', 'View more'),
  landing: {
    notice: l('فضلاً... حدد الشركة لإستعراض الملف الخاص بها', 'Please select a company to view its profile'),
    companies: l('شركة', 'companies'),
    sectors: l('قطاع', 'sectors'),
    profileTitle: l('ملف متكامل لكل شركة:', 'A complete profile for every company:'),
    items: [l('البيانات العامة', 'General data'), l('حالة المجلس', 'Board status'), l('آليات الترشيح', 'Nomination mechanisms'), l('البيانات المالية', 'Financial data'), l('تاريخ المجلس', 'Board history'), l('الأداء المتوقع', 'Expected performance'), l('أبرز الملاك', 'Major shareholders'), l('أبرز الأحداث', 'Highlights'), l('تعويضات المجلس', 'Board compensation')],
  },
}

export type PanelId = 'nomination' | 'general' | 'financial' | 'board' | 'committees' | 'events' | 'performance' | 'compensation' | 'reports' | 'policies'

export const sidebar: { id: PanelId; icon: string; label: L }[] = [
  { id: 'nomination', icon: '/assets/mp/s-nomination.svg', label: l('بطاقة الترشح', 'Nomination card') },
  { id: 'general', icon: '/assets/mp/s-general.svg', label: l('البيانات العامة', 'Public data') },
  { id: 'financial', icon: '/assets/mp/s-financial.svg', label: l('البيانات المالية', 'Financial data') },
  { id: 'board', icon: '/assets/mp/s-board.svg', label: l('بطاقة المجلس', 'Council card') },
  { id: 'committees', icon: '/assets/mp/s-committees.svg', label: l('اللجان الحالية', 'Current committees') },
  { id: 'events', icon: '/assets/mp/s-events.svg', label: l('أبرز الأحداث', 'Highlights') },
  { id: 'performance', icon: '/assets/mp/s-performance.svg', label: l('أداء العضوية', 'Membership performance') },
  { id: 'compensation', icon: '/assets/mp/s-reports.svg', label: l('تعويضات المجلس', 'Council compensation') },
  { id: 'reports', icon: '/assets/mp/s-reports.svg', label: l('تقارير المجلس', 'Council reports') },
  { id: 'policies', icon: '/assets/mp/s-policies.svg', label: l('سياسات المجلس', 'Council policies') },
]

const member = l('عبدالله بن عواد الطريفي', 'Abdullah bin Awad Al-Tarifi')
const nonExec = l('غير تنفيذي', 'Non-executive')
const indep = l('مستقل', 'Independent')

export const panels = {
  nomination: {
    title: l('بطاقة الترشح:', 'Nomination card:'),
    facts: [
      [l('فترة الترشح :', 'Nomination period:'), l('قريباً / مفتوح / غير متاح', 'Soon / Open / Unavailable')],
      [l('تاريخ نهاية الفترة :', 'Period end date:'), l('14/11/2025', '14/11/2025')],
      [l('تاريخ بداية الفترة :', 'Period start date:'), l('01/01/2026', '01/01/2026')],
      [l('نهاية دورة المجلس الحالي:', 'Current board term ends:'), l('14/01/2026', '14/01/2026')],
    ],
    remind: l('ذكرني', 'Remind me'),
    mechTitle: l('آلية الترشح:', 'Nomination mechanism:'),
    receiveTitle: l('إستلام طلبات الترشح:', 'Receiving nomination requests:'),
    lorem: l('تطلق غرفة جدة بالتعاون مع المركز الوطني للمنشآت العائلية الأربعاء المقبل، الملتقى الوطني الثالث لاستدامة المنشآت العائلية، تطلق غرفة جدة بالتعاون مع المركز الوطني للمنشآت العائلية الأربعاء المقبل، الملتقى الوطني الثالث لاستدامة المنشآت العائلية تطلق غرفة جدة بالتعاون مع المركز الوطني للمنشآت العائلية الأربعاء المقبل', 'Jeddah Chamber, in cooperation with the National Center for Family Businesses, launches next Wednesday the third National Forum for Family Business Sustainability. Jeddah Chamber, in cooperation with the National Center for Family Businesses, launches next Wednesday the third National Forum.'),
    forms: l('النماذج اللازمة لطلب الترشح', 'Required nomination forms'),
    cv: l('نموذج السيرة الذاتية', 'CV template'),
  },
  general: {
    title: l('البيانات الأساسية:', 'Basic data:'),
    facts: [
      l('المقر الرئيسي : الرياض', 'Headquarters: Riyadh'), l('السوق المالية : الرئيسية', 'Market: Main'),
      l('تاريخ التأسيس : 1999/1/1م', 'Founded: 1/1/1999'), l('القطاع : البنوك', 'Sector: Banks'),
      l('رأس المال : 1,222,333,444', 'Capital: 1,222,333,444'), l('تاريخ الإدراج : 2003/1/1م', 'Listed: 1/1/2003'),
    ],
    activity: l('النشاط:', 'Activity:'),
    other: l('البيانات الأخرى:', 'Other data:'),
    strategy: l('إستراتيجية الشركة:', 'Company strategy:'),
    perf: l('أداء الشركة:', 'Company performance:'),
    file: l('ملف الاستراتيجية', 'Strategy file'),
  },
  financial: {
    title: l('البيانات المالية:', 'Financial data:'),
    stats: [l('إجمالي الإيرادات:', 'Total revenue:'), l('إجمالي الربح:', 'Gross profit:'), l('صافي الربح (الخسارة):', 'Net profit (loss):')],
    value: '1,111,222,33',
    chartTitle: l('التطور التاريخي لإجمالي الربح', 'Gross profit history'),
    chartNote: l('الأرقام بالمليار ريال', 'Figures in SAR billions'),
    bars: [112, 125, 145, 165, 185],
  },
  board: {
    current: l('مجلس الإدارة الحالي:', 'Current Board of Directors:'),
    previous: l('مجلس الإدارة السابق:', 'Previous Board of Directors:'),
    facts: [l('عدد الأعضاء: 8', 'Number of members: 8'), l('تاريخ نهاية الدورة: 14/11/2025', 'Course end date: 14/11/2025'), l('تاريخ بداية الدورة: 01/01/2026', 'Course start date: 01/01/2026')],
    rows: [[member, nonExec], [member, nonExec], [member, nonExec], [member, nonExec]],
    prev: [[member, nonExec], [member, nonExec], [member, indep]],
  },
  committees: [
    { icon: '/assets/mp/audit.svg', title: l('لجنه المراجعة:', 'Audit committee:'), rows: [[member, nonExec], [member, indep], [member, indep]] },
    { icon: '/assets/mp/rewards.svg', title: l('لجنه المكافئآت والترشيحات:', 'Remuneration & nominations committee:'), rows: [[member, nonExec], [member, indep], [member, indep]] },
    { icon: '/assets/mp/risk.svg', title: l('لجنه المخاطر:', 'Risk committee:'), rows: [[member, nonExec], [member, indep], [member, indep]] },
  ],
  events: [
    { icon: '/assets/mp/award.svg', title: l('أبرز الاستقالات:', 'Key resignations:'), rows: Array.from({ length: 5 }, () => [l('25/5/2025', '25/5/2025'), l('عبدالرحمن بن محمد العواد', 'Abdulrahman bin Mohammed Al-Awwad'), l('لأسباب خاصه', 'Personal reasons')]) },
    { icon: '/assets/mp/bookmark.svg', title: l('أحداث أخرى:', 'Other events:'), rows: Array.from({ length: 6 }, () => [l('25/5/2025', '25/5/2025'), l('رفع قضيه علي مجلس الاداره السابق', 'Lawsuit filed against the previous board')]) },
  ],
  performance: {
    title: l('عدد الإجتماعات:', 'Number of meetings:'),
    years: ['2025', '2024', '2023', '2022', '2021'],
    rows: [
      { name: l('مجلس الإدارة:', 'Board of directors:'), v: [5, 6, 5, 4, 4] },
      { name: l('لجنة المرجعة:', 'Audit committee:'), v: [5, 6, 5, 4, 4] },
      { name: l('لجنة الترشيحات والمكافئات:', 'Nominations & remuneration:'), v: [5, 6, 5, 4, 4] },
      { name: l('لجنة المخاطر:', 'Risk committee:'), v: [5, 6, 5, 4, 4] },
    ],
  },
  compensation: {
    title: l('المكافآت المحددة بالسياسة:', 'Remuneration set by the policy:'),
    history: l('لإستعراض البيانات التاريخية للمكافآت', 'View historical remuneration data'),
    lead: l('ونصت السياسة على أن تكون مكافأة أعضاء مجلس الإدارة ولجانه المنبثقة عنه وفق ما يلي:', 'The policy sets the remuneration of board members and its committees as follows:'),
    intro: l('تتكون مكافأة أعضاء مجلس الإدارة ولجانه المنبثقة عنه من مبلغ معين وبدل حضور عن الجلسات أو المصروفات، ', 'Board and committee remuneration consists of a fixed amount plus meeting attendance allowances or expenses, '),
    introStrong: l('وذلك على التفصيل التالي:', 'detailed as follows:'),
    items: [
      l('مكافأة سنوية تبلغ ( 300,000 ) ثلاثمئة ألف ريال لكل عضو من أعضاء مجلس الإدارة.', 'An annual remuneration of SAR 300,000 for each board member.'),
      l('مكافأة سنوية إضافية لرئيس مجلس الإدارة بالإضافة إلى المكافأة المقررة لأعضاء مجلس الإدارة تبلغ ( 250,000 ) مئتين وخمسون ألف ريال.', 'An additional annual remuneration of SAR 250,000 for the chairman, on top of the board member remuneration.'),
      l('مكافأة سنوية تبلغ ( 50,000 ) خمسون ألف ريال لكل عضو من أعضاء اللجان المنبثقة عن مجلس الإدارة.', 'An annual remuneration of SAR 50,000 for each committee member.'),
      l('بدل حضور جلسات يبلغ ( 3,000 ) ثلاثة آلاف ريال للجلسة لكل عضو سواء في مجلس الإدارة أو في لجانه المنبثقة عنه.', 'A meeting allowance of SAR 3,000 per session for each member of the board or its committees.'),
      l('تضاف البدلات والمزايا الأخرى مثل مصاريف السفر وخلافه حسب سياسة جرير.', 'Other allowances and benefits such as travel expenses are added per the company policy.'),
    ],
    policyTitle: l('سياسة مكافآت أعضاء المجلس واللجان:', 'Board and committee remuneration policy:'),
    policyText: [
      l('أعدت جرير "سياسة مكافآت أعضاء مجلس إدارة شركة جرير للتسويق ولجانه المنبثقة عنه والإدارة التنفيذية" إعمالاً لأحكام الفقرة ( 1) من المادة ( 58 ) من لائحة حوكمة الشركات المعدلة بقرار مجلس هيئة السوق المالية بتاريخ 25 / 06 / 1444 هـ الموافق 18 / 01 / 2023 م، وأقرتها الجمعية العامة للشركة بتاريخ 25 / 12 / 2017 م، وعُدّلت من قبل الجمعية العامة العادية للشركة بتاريخ 26 / 05 / 2021 م.', 'The company prepared its remuneration policy for the board, its committees and executive management under paragraph (1) of article (58) of the Corporate Governance Regulations, as amended by the CMA board on 18/01/2023. The general assembly approved it on 25/12/2017 and amended it on 26/05/2021.'),
      l('وروعي بالمكافآت الممنوحة لأعضاء مجلس الإدارة وكبار التنفيذيين مطابقتها للسياسة المعتمدة، كما تؤكد جرير على أنه لا يوجد أي انحراف جوهري عن هذه السياسة.', 'Remuneration granted to board members and senior executives complies with the approved policy, with no material deviation.'),
      l('المعايير العامة للمكافآت:', 'General remuneration criteria:'),
      l('1. انسجامها مع خطط جرير الاستراتيجية وأهدافها طويلة المدى وقصيرة المدى ونشاطاتها والقطاع الذي تعمل فيه والمهارة اللازمة لإدارتها، وحجم وطبيعة ودرجة المخاطر لدى جرير.', '1. Alignment with the company strategy, its long- and short-term goals, activities, sector, required skills, and the size, nature and degree of its risks.'),
      l('2. حث أعضاء مجلس الإدارة ولجانه والإدارة التنفيذية على إنجاح جرير وتنميتها على المدى الطويل، وربط الجزء المتغير من المكافآت بالأداء على المدى الطويل.', '2. Motivating the board, committees and executives toward long-term success, linking the variable part of remuneration to long-term performance.'),
    ],
    waiverTitle: l('حالات التنازل', 'Waivers'),
    waivers: [
      { year: '2025', text: l('تنازل أعضاء المجلس على كامل المكافآت، وذلك دعمًا منهم لإعادة الشركة في الفترة الصعبة الحالية.', 'Board members waived all remuneration to support the company during the current difficult period.') },
      { year: '2022', text: l('تنازل رئيس مجلس الإدارة وصدره عن مكافآته كاملة، وذلك دعمًا لإعادة الشركة.', 'The chairman waived his full remuneration to support the company.') },
    ],
  },
  reports: {
    title: l('تقرير المجلس السنوية:', 'Annual board reports:'),
    rows: ['2024', '2023', '2022'],
    name: l('تقرير مجلس الإدارة', 'Board of directors report'),
  },
  policies: {
    title: l('أبرز سياسات المجلس:', 'Key board policies:'),
    head: [l('إسم الوثيقة', 'Document name'), l('تاريخها', 'Date'), l('الإستعراض', 'View')],
    rows: [[l('لائحة عمل لجنة المراجعة', 'Audit committee charter'), '2017'], [l('سياسة معالجة تعارض المصالح', 'Conflict of interest policy'), '2022'], [l('لائحة عمل لجنة الترشيحات', 'Nominations committee charter'), '2022']] as [L, string][],
  },
}
