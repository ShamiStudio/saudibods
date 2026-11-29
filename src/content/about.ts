type L = { ar: string; en: string }

export const aboutPage = {
  heroTitle: { ar: 'عن المنصة', en: 'About the platform' } as L,
  introTitle: { ar: 'مجالــــــس سعوديــــــة', en: 'Saudi Councils' } as L,
  introParas: [
    {
      ar: 'إحدى منتجات مجموعة كليم العربية، وهي منصة متخصصة موجهة لأعضاء وأمناء مجالس الإدارة في الشركات والمنظمات في المملكة، نطمح لأن تكون المساحة الأبرز لهم ، نوفر من خلالها الوصول إلى المعرفة والأدوات والبيانات التي تساعدهم لنجــاح أكــبر.',
      en: 'One of the products of Kaleem Arabia Group, a specialized platform for board members and secretaries of companies and organizations in the Kingdom. We aspire to be their most prominent space, giving them access to the knowledge, tools and data that help them achieve greater success.',
    },
    {
      ar: 'وتتيح المنصة لأعضاء مجالس الإدارة وأمنائها الوصول إلى مصادر المعرفة والأدوات والبيانات اللازمة لتفاعل أفضل مع مسؤولياتهم تجاه مجالس الإدارة، وذلك بالاستفادة من المكتبة الخاصة بالوثائق والتشريعات الخاصة ، وكذلك بيانات موثوقة ومحدثة عن مجالس إدارات الشركات المدرجة ، وغيرها من مصادر المعرفة.',
      en: 'The platform gives board members and secretaries access to the knowledge, tools and data they need to better engage with their responsibilities, through a library of relevant documents and legislation, reliable and up-to-date data on the boards of listed companies, and other knowledge sources.',
    },
  ] as L[],
  platformTitle: { ar: 'مجالس سعودية .. المنصة المتخصصة في المملكة', en: 'Saudi Councils .. the specialized platform in the Kingdom' } as L,
  platformDesc: {
    ar: 'منصة متكاملة .. تتيح لأعضاء مجالس الإدارة وأمنائها الوصول إلى مصادر المعرفة والأدوات والبيانات اللازمة لتفاعل أفضل مع مسؤولياتهم تجاه مجالس الإدارة.',
    en: 'An integrated platform that gives board members and secretaries access to the knowledge, tools and data they need to better engage with their responsibilities towards their boards.',
  } as L,
  features: [
    { title: { ar: 'أدوات ذكية', en: 'Smart tools' }, desc: { ar: 'تقنيات ذكية تعزز التفاعل ، صُممت لتعزيز التفاعل وتسهيل المتابعة وتحقيق الإنجازات، سواء في إدارة اهتماماتك أو الوصول لأهدافك داخل المجالس بكل فاعلية وسلاسة.', en: 'Smart technologies designed to boost engagement, simplify follow-up and drive achievement, whether managing your interests or reaching your goals within boards, effectively and smoothly.' } },
    { title: { ar: 'معلومات دقيقة ومحدثة', en: 'Accurate and up-to-date information' }, desc: { ar: 'نبقيك على اطلاع دائم بأحدث المستجدات من مصادر موثوقة وموثقة، لنمنحك رؤية واضحة ومعرفة دقيقة تعزز من جودة قراراتك المهنية أو المجتمعية، وتدعم مشاركتك في النقاشات بثقة ووعي.', en: 'We keep you informed of the latest developments from reliable, documented sources, giving you a clear view and accurate knowledge that improve your decisions and support your participation in discussions with confidence.' } },
    { title: { ar: 'تصفح سلس ووصول فوري', en: 'Smooth browsing and instant access' }, desc: { ar: 'صممنا واجهة استخدام ذكية وسهلة تتيح لك الوصول الفوري إلى مختلف أنواع المحتوى دون تعقيد، مما يوفر تجربة مريحة وسلسة تساعدك على التركيز على ما يهمك دون تشتت أو تأخير.', en: 'A smart, easy interface gives you instant access to all kinds of content without complexity, providing a comfortable experience that keeps you focused on what matters.' } },
  ] as { title: L; desc: L }[],
  visionTitle: { ar: 'الرؤيــــــــــة', en: 'Vision' } as L,
  vision: {
    ar: 'أن تكون مجالس سعودية المرجع الرقمي الأول لأعضاء وأمناء مجالس الإدارة في المملكة، من خلال بيئة معرفية متخصصة تمكّنهم من أداء أدوارهم بكفاءة واحترافية، وتدعم ممارسات الحوكمة الفعالة في مؤسساتهم.',
    en: 'For Saudi Councils to be the leading digital reference for board members and secretaries in the Kingdom, through a specialized knowledge environment that enables them to perform their roles efficiently and professionally and supports effective governance practices in their organizations.',
  } as L,
  goalsTitle: { ar: 'الأهـــــــــداف', en: 'Goals' } as L,
  goals: [
    { ar: 'تعزيز الوصول إلى المعرفة المتخصصة.', en: 'Enhance access to specialized knowledge.' },
    { ar: 'دعم ثقافة الحوكمة واستدامــــة الأداء .', en: 'Support a culture of governance and sustainable performance.' },
    { ar: 'تمكين التفاعــل المهنـي والمعلوماتـي.', en: 'Enable professional and informational engagement.' },
  ] as L[],
  groupTitle: { ar: 'مجموعة كليــــــــم العربيــــــــة', en: 'Kaleem Arabia Group' } as L,
  groupDesc: {
    ar: 'مجموعة مشاريع تعنى بتطوير ونشر المحتوى العربي المتخصص عبر منصات متخصصة... ساعين إلى أن نكون مصدر إلهام ومعرفة ،  وتجمعاً للشرائح المستهدفة .. تأسست تفاعلاً مع الاهتمام المتزايد بالمحتوى المتخصص في المملكة بمجالاته المختلفة .. متفائلون بدور بارز لنا على هذه الساحة.',
    en: 'A group of projects dedicated to developing and publishing specialized Arabic content through dedicated platforms, striving to be a source of inspiration and knowledge and a hub for our target audiences. It was founded in response to the growing interest in specialized content in the Kingdom, and we are optimistic about our prominent role in this field.',
  } as L,
  joinTitle: { ar: 'نرحب دوماً باستفساراتكم وتواصلكم', en: 'We always welcome your inquiries' } as L,
  contactUs: { ar: 'تواصل معنا', en: 'Contact us' } as L,
}
