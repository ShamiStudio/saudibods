type L = { ar: string; en: string }
export type Person = { id: string; name: L; role: L; image: string; imgStyle?: Record<string, string> }

export const people: Person[] = [
  { id: 'yousef', image: '/assets/people/yousef.webp', imgStyle: { position: 'absolute', width: '101.24%', height: '118.3%', left: '-0.62%', top: '-9.02%', maxWidth: 'none', objectFit: 'fill' },
    name: { ar: 'يوسف عبدالغني الخريجي', en: 'Yousef Abdulghani Al-Khuraiji' }, role: { ar: 'المدير التنفيذي في شركة الأندلس التعليمية', en: 'CEO, Al Andalus Educational Company' } },
  { id: 'alwaleed', image: '/assets/people/alwaleed.webp', imgStyle: { position: 'absolute', width: '143.57%', height: '112.13%', left: '-4.64%', top: '0', maxWidth: 'none', objectFit: 'fill' },
    name: { ar: 'الوليد بن عبدالرزاق الدريعان', en: 'Alwaleed Abdulrazzaq Al-Dryaan' }, role: { ar: 'العضو المنتدب والرئيس التنفيذي في شركة الخليج للتدريب والتعليم', en: 'Managing Director & CEO, Al Khaleej Training and Education' } },
  { id: 'jameel', image: '/assets/people/jameel.webp', imgStyle: { objectFit: 'contain' },
    name: { ar: 'جميل عبدالله الملحم', en: 'Jameel Abdullah Al-Molhem' }, role: { ar: 'عضو مجلس الإدارة، ورئيس لجنة الترشيحات والمكافآت(مستقل)', en: 'Board member and Chair of the Nominations & Remuneration Committee (independent)' } },
  { id: 'wajdi', image: '/assets/people/wajdi.webp',
    name: { ar: 'وجدي بن محمد الغبان', en: 'Wajdi Mohammed Al-Ghabban' }, role: { ar: 'الرئيس التنفيذي في شركة الخطوط السعودية للتموين', en: 'CEO, Saudi Airlines Catering' } },
]
