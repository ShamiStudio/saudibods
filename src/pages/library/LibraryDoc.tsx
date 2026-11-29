import { Link, useParams } from 'react-router-dom'
import { useLang } from '../../i18n/LanguageContext'
import { libCategories, libDoc, libraryPage as c } from '../../content/library'
import { DetailActions, SAMPLE_PDF, useDownload } from '../../ui/Actions'
import '../news/NewsDetails.css'
import './Library.css'

const body = [
  { ar: 'يشهد دور مجالس الإدارة في المملكة تحولاً متسارعاً، مدفوعاً بمستهدفات رؤية 2030 وما تتطلبه من رفع كفاءة الحوكمة وتعزيز الشفافية والمساءلة في الشركات والجهات المختلفة.', en: 'The role of boards in the Kingdom is evolving quickly, driven by Vision 2030 targets that call for more effective governance and greater transparency and accountability across companies and entities.' },
  { ar: 'ويتطلب ذلك تطوير آليات اختيار الأعضاء وتقييم أدائهم، وتنويع الخبرات داخل المجالس، وتفعيل دور اللجان المنبثقة عنها بما يضمن اتخاذ قرارات مدروسة تخدم مصالح المساهمين وأصحاب المصلحة.', en: 'This requires better ways to select and evaluate members, more diverse expertise on boards, and stronger committees so that decisions are well considered and serve shareholders and stakeholders.' },
  { ar: 'وتستعرض هذه الوثيقة أبرز الممارسات المحلية والدولية في هذا المجال، وتقدم مجموعة من التوصيات العملية التي يمكن للمجالس الاسترشاد بها في مسيرة تطوير أعمالها.', en: 'This document reviews leading local and international practices and offers practical recommendations that boards can use as they develop their work.' },
]

export default function LibraryDoc() {
  const { pick, lang } = useLang()
  const { cat = 'articles', id = '1' } = useParams()
  const category = libCategories.find((x) => x.id === cat) ?? libCategories[0]
  const download = useDownload()
  return (
    <>
      <nav className="breadcrumb" aria-label="breadcrumb">
        <div className="container breadcrumb__inner">
          <Link to="/library">{pick(c.title)}</Link>
          <img loading="lazy" decoding="async" src="/assets/breadcrumb-chevron.svg" alt="" width={16} height={16} className="flip-ltr" />
          <span>{pick(category.name)}</span>
          <img loading="lazy" decoding="async" src="/assets/breadcrumb-chevron.svg" alt="" width={16} height={16} className="flip-ltr" />
          <span className="breadcrumb__current">{pick(libDoc.title)}</span>
        </div>
      </nav>

      <section className="nd-head">
        <img loading="lazy" decoding="async" className="nd-head__deco" src="/assets/detail-pattern.svg" alt="" aria-hidden />
        <div className="container nd-head__inner">
          <div className="nd-head__title">
            <div className="nd-head__chips">
              <span className="tag nd-chip"><img loading="lazy" decoding="async" src={category.icon} alt="" width={18} height={18} />{pick(category.name)}</span>
              <span className="tag nd-chip"><img loading="lazy" decoding="async" src="/assets/icon-calendar.svg" alt="" width={18} height={18} />{libDoc.date}</span>
            </div>
            <h1>{pick(libDoc.title)}</h1>
          </div>
          <div className="nd-head__meta">
            <button type="button" className="btn btn--primary lib-doc__btn" onClick={() => download(`majalis-${cat}-${id}.pdf`, SAMPLE_PDF)}>
              <img loading="lazy" decoding="async" src="/assets/mp/import-white.svg" alt="" width={18} height={18} />
              {lang === 'ar' ? 'تحميل PDF' : 'Download PDF'}
            </button>
            <DetailActions id={`lib:${cat}:${id}`} path={`/library/${cat}/${id}`} title={pick(libDoc.title)} />
          </div>
        </div>
      </section>

      <article className="container nd-body">
        <p className="is-lead">{pick(libDoc.excerpt).replace(/\.{3,}$/, '.')}</p>
        {body.map((p, i) => <p key={i}>{pick(p)}</p>)}
      </article>
    </>
  )
}
