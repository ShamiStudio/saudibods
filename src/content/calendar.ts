type L = { ar: string; en: string }

export type CalEvent = { id: string; day: string; month: L; title: L; desc: L; location: L; category: L; readMin: number; logo: string }

const base: Omit<CalEvent, 'id'> = {
  day: '13',
  month: { ar: 'مارس', en: 'March' },
  title: { ar: 'الملتقى الوطني لاستدامة المنشآت العائلية', en: 'National Forum for Family Business Sustainability' },
  desc: { ar: 'تطلق غرفة جدة بالتعاون مع المركز الوطني للمنشآت العائلیة الأربعاء المقبل، الملتقى الوطني الثالث لاستدامة المنشآت العائلیة', en: 'Jeddah Chamber, in cooperation with the National Center for Family Businesses, launches next Wednesday the third National Forum for Family Business Sustainability' },
  location: { ar: 'جدة - المملكة العربية السعودية', en: 'Jeddah - Saudi Arabia' },
  category: { ar: 'علوم الاقتصاد', en: 'Economics' },
  readMin: 5,
  logo: '/assets/event-ncfbs.webp',
}

export const calEvents: CalEvent[] = [
  { ...base, id: 'ncfbs-1' },
  { ...base, id: 'ncfbs-2' },
  { ...base, id: 'ncfbs-3' },
]

export const calendarPage = {
  title: { ar: 'التقويم', en: 'Calendar' } as L,
  subtitle: { ar: 'اكتشف أبرز الفعاليات القادمة، وكن على اطلاع دائم بأهم الأحداث والمناسبات القريبة منك', en: 'Discover the top upcoming events and stay informed about the most important happenings near you' } as L,
  goMore: { ar: 'الانتقال للمزيد', en: 'View details' } as L,
}

export const eventDetail = {
  time: { ar: '9:00 م - 9:15 ص - 15 دقيقة', en: '9:00 PM - 9:15 AM - 15 min' } as L,
  date: '2025 / 13 /3',
  link: { ar: 'رابط الحدث', en: 'Event link' } as L,
  lead: base.desc,
  body: [
    { ar: 'على أساس سنوي، ونمو عدد العملاء النشطين بمعدل 20.7%، إلى جانب استقرار متوسط عدد الطلبات الشهرية عند 4.4 طلب لكل عميل. كما ساعد ارتفاع متوسط نسبة العمولة للمجموعة من 13.5% في 2023 إلى 14.6% في 2024 في تعزيز الإيرادات، بالإضافة إلى ارتفاع متوسط قيمة الطلب إلى 61.7 ريال مقارنةً بـ 60.1 ريال في العام السابق، مدفوعًا بالاعتماد على العروض المجمّعة التي ساهمت في زيادة متوسط قيمة الفاتورة.', en: 'Active customers grew 20.7% year on year, with average monthly orders stable at 4.4 per customer. A higher group average commission rate, from 13.5% in 2023 to 14.6% in 2024, also lifted revenue, along with a higher average order value of SAR 61.7 versus SAR 60.1, driven by bundled offers.' },
    { lead: true, ar: 'أما على صعيد الإيرادات، فقد سجلت الشركة ارتفاعًا بنسبة 24.31% خلال العام الماضي، حيث بلغت 2.218 مليار ريال مقارنةً بـ 1.784 مليار ريال في 2023. وأرجعت “جاهز” هذا النمو إلى زيادة إجمالي الطلبات بنسبة 25.0%', en: 'Revenue rose 24.31% last year to SAR 2.218 billion versus SAR 1.784 billion in 2023, attributed to a 25.0% increase in total orders.' },
    { ar: 'وإلى جانب ذلك، شهدت إيرادات الإعلانات داخل المنصة نموًا بنسبة 20%، بينما سجلت إيرادات رسوم عمليات الدفع الإلكتروني ارتفاعًا ملحوظًا بلغ 39.6% على أساس سنوي، سواء داخل السوق السعودي أو الأسواق الخارجية التي تعمل بها “جاهز”.', en: 'In-app advertising revenue grew 20%, while e-payment fee revenue rose 39.6% year on year in Saudi Arabia and other markets.' },
  ] as (L & { lead?: boolean })[],
  gallery: ['/assets/news/slide1.webp', '/assets/news/slide2.webp', '/assets/news/slide3.webp'],
}
