type L = { ar: string; en: string }

export const libraryPage = {
  title: { ar: 'المكتبة المعرفية', en: 'Knowledge Library' } as L,
  subtitle: { ar: 'اكتشف أدواتنا الذكية المصممة لمساعدة أعضاء مجالس الإدارة وأمنائها على إنجاز أعمالهم بكفاءة وجودة أعلى، مما يضمن تجربة إدارة أكثر سلاسة وفعالية', en: 'Discover our smart tools designed to help board members and secretaries get their work done with greater efficiency and quality, for a smoother and more effective management experience' } as L,
  view: { ar: 'عرض', en: 'View' } as L,
  more: { ar: 'عرض المزيد', en: 'View more' } as L,
  resources: { ar: 'الموارد', en: 'Resources' } as L,
}

export const libCategories: { id: string; icon: string; activeIcon?: string; name: L }[] = [
  { id: 'articles', icon: '/assets/lib/book.svg', activeIcon: '/assets/lib/book-white.svg', name: { ar: 'المقالات', en: 'Articles' } },
  { id: 'reports', icon: '/assets/lib/task-square.svg', name: { ar: 'التقارير', en: 'Reports' } },
  { id: 'systems', icon: '/assets/lib/box.svg', name: { ar: 'الأنظمة', en: 'Systems' } },
  { id: 'regulations', icon: '/assets/lib/bill.svg', name: { ar: 'اللوائح', en: 'Regulations' } },
  { id: 'rules', icon: '/assets/lib/clipboard.svg', name: { ar: 'القواعد', en: 'Rules' } },
  { id: 'forms', icon: '/assets/lib/3dcube.svg', name: { ar: 'النماذج', en: 'Forms' } },
  { id: 'guides', icon: '/assets/lib/task.svg', name: { ar: 'الأدلة', en: 'Guides' } },
]

export const libDoc = {
  title: { ar: 'رؤية حول مستقبل مجالس الإدارة في المملكة', en: 'A vision for the future of boards in the Kingdom' } as L,
  excerpt: { ar: 'تتضمن خطط الجهات الرسمية المختصة في المملكة تعزيز دور مجالس الإدارة في الشركات بأنواعها ، وكذلك المنظمات الأهلية والجهات الحكومية ، ومن ذلك التعزيز المستهدف تبرز مسألة الدور المسند......', en: 'Plans by the competent authorities in the Kingdom include strengthening the role of boards in all types of companies, as well as non-profits and government entities. Within this targeted strengthening, the question of the assigned role stands out......' } as L,
  date: '22/03/2025',
}

export const libFiles = [
  { name: 'commercial certificat.pdf', meta: '313 KB . 31 Aug, 2022' },
  { name: 'commercial certificat.pdf', meta: '313 KB . 31 Aug, 2022' },
  { name: 'commercial certificat.pdf', meta: '313 KB . 31 Aug, 2022' },
]
