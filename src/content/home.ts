type L<T = string> = { ar: T; en: T }

export const hero = {
  title: { ar: 'مجالس سعودية', en: 'Saudi Councils' } as L,
  desc: {
    ar: 'منصة متخصصة موجهة لأعضاء وأمناء مجالس الإدارة في الشركات والمنظمات في المملكة، نطمح لأن تكون المساحة الأبرز لهم، نوفر من خلالها الوصول إلى المعرفة والأدوات والبيانات التي تساعدهم لنجاح أكبر.',
    en: 'A specialized platform aimed at members and secretaries of boards of directors in companies and organizations in the Kingdom. We aspire to be the most prominent space for them, through which we provide access to knowledge, tools and data that help them to achieve greater success.',
  } as L,
}

export const news = {
  tag: { ar: 'الأخبار', en: 'News' } as L,
  title: { ar: 'آخر الأخبار', en: 'Latest news' } as L,
  desc: {
    ar: 'ابقَ على اطلاع بأحدث الأخبار والفعاليات والمستجدات في المجال. استكشف أبرز الأحداث، الورش والدورات المصممة لإبقائك على دراية ومشاركة فعّالة.',
    en: 'Stay up to date with the latest news, events and developments in the field. Explore the top events, workshops and courses designed to keep you informed and engaged.',
  } as L,
  featuredBadge: { ar: 'اخر الأخبار', en: 'Latest news' } as L,
  featured: {
    title: { ar: '”جرير“ تدعو المساهمين لـ”عمومية” انتخاب أعضاء مجلس الإدارة', en: '“Jarir” invites shareholders to the general assembly to elect board members' } as L,
    excerpt: { ar: 'دعت شركة جرير للتسويق مساهميها لحضور إجتماع الجمعية العامة العادية (الإجتماع الأول)', en: 'Jarir Marketing Company invited its shareholders to attend the ordinary general assembly meeting (first meeting)' } as L,
    date: '2025-02-09',
    readTime: { ar: '5 دقائق قراءة', en: '5 min read' } as L,
  },
  items: [
    {
      title: { ar: '“صافولا” تفتح باب الترشح لعضوية مجلس الإدارة للدورة القادمة', en: '“Savola” opens nominations for board membership for the next term' },
      excerpt: { ar: 'أعلنت شركة المراكز العربية “سينومي سنترز” عن فتح باب الترشح لعضوية مجلس إدارتها للدورة المقبلة...', en: 'Arabian Centres “Cenomi Centers” announced the opening of nominations for its board of directors for the upcoming term...' },
      date: '2025-02-09',
    },
    {
      title: { ar: '“باعظيم” التجارية تعتزم توزيع 11.1 مليون ريال أرباح نقدية', en: '“Baazeem” Trading plans to distribute SAR 11.1 million in cash dividends' },
      excerpt: { ar: 'أوصى مجلس إدارة شركة باعظيم التجارية بتوزيع أرباح نقدية على المساهمين عن فترة النصف الثاني...', en: 'The board of Baazeem Trading Company recommended distributing cash dividends to shareholders for the second half...' },
      date: '2025-02-09',
    },
    {
      title: { ar: '“بن داوود القابضة” تدعو للتصويت على انتخاب أعضاء مجلس الإدارة', en: '“BinDawood Holding” calls for a vote to elect board members' },
      excerpt: { ar: 'دعا مجلس إدارة شركة بن داود القابضة مساهمي الشركة إلى حضور اجتماع الجمعية العامة العادية (الاجتماع الأول)...', en: 'The board of BinDawood Holding invited shareholders to attend the ordinary general assembly meeting (first meeting)...' },
      date: '2025-02-09',
    },
  ] as { title: L; excerpt: L; date: string }[],
}

