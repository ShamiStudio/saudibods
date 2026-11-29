type L = { ar: string; en: string }

export type NewsItem = {
  id: string
  title: L
  excerpt: L
  date: string
  readMin: number
  image: string
  /** css for the <img> when the design crops it */
  imgStyle?: Record<string, string>
  imgBg?: string
}

export const newsSlides: NewsItem[] = [
  { id: 'cenomi-nominations', image: '/assets/news/slide1.webp', imgStyle: { objectPosition: 'right center' }, date: '2025-03-13', readMin: 8,
    title: { ar: '“سينومي سنترز” تفتح الترشح لعضوية مجلس الإدارة للدورة القادمة', en: '“Cenomi Centers” opens board nominations for the next term' },
    excerpt: { ar: 'أعلنت شركة المراكز العربية “سينومي سنترز” عن فتح باب الترشح لعضوية مجلس إدارتها للدورة المقبلة...', en: 'Arabian Centres “Cenomi Centers” announced the opening of nominations for its board for the upcoming term...' } },
  { id: 'niceone-profit', image: '/assets/news/slide2.webp', date: '2025-02-09', readMin: 5,
    title: { ar: 'إيرادات مليار ريال - قفزة بنحو 120% في صافي أرباح “نايس ون” العام الماضي', en: 'SAR 1 billion revenue: “Nice One” net profit jumps about 120% last year' },
    excerpt: { ar: 'شهدت شركة “نايس ون بيوتي” للتسويق الإلكتروني قفزة في صافي الربح خلال العام الماضي 2024...', en: '“Nice One Beauty” e-marketing company saw a jump in net profit during 2024...' } },
  { id: 'extra-dividends', image: '/assets/news/slide3.webp', imgStyle: { objectPosition: 'right bottom' }, date: '2025-02-09', readMin: 5,
    title: { ar: '“اكسترا” توزع 240 مليون ريال أرباحا نقدية عن النصف الثاني من 2024', en: '“eXtra” distributes SAR 240 million in cash dividends for H2 2024' },
    excerpt: { ar: 'قرر مجلس إدارة الشركة المتحدة للإلكترونيات (إكسترا) توزيع أرباح نقدية على مساهمي الشركة...', en: 'The board of United Electronics Company (eXtra) decided to distribute cash dividends to shareholders...' } },
]

export const newsList: NewsItem[] = [
  { id: 'sasco', image: '/assets/news/sasco.webp', date: '2025-02-09', readMin: 5,
    title: { ar: '“ساسكو” تحصل على تجديد شهادة التأهيل لإدارة محطات الوقود', en: '“SASCO” renews its qualification certificate for managing fuel stations' },
    excerpt: { ar: 'تسلمت الشركة السعودية لخدمات السيارات والمعدات (ساسكو) اليوم التجديد الخاص بشهادة تأهيلها لإدارة...', en: 'Saudi Automotive Services Company (SASCO) received today the renewal of its qualification certificate to manage...' } },
  { id: 'aldrees', image: '/assets/news/aldrees.webp', date: '2025-02-12', readMin: 5,
    title: { ar: '27 فبراير الجاري.. “الدريس” تدعو المساهمين للجمعية العامة العادية', en: 'Feb 27: “Aldrees” invites shareholders to the ordinary general assembly' },
    excerpt: { ar: 'أعلن مجلس إدارة شركة الدريس للخدمات البترولية والنقليات (الدريس) عن دعوة مساهمي الشركة لحضور اجتماع....', en: 'The board of Aldrees Petroleum and Transport Services invited shareholders to attend a meeting...' } },
  { id: 'extra', image: '/assets/news/extra.webp', imgStyle: { position: 'absolute', width: '141.15%', height: '128.69%', left: '-25.56%', top: '-2.03%', maxWidth: 'none', objectFit: 'fill' }, date: '2025-02-20', readMin: 5,
    title: { ar: '“اكسترا” توزع 240 مليون ريال أرباحا نقدية عن النصف الثاني من 2024', en: '“eXtra” distributes SAR 240 million in cash dividends for H2 2024' },
    excerpt: { ar: 'قرر مجلس إدارة الشركة المتحدة للإلكترونيات (إكسترا) توزيع أرباح نقدية على مساهمي الشركة...', en: 'The board of United Electronics Company (eXtra) decided to distribute cash dividends to shareholders...' } },
  { id: 'niceone', image: '/assets/news/niceone.webp', imgStyle: { position: 'absolute', width: '127.34%', height: '148.87%', left: '-14.49%', top: '-28.21%', maxWidth: 'none', objectFit: 'fill' }, date: '2025-02-09', readMin: 5,
    title: { ar: 'إيرادات مليار ريال - قفزة بنحو 120% في صافي أرباح “نايس ون” العام الماضي', en: 'SAR 1 billion revenue: “Nice One” net profit jumps about 120% last year' },
    excerpt: { ar: 'شهدت شركة “نايس ون بيوتي” للتسويق الإلكتروني قفزة في صافي الربح خلال العام الماضي 2024...', en: '“Nice One Beauty” e-marketing company saw a jump in net profit during 2024...' } },
  { id: 'bindawood', image: '/assets/news/bindawood.webp', imgBg: '#0d47a1', imgStyle: { width: '291.75px', height: '180px', borderRadius: '6px', margin: 'auto', position: 'absolute', inset: '0' }, date: '2025-02-12', readMin: 5,
    title: { ar: '280.2 مليون ريال أرباح بن داوود القابضة خلال 2024', en: 'BinDawood Holding posts SAR 280.2 million profit in 2024' },
    excerpt: { ar: 'كشفت شركة بن داوود القابضة عن تحقيقها نموا في إيراداتها عن العام الماضي 2024، بنسبة 1.33% وكذلك...', en: 'BinDawood Holding reported 1.33% revenue growth for 2024, as well as...' } },
  { id: 'cenomi', image: '/assets/news/cenomi.webp', imgBg: '#2b1a52', imgStyle: { position: 'absolute', width: '103.98%', height: '126.41%', left: '0', top: '-12.75%', maxWidth: 'none', objectFit: 'fill' }, date: '2025-02-20', readMin: 5,
    title: { ar: '“سينومي سنترز” تتسلم 200 مليون ريال قيمة بيع مركز صحارى بلازا بالرياض', en: '“Cenomi Centers” receives SAR 200 million for the sale of Sahara Plaza in Riyadh' },
    excerpt: { ar: 'قالت شركة المراكز العربية “سينومي سنترز”، إنها تسلمت الشيك النقدي الخاص بقيمة صفقة بيع...', en: 'Arabian Centres “Cenomi Centers” said it received the cash cheque for the sale deal...' } },
]

