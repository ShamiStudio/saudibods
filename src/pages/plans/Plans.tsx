import { useLang } from '../../i18n/LanguageContext'
import PageHero from '../../components/PageHero'
import InquirySection from '../../components/InquirySection'
import { PlansSection } from '../home/Home'
import '../calendar/Calendar.css'
import './Plans.css'

const c = {
  title: { ar: 'الباقات والأسعار', en: 'Plans & pricing' },
  sub: { ar: 'مرونة في الخيارات، اختر الباقة التي تناسب احتياجاتك واستمتع بتجربة مصممة لتوفير الأداء الأمثل بأسعار تنافسية', en: 'Flexible options: choose the plan that fits your needs and enjoy an experience designed for optimal performance at competitive prices' },
  features: [
    { icon: '/assets/icon-money-2.svg', title: { ar: 'إشتراكات سهلة وسريعة', en: 'Easy, fast subscriptions' }, desc: { ar: 'انضم خلال دقائق وابدأ الاستفادة فورًا دون أي تعقيدات أو التزامات طويلة الأمد.', en: 'Join in minutes and start benefiting right away, without complications or long-term commitments.' } },
    { icon: '/assets/icon-support-2.svg', title: { ar: 'ميزات متقدمة لجميع الفئات', en: 'Advanced features for everyone' }, desc: { ar: 'سواء كنت فردًا أو شركة، ستجد أدوات مصممة لتعزيز إنتاجيتك وتحسين أدائك.', en: 'Whether you are an individual or a company, you will find tools designed to boost your productivity and performance.' } },
    { icon: '/assets/icon-sms-tracking.svg', title: { ar: 'تحديثات مستمرة', en: 'Continuous updates' }, desc: { ar: 'استمتع بأحدث التقنيات والميزات التي يتم تطويرها باستمرار لتقديم أفضل تجربة ممكنة.', en: 'Enjoy the latest technologies and features, continuously developed to deliver the best possible experience.' } },
  ],
}

export default function Plans() {
  const { pick } = useLang()
  return (
    <>
      <PageHero title={pick(c.title)}><p className="page-hero__sub">{pick(c.sub)}</p></PageHero>
      <section className="container plan-feats">
        {c.features.map((f, i) => (
          <div key={i} className="card plan-feat">
            <span className="icon-chip icon-chip--lg"><img loading="lazy" decoding="async" src={f.icon} alt="" /></span>
            <h3>{pick(f.title)}</h3>
            <p>{pick(f.desc)}</p>
          </div>
        ))}
      </section>
      <PlansSection />
      <InquirySection />
    </>
  )
}
