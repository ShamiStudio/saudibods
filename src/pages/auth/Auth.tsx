import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useLang } from '../../i18n/LanguageContext'
import { plans } from '../../content/home'
import { useSubmit } from '../../ui/useSubmit'
import { useToast } from '../../ui/Toast'
import Modal from '../../ui/Modal'
import '../../components/form/Form.css'
import './Auth.css'

const t = {
  signUpTitle: { ar: 'التسجيل', en: 'Create an Account' },
  signInTitle: { ar: 'تسجيل الدخول', en: 'Log in' },
  signUp: { ar: 'إنشاء حساب', en: 'Create an Account' },
  signIn: { ar: 'تسجيل الدخول', en: 'Log In' },
  plan: { ar: 'اختار الباقة', en: 'Choose a plan' },
  period: { ar: 'المدة', en: 'Duration' },
  m6: { ar: 'ست أشهر', en: 'Six months' }, m12: { ar: '12 شهراً', en: '12 months' },
  fullName: { ar: 'الاسم كامل', en: 'Full name' }, fullNamePh: { ar: 'ادخل الاسم كامل', en: 'Enter full name' },
  email: { ar: 'البريد الإلكتروني', en: 'E-mail' },
  password: { ar: 'كلمة المرور', en: 'Password' },
  confirm: { ar: 'تأكيد كلمة المرور', en: 'Confirm password' },
  terms: { ar: 'الموافقة على الشروط وأحكام الاستخدام .', en: 'I agree to the terms and conditions of use.' },
  haveAccount: { ar: 'هل لديك حساب بالفعل؟', en: 'Already have an account?' },
  noAccount: { ar: 'ليس لديك حساب؟', en: "Don't have an account?" },
  remember: { ar: 'احفظ الدخول', en: 'Save login' },
  forgot: { ar: 'نسيت كلمة المرور؟', en: 'Forgot your password?' },
  mismatch: { ar: 'كلمتا المرور غير متطابقتين', en: 'Passwords do not match' },
  agree: { ar: 'يرجى الموافقة على الشروط والأحكام', en: 'Please accept the terms and conditions' },
  created: { ar: 'تم إنشاء حسابك بنجاح، أهلاً بك', en: 'Your account was created. Welcome!' },
  welcome: { ar: 'تم تسجيل الدخول بنجاح', en: 'Logged in successfully' },
  resetTitle: { ar: 'استعادة كلمة المرور', en: 'Reset your password' },
  resetDesc: { ar: 'أدخل بريدك الإلكتروني وسنرسل لك رابطاً لإعادة تعيين كلمة المرور.', en: "Enter your email and we'll send you a link to reset your password." },
  resetBtn: { ar: 'إرسال الرابط', en: 'Send link' },
  resetSent: { ar: 'أرسلنا رابط إعادة التعيين إلى بريدك الإلكتروني', en: 'We sent a reset link to your email' },
}

function PasswordInput({ name, placeholder }: { name: string; placeholder?: string }) {
  const [show, setShow] = useState(false)
  return (
    <div className="input-wrap">
      <input className="input" name={name} type={show ? 'text' : 'password'} required minLength={8} placeholder={placeholder ?? '••••••••'} dir="ltr" />
      <button type="button" className="pw-toggle" onClick={() => setShow(!show)} aria-label="toggle password">
        <img loading="lazy" decoding="async" src={show ? '/assets/icon-eye-slash.svg' : '/assets/icon-eye.svg'} alt="" width={22} height={22} />
      </button>
    </div>
  )
}

function AuthShell({ mode, children }: { mode: 'in' | 'up'; children: React.ReactNode }) {
  const { pick } = useLang()
  return (
    <div className="container auth-wrap">
      <section className="auth">
        <div className="logo-deco" aria-hidden>
          <img loading="lazy" decoding="async" src="/assets/auth-pattern.svg" alt="" />
          <img loading="lazy" decoding="async" src="/assets/auth-pattern.svg" alt="" />
        </div>
        <h1>{pick(mode === 'up' ? t.signUpTitle : t.signInTitle)}</h1>
        <div className="auth-tabs">
          {mode === 'up' ? (
            <>
              <span className="auth-tab is-active">{pick(t.signUp)}</span>
              <Link to="/sign-in" className="auth-tab">{pick(t.signIn)}</Link>
            </>
          ) : (
            <>
              <span className="auth-tab is-active">{pick(t.signIn)}</span>
              <Link to="/sign-up" className="auth-tab">{pick(t.signUp)}</Link>
            </>
          )}
        </div>
        {children}
      </section>
    </div>
  )
}