const ev = {
  day: '13',
  month: { ar: 'مارس', en: 'March' } as L,
  time: { ar: '5 مساءاً', en: '5 PM' } as L,
  location: { ar: 'جدة - المملكة العربية السعودية', en: 'Jeddah - Saudi Arabia' } as L,
  title: { ar: 'الملتقى الوطني لاستدامة المنشآت العائلية', en: 'National Forum for Family Business Sustainability' } as L,
  desc: {
    ar: 'تطلق غرفة جدة بالتعاون مع المركز الوطني للمنشآت العائلیة الأربعاء المقبل، الملتقى الوطني الثالث لاستدامة المنشآت العائلیة',
    en: 'Jeddah Chamber, in cooperation with the National Center for Family Businesses, launches next Wednesday the third National Forum for Family Business Sustainability',
  } as L,
  image: '/assets/event-ncfbs.webp',
}

export const events = {
  tag: { ar: 'التقويم', en: 'Calendar' } as L,
  title: { ar: 'أبرز الفعاليات القادمة', en: 'Upcoming events' } as L,
  items: [ev, ev, ev, ev, ev, ev],
}

export const about = {
  tag: { ar: 'عن المنصة', en: 'About the platform' } as L,
  title: { ar: 'مجالس سعودية .. المنصة المتخصصة في المملكة', en: 'Saudi Councils .. the specialized platform in the Kingdom' } as L,
  desc: {
    ar: 'منصة متكاملة .. تتيح لأعضاء مجالس الإدارة وأمنائها الوصول إلى مصادر المعرفة والأدوات والبيانات اللازمة لتفاعل أفضل مع مسؤولياتهم تجاه مجالس الإدارة.',
    en: 'An integrated platform that gives board members and secretaries access to the knowledge, tools and data they need to better engage with their responsibilities towards their boards.',
  } as L,
  features: [
    { icon: '/assets/icon-computer.svg', title: { ar: 'أدوات ذكية', en: 'Smart tools' }, desc: { ar: 'تقنيات ذكية تعزز التفاعل، وتحفز الإنجازات وتحقيق الأهداف.', en: 'Smart technologies enhance interaction, stimulate achievements and goal attainment.' } },
    { icon: '/assets/icon-money.svg', title: { ar: 'معلومات دقيقة ومحدثة', en: 'Accurate and up-to-date information' }, desc: { ar: 'نبقيك على دراية بالمستجدات من مصادرها الموثوقة، تساعدك في قراراتك بشكل أفضل.', en: 'We keep you informed of the latest developments from reliable sources, helping you make better decisions.' } },
    { icon: '/assets/icon-business.svg', title: { ar: 'تصفح سلس ووصول فوري', en: 'Smooth browsing and instant access' }, desc: { ar: 'واجهة ذكية تضمن لك تجربة سهلة وسريعة، وتنقل سلس بين أنواع المحتوى المختلفة.', en: 'A smart interface that ensures an easy and fast experience, and smooth navigation between different types of content.' } },
  ] as { icon: string; title: L; desc: L }[],
}

export const data = {
  tag: { ar: 'لوحة البيانات', en: 'Dashboard' } as L,
  title: { ar: 'بيانات موثوقة لواقع مجالس الإدارات في المملكة', en: 'Reliable data on the reality of boards in the Kingdom' } as L,
  desc: {
    ar: 'إحصاءات دقيقة تعكس واقع أعضاء مجالس الإدارة في الشركات المدرجة بالسعودية، بما في ذلك خلفياتهم، أداؤهم، ومزاياهم المالية.',
    en: 'Accurate statistics reflecting the reality of board members in Saudi listed companies, including their backgrounds, performance and financial benefits.',
  } as L,
  badge1: { ar: 'مؤشرات أداء دقيقة', en: 'Accurate performance indicators' } as L,
  badge2: { ar: 'تحليل شامل', en: 'Comprehensive analysis' } as L,
}

