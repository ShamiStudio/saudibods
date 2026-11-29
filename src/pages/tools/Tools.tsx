import { Link } from 'react-router-dom'
import { useLang } from '../../i18n/LanguageContext'
import PageHero from '../../components/PageHero'
import SectionHeading from '../../components/SectionHeading'
import { libraryPage } from '../../content/library'
import '../calendar/Calendar.css'
import './Tools.css'

type L = { ar: string; en: string }
const c = {
  title: { ar: 'الادوات والحلول', en: 'Tools and solutions' },
  assistant: {
    tag: { ar: 'المساعد الذكي', en: 'Smart assistant' },
    desc: { ar: 'أداة تُمكّن عضو مجلس الإدارة من تلبية متطلبات عمله بسرعة وكفاءة، عبر الوصول الفوري إلى المعلومات واتخاذ القرارات بثقة.', en: 'A tool that enables board members to meet their work needs quickly and efficiently, with instant access to information and confident decision-making.' },
    cards: [
      { icon: '/assets/tools/recall.svg', title: { ar: 'استدعاء المعلومات', en: 'Information recall' }, desc: { ar: 'استرجاع سريع وسهل للمعلومات المتعلقة بحوكمة الشركات ودور عضو مجلس الإدارة، مما يساعدك على اتخاذ قرارات مستنيرة.', en: 'Quick, easy retrieval of information on corporate governance and the board member role, helping you make informed decisions.' } },
      { icon: '/assets/tools/advice.svg', title: { ar: 'اقتراحات واستشارات', en: 'Suggestions and advice' }, desc: { ar: 'تقديم آراء ومشورات حول الحالات الإدارية والعملية المختلفة، لمساعدتك في التعامل مع التحديات بفعالية.', en: 'Opinions and advice on various management and practical situations, to help you handle challenges effectively.' } },
      { icon: '/assets/tools/analytics.svg', title: { ar: 'تحليل البيانات', en: 'Data analysis' }, desc: { ar: 'توفير تقارير وتحليلات دقيقة لدعم اتخاذ قرارات استراتيجية قائمة على المعلومات، مما يعزز الكفاءة والشفافية في الإدارة.', en: 'Accurate reports and analytics supporting information-based strategic decisions, boosting efficiency and transparency.' } },
    ],
  },
  secretary: {
    tag: { ar: 'الأمين الذكي', en: 'Smart secretary' },
    desc: { ar: 'أداة تدعم أمناء مجلس الإدارة في إدارة أعمالهم بطرق منظمة وفعالة، عبر حلول متقدمة تُحسّن سير العمل وتضمن الامتثال للمعايير المهنية.', en: 'A tool that helps board secretaries manage their work in an organized, effective way, with advanced solutions that improve workflow and ensure compliance with professional standards.' },
    items: [
      { icon: '/assets/tools/school.svg', title: { ar: 'إدارة الأعمال', en: 'Work management' }, desc: { ar: 'تسهيل الوصول إلى حلول تعزز كفاءة أمناء المجالس في إدارة مهامهم، مما يضمن تنظيمًا أفضل وسير عمل أكثر سلاسة.', en: 'Easy access to solutions that make board secretaries more efficient, ensuring better organization and smoother workflows.' } },
      { icon: '/assets/tools/ops.svg', title: { ar: 'ضبط العمليات', en: 'Process control' }, desc: { ar: 'تحسين تجربة الأمانة عبر أدوات تحافظ على دقة وسرية العمليات، لضمان الامتثال والموثوقية في جميع الإجراءات.', en: 'Tools that keep processes accurate and confidential, ensuring compliance and reliability in every procedure.' } },
    ],
  },
  portal: {
    tag: { ar: 'بوابة العضوية', en: 'Membership portal' },
    desc: { ar: 'أداة تساعد عضو مجلس الإدارة في العثور على شواغر العضويات، مع بيانات وتحليلات تدعمه في اتخاذ قرارات استراتيجية تتناسب مع أهدافه المهنية.', en: 'A tool that helps board members find vacant seats, with data and analytics that support strategic decisions aligned with their career goals.' },
    cards: [
      { icon: '/assets/tools/user.svg', title: { ar: 'فرص العضوية', en: 'Membership opportunities' }, desc: { ar: 'الوصول إلى شواغر العضويات في الشركات المختلفة، مما يزيد من فرصك في الانضمام إلى مجالس تتناسب مع خبراتك.', en: 'Access vacant seats across companies, increasing your chances of joining boards that match your experience.' } },
      { icon: '/assets/tools/content.svg', title: { ar: 'ملف تحليلي', en: 'Analytical profile' }, desc: { ar: 'قاعدة بيانات تحتوي على معلومات تفصيلية حول الشركات، مما يوفر لك رؤية واضحة قبل الترشح لأي مجلس إدارة.', en: 'A database of detailed company information, giving you a clear picture before running for any board.' } },
      { icon: '/assets/tools/training.svg', title: { ar: 'التأهيل والتطوير', en: 'Qualification and development' }, desc: { ar: 'تقديم إرشادات وتوصيات حول كيفية تعزيز مهاراتك وزيادة فرصك في القبول بمجالس الإدارة، عبر برامج تدريبية متخصصة ومحتوى تعليمي قيّم.', en: 'Guidance on building your skills and improving your chances of board appointments, through specialized training and valuable learning content.' } },
    ],
  },
}

function CardsSection({ tag, desc, cards, to }: { tag: L; desc: L; cards: { icon: string; title: L; desc: L }[]; to: string }) {
  const { pick, t } = useLang()
  return (
    <section className="tools-sec">
      <div className="logo-deco" aria-hidden>
        <img loading="lazy" decoding="async" src="/assets/logo-pattern.svg" alt="" />
        <img loading="lazy" decoding="async" src="/assets/logo-pattern.svg" alt="" />
      </div>
      <div className="container tools-sec__inner">
        <SectionHeading align="center" tag={pick(tag)} title={pick(tag)} desc={pick(desc)} className="tools-sec__heading" />
        <div className="tools-cards">
          {cards.map((x, i) => (
            <div key={i} className="card tools-card">
              <span className="icon-chip icon-chip--lg"><img loading="lazy" decoding="async" src={x.icon} alt="" /></span>
              <h3>{pick(x.title)}</h3>
              <p>{pick(x.desc)}</p>
            </div>
          ))}
        </div>
        <Link to={to} className="btn btn--primary">{t('learnMore')}</Link>
      </div>
    </section>
  )
}

export default function Tools() {
  const { pick, t } = useLang()
  const s = c.secretary
  return (
    <>
      <PageHero title={pick(c.title)}><p className="page-hero__sub">{pick(libraryPage.subtitle)}</p></PageHero>
      <CardsSection {...c.assistant} to="/membership" />
      <section className="container tools-sec2">
        <div className="secretary">
          <div className="secretary__text">
            <SectionHeading light tag={pick(s.tag)} title={pick(s.tag)} desc={pick(s.desc)} />
            <Link to="/membership" className="btn btn--white"><span>{t('learnMore')}</span></Link>
          </div>
          <div className="secretary__items">
            {s.items.map((x, i) => (
              <div key={i} className="secretary__item">
                <img loading="lazy" decoding="async" src={x.icon} alt="" width={56} height={56} />
                <img loading="lazy" decoding="async" className="secretary__line flip-ltr" src="/assets/tools/divider.svg" alt="" />
                <h3>{pick(x.title)}</h3>
                <p>{pick(x.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CardsSection {...c.portal} to="/membership" />
    </>
  )
}