export function SignUp() {
  const { pick } = useLang()
  const nav = useNavigate()
  const [plan, setPlan] = useState('basic')
  const [yearly, setYearly] = useState(false)
  const [err, setErr] = useState('')
  const toast = useToast()
  const p = plans.items.find((x) => x.id === plan)!
  const price = p.free ? pick(p.free) : (yearly ? p.price12 : p.price6)?.toLocaleString('en-US')
  const { loading, onSubmit } = useSubmit(
    () => { toast(pick(t.created)); nav('/account?tab=subscription') },
    (form) => {
      const fd = new FormData(form)
      if (fd.get('password') !== fd.get('confirm')) { setErr(pick(t.mismatch)); return pick(t.mismatch) }
      setErr('')
      if (!fd.get('terms')) return pick(t.agree)
      return null
    },
  )
  return (
    <AuthShell mode="up">
      <form className="auth-card" noValidate onSubmit={onSubmit}>
        <div className="auth-row">
          <div className="field">
            <label className="field__label">{pick(t.plan)}<span className="req">*</span></label>
            <div className="input-wrap">
              <select className="input" value={plan} onChange={(e) => setPlan(e.target.value)}>
                {plans.items.map((x) => <option key={x.id} value={x.id}>{pick(x.name)}</option>)}
              </select>
              <img loading="lazy" decoding="async" src="/assets/icon-arrow-down.svg" alt="" className="input-icon input-icon--end" />
            </div>
          </div>
          <div className="field">
            <label className="field__label">{pick(t.period)}<span className="req">*</span></label>
            <div className="input-wrap">
              <select className="input" value={yearly ? '12' : '6'} onChange={(e) => setYearly(e.target.value === '12')}>
                <option value="6">{pick(t.m6)}</option>
                <option value="12">{pick(t.m12)}</option>
              </select>
              <img loading="lazy" decoding="async" src="/assets/icon-arrow-down.svg" alt="" className="input-icon input-icon--end" />
            </div>
          </div>
        </div>
        <div className="price-ticket">
          <span>{price}</span>
          {!p.free && <img loading="lazy" decoding="async" src="/assets/riyal-white.svg" alt="" className="riyal" />}
        </div>
        <div className="field">
          <label className="field__label">{pick(t.fullName)}<span className="req">*</span></label>
          <input className="input" name="name" required placeholder={pick(t.fullNamePh)} />
        </div>
        <div className="field">
          <label className="field__label">{pick(t.email)}<span className="req">*</span></label>
          <div className="input-wrap"><input className="input" name="email" type="email" required placeholder="me@email.com" dir="ltr" /><img loading="lazy" decoding="async" src="/assets/icon-mail-input.svg" alt="" className="input-icon input-icon--end" style={{ width: 24, height: 24 }} /></div>
        </div>
        <div className="field">
          <label className="field__label">{pick(t.password)}<span className="req">*</span></label>
          <PasswordInput name="password" />
        </div>
        <div className="field">
          <label className="field__label">{pick(t.confirm)}<span className="req">*</span></label>
          <PasswordInput name="confirm" />
          {err && <p className="auth-err" role="alert">{err}</p>}
        </div>
        <label className="auth-check"><input type="checkbox" name="terms" />{pick(t.terms)}</label>
        <button type="submit" className={`btn btn--primary auth-submit${loading ? ' is-loading' : ''}`}>{pick(t.signUp)}</button>
        <p className="auth-alt">{pick(t.haveAccount)} <Link to="/sign-in">{pick(t.signIn)}</Link></p>
      </form>
    </AuthShell>
  )
}

export function SignIn() {
  const { pick } = useLang()
  const nav = useNavigate()
  const toast = useToast()
  const [forgot, setForgot] = useState(false)
  const { loading, onSubmit } = useSubmit(() => { toast(pick(t.welcome)); nav('/account?tab=profile') })
  const reset = useSubmit(() => { setForgot(false); toast(pick(t.resetSent)) })
  return (
    <AuthShell mode="in">
      <form className="auth-card" noValidate onSubmit={onSubmit}>
        <div className="field">
          <label className="field__label">{pick(t.email)}<span className="req">*</span></label>
          <div className="input-wrap"><input className="input" type="email" required placeholder="me@email.com" dir="ltr" /><img loading="lazy" decoding="async" src="/assets/icon-mail-input.svg" alt="" className="input-icon input-icon--end" style={{ width: 24, height: 24 }} /></div>
        </div>
        <div className="field">
          <label className="field__label">{pick(t.password)}<span className="req">*</span></label>
          <PasswordInput name="password" />
        </div>
        <div className="auth-between">
          <label className="auth-check"><input type="checkbox" defaultChecked />{pick(t.remember)}</label>
          <button type="button" className="auth-link" onClick={() => setForgot(true)}>{pick(t.forgot)}</button>
        </div>
        <button type="submit" className={`btn btn--primary auth-submit${loading ? ' is-loading' : ''}`}>{pick(t.signInTitle)}</button>
        <p className="auth-alt">{pick(t.noAccount)} <Link to="/sign-up">{pick(t.signUp)}</Link></p>
      </form>
      <Modal open={forgot} onClose={() => setForgot(false)} title={pick(t.resetTitle)} size="sm">
        <form noValidate onSubmit={reset.onSubmit} className="modal__form">
          <p>{pick(t.resetDesc)}</p>
          <div className="field">
            <label className="field__label">{pick(t.email)}<span className="req">*</span></label>
            <div className="input-wrap"><input className="input" type="email" required placeholder="me@email.com" dir="ltr" /><img loading="lazy" decoding="async" src="/assets/icon-mail-input.svg" alt="" className="input-icon input-icon--end" style={{ width: 24, height: 24 }} /></div>
          </div>
          <button type="submit" className={`btn btn--primary auth-submit${reset.loading ? ' is-loading' : ''}`}>{pick(t.resetBtn)}</button>
        </form>
      </Modal>
    </AuthShell>
  )
}