export const library = {
  tag: { ar: 'المكتبة', en: 'Library' } as L,
  title: { ar: 'مرجعك الشامل لتعزيز الحوكمة واتخاذ القرارات بثقة', en: 'Your comprehensive reference for stronger governance and confident decisions' } as L,
  subtitle: { ar: 'أبرز الأنظمة واللوائح:', en: 'Key systems and regulations:' } as L,
  items: [
    { icon: '/assets/lib-book.svg', title: { ar: 'المقالات', en: 'Articles' }, desc: { ar: 'نستكتب المهتمين لأبرز المقالات التي تناقش قضايا الحوكمة ومجالس الإدارة.', en: 'We commission interested writers for the most prominent articles that discuss governance and board issues.' } },
    { icon: '/assets/lib-task-square.svg', title: { ar: 'التقارير', en: 'Reports' }, desc: { ar: 'نقوم بإعداد ونشر التقارير التي تتناول قضايا مجالس الإدارة ودورها الأساسي.', en: 'We prepare and publish reports that address board issues and their essential role.' } },
    { icon: '/assets/lib-box.svg', title: { ar: 'الأنظمة', en: 'Systems' }, desc: { ar: 'نوفر مكتبة للأنظمة الحاكمة لدور ومسؤوليات مجالس الإدارة ومسؤوليات أعضائها.', en: 'A library of the systems governing the role and responsibilities of boards and their members.' } },
    { icon: '/assets/lib-bill.svg', title: { ar: 'اللوائح', en: 'Regulations' }, desc: { ar: 'نوفر مكتبة لأهم اللوائح ذات العلاقة بممارسة أعضاء مجالس الإدارة لمهامهم.', en: 'A library of the most important regulations related to board members performing their duties.' } },
    { icon: '/assets/lib-clipboard.svg', title: { ar: 'القواعد', en: 'Rules' }, desc: { ar: 'نستعرض أبرز القواعد المنظمة لتفاصيل ممارسة أعضاء مجالس الإدارة لأدوارهم ومسؤولياتهم.', en: 'We review the key rules governing how board members exercise their roles and responsibilities.' } },
    { icon: '/assets/lib-task.svg', title: { ar: 'الأدلة', en: 'Guides' }, desc: { ar: 'تتضمن المكتبة العديد من الأدلة الاسترشادية الخاصة بالإجراءات والتفاصيل العملية ذات العلاقة.', en: 'The library includes several guides to procedures and related practical details.' } },
    { icon: '/assets/lib-3dcube.svg', title: { ar: 'النماذج', en: 'Forms' }, desc: { ar: 'نوفر أهم نماذج الأعمال المعتادة في المملكة لعدد من المهام والإجراءات.', en: 'We provide the most common business forms in the Kingdom for a number of tasks and procedures.' } },
  ] as { icon: string; title: L; desc: L }[],
}

export const guide = {
  tag: { ar: 'الدليل', en: 'The guide' } as L,
  title: { ar: 'شخصيات تدير كبرى الشركات والمنظمات', en: 'Figures leading the largest companies and organizations' } as L,
  desc: {
    ar: 'دليل شامل لعدد كبير من أعضاء مجالس الإدارة في الشركات والمنظمات السعودية ، نعرض من خلاله ملامح السير الذاتية لهم والعضويات التي يشغلونها.',
    en: 'A comprehensive guide to a large number of board members in Saudi companies and organizations, showing highlights of their résumés and the memberships they hold.',
  } as L,
  cards: [
    { icon: '/assets/icon-medal-star.svg', title: { ar: 'مجالات مختلفة', en: 'Different fields' }, desc: { ar: 'إستكشف المسيرة المهنية والإنجازات لأعضاء المجالس في مختلف القطاعات، وتعرّف على تأثير أبرز الشخصيات في مجالات متنوعة ودورهم المحوري في صناعة القرار.', en: 'Explore the careers and achievements of board members across various sectors, and learn about the influence of prominent figures in diverse fields and their pivotal role in decision-making.' } },
    { icon: '/assets/icon-support.svg', title: { ar: 'تحديث مستمر', en: 'Continuous updates' }, desc: { ar: 'نحرص على تحديث البيانات بشكل مستمر، وفقًا لما يتوفر من معلومات.', en: 'We strive to continuously update the data, based on available information.' } },
  ] as { icon: string; title: L; desc: L }[],
}