export const newsDetail = {
  title: { ar: 'نمو أرباح جاهز الدولية 49.9% العام الماضي!', en: 'Jahez International profit grows 49.9% last year!' } as L,
  today: { ar: 'اليوم', en: 'Today' } as L,
  top: { ar: 'ابرز خبر', en: 'Top story' } as L,
  tags: [
    { ar: 'نزول اقتصادي', en: 'Downturn' }, { ar: 'تضخم', en: 'Inflation' }, { ar: 'اموال', en: 'Money' }, { ar: 'اقتصاد', en: 'Economy' },
  ] as L[],
  introTitle: { ar: 'مقدمة', en: 'Introduction' } as L,
  body: [
    { lead: true, ar: 'أعلنت شركة جاهز الدولية لتقنية نظم المعلومات عن تحقيق نمو ملحوظ في صافي الربح خلال العام الماضي، حيث ارتفع بنسبة 49.98% ليصل إلى 187.98 مليون ريال سعودي، مقارنةً بـ 125.34 مليون ريال في عام 2023.', en: 'Jahez International Company for Information Systems Technology reported notable net profit growth last year, up 49.98% to SAR 187.98 million compared with SAR 125.34 million in 2023.' },
    { ar: 'وأوضحت الشركة في بيان نُشر على موقع “تداول” أن هذا النمو القوي في الأرباح يعود إلى عدة عوامل رئيسية، من أبرزها تحسن نسب العمولة، ورفع كفاءة العروض الترويجية، وتعزيز استراتيجيات التسويق، مما أدى إلى خفض التكاليف التسويقية بشكل كبير. بالإضافة إلى ذلك، ساهمت إجراءات تحسين عمليات التوصيل وتقليل النفقات التشغيلية في تعزيز الأداء المالي للشركة.', en: 'In a statement on Tadawul, the company said the strong growth came from several key factors, including improved commission rates, more efficient promotions and stronger marketing strategies, which cut marketing costs significantly. Delivery improvements and lower operating expenses also strengthened its financial performance.' },
    { ar: 'على أساس سنوي، ونمو عدد العملاء النشطين بمعدل 20.7%، إلى جانب استقرار متوسط عدد الطلبات الشهرية عند 4.4 طلب لكل عميل. كما ساعد ارتفاع متوسط نسبة العمولة للمجموعة من 13.5% في 2023 إلى 14.6% في 2024 في تعزيز الإيرادات، بالإضافة إلى ارتفاع متوسط قيمة الطلب إلى 61.7 ريال مقارنةً بـ 60.1 ريال في العام السابق، مدفوعًا بالاعتماد على العروض المجمّعة التي ساهمت في زيادة متوسط قيمة الفاتورة.', en: 'Active customers grew 20.7% year on year, with average monthly orders stable at 4.4 per customer. A higher group average commission rate, from 13.5% in 2023 to 14.6% in 2024, also lifted revenue, along with a higher average order value of SAR 61.7 versus SAR 60.1, driven by bundled offers.' },
    { lead: true, ar: 'أما على صعيد الإيرادات، فقد سجلت الشركة ارتفاعًا بنسبة 24.31% خلال العام الماضي، حيث بلغت 2.218 مليار ريال مقارنةً بـ 1.784 مليار ريال في 2023. وأرجعت “جاهز” هذا النمو إلى زيادة إجمالي الطلبات بنسبة 25.0%', en: 'Revenue rose 24.31% last year to SAR 2.218 billion versus SAR 1.784 billion in 2023, which Jahez attributed to a 25.0% increase in total orders.' },
    { ar: 'وإلى جانب ذلك، شهدت إيرادات الإعلانات داخل المنصة نموًا بنسبة 20%، بينما سجلت إيرادات رسوم عمليات الدفع الإلكتروني ارتفاعًا ملحوظًا بلغ 39.6% على أساس سنوي، سواء داخل السوق السعودي أو الأسواق الخارجية التي تعمل بها “جاهز”. كما حققت الإيرادات الأخرى من الشركات التابعة للمجموعة، مثل “سول”، و”كو”، و”أعمال مرن”، ومنصة “بلو”، نموًا استثنائيًا، حيث قفزت بنسبة 227.7%، مما يعكس التوسع القوي لأنشطة الشركة وتنويع مصادر دخلها', en: 'In-app advertising revenue grew 20%, while e-payment fee revenue rose 39.6% year on year in Saudi Arabia and other markets. Other revenue from group companies such as Sol, Ko, Marn and the Blu platform jumped 227.7%, reflecting strong expansion and diversified income.' },
  ] as (L & { lead?: boolean })[],
  relatedTitle: { ar: 'شخصيات ذات صلة', en: 'Related figures' } as L,
  breadcrumbParent: { ar: 'اخر الاخبار', en: 'Latest news' } as L,
}