export const tools = {
  tag: { ar: 'الأدوات والحلول', en: 'Tools and solutions' } as L,
  title: { ar: 'أدوات ذكية مساعدة ومبتكرة', en: 'Smart, innovative assistive tools' } as L,
  desc: {
    ar: 'توفر المنصة أدوات ذكية تهدف إلى مساعدة أعضاء مجالس الإدارة وأمنائها لإنجاز أعمالهم بشكل أكثر كفاءة وجودة.',
    en: 'The platform provides smart tools that help board members and secretaries get their work done with greater efficiency and quality.',
  } as L,
  cards: [
    { icon: '/assets/icon-computer-2.svg', title: { ar: 'المساعد الذكي', en: 'Smart assistant' }, desc: { ar: 'أداة توفر لأعضاء مجلس الإدارة وصولًا سريعًا إلى معلومات الحوكمة، مع اقتراحات واستشارات تدعم القرارات الإدارية.', en: 'A tool that provides board members with quick access to governance information, along with suggestions and advice that support management decisions.' } },
    { icon: 'design-tool', title: { ar: 'الأمين الذكي', en: 'The smart secretary' }, desc: { ar: 'حل مبتكر يساعد أمناء مجالس الإدارة في تنظيم أعمالهم بكفاءة، مع أدوات تدعم الدقة والشفافية في إدارة الاجتماعات والقرارات.', en: 'An innovative solution that helps board secretaries organize their work efficiently, with tools that support accuracy and transparency in managing meetings and decisions.' } },
    { icon: '/assets/icon-business-2.svg', title: { ar: 'فرص العضوية', en: 'Membership opportunities' }, desc: { ar: 'منصة تتيح لأعضاء مجالس الإدارة استكشاف فرص الانضمام في مجالس جديدة، مع تحليلات شاملة حول الشركات لدعم اتخاذ القرار المناسب.', en: 'A platform that allows board members to explore opportunities to join new boards, with comprehensive company analytics to support appropriate decision-making.' } },
  ] as { icon: string; title: L; desc: L }[],
}

export const plans = {
  tag: { ar: 'باقات الإشتراك', en: 'Subscription packages' } as L,
  title: { ar: 'باقات الإشتراك', en: 'Subscription packages' } as L,
  desc: {
    ar: 'يتوفر الاشتراك بباقات مختلفة ، مصممة لتلبي الاحتياجات المختلفة وتوفر التجربة الأفضل لزوارنا الكرام.',
    en: 'Subscriptions come in different packages, designed to meet different needs and provide the best experience for our visitors.',
  } as L,
  m6: { ar: '6 شهراً', en: '6 months' } as L,
  m12: { ar: '12 شهراً', en: '12 months' } as L,
  includesTitle: { ar: 'ما الذي تتضمنه', en: 'What is included in' } as L,
  features: [
    { ar: 'تصفح محدود', en: 'Limited browsing' },
    { ar: 'إضافة / تحديث الملف الشخصي', en: 'Add / update profile' },
    { ar: 'لوحة بيانات', en: 'Data dashboard' },
    { ar: 'أدوات ذكية', en: 'Smart tools' },
    { ar: '6 حسابات فرعية', en: '6 sub-accounts' },
  ] as L[],
  items: [
    { id: 'basic', name: { ar: 'الباقة الأساسية', en: 'Basic package' }, price6: null, price12: null, free: { ar: 'مجاناً', en: 'Free' } },
    { id: 'business', name: { ar: 'باقة الأعمال', en: 'Business package' }, price6: 8000, price12: 8000, badge: { ar: 'الأكثر مبيعاً', en: 'Best seller' } },
    { id: 'individual', name: { ar: 'الباقة الفردية', en: 'Individual package' }, price6: 6000, price12: 6000 },
  ] as { id: string; name: L; price6: number | null; price12: number | null; free?: L; badge?: L }[],
  subscribe: { ar: 'اشترك الان', en: 'Subscribe now' } as L,
}
