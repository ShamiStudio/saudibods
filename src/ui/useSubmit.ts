import { useState, type FormEvent } from 'react'
import { useLang } from '../i18n/LanguageContext'
import { useToast } from './Toast'

type El = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement

/** Marks invalid fields, focuses the first one and returns whether the form is valid. */
export function validateForm(form: HTMLFormElement, extra?: (el: El) => boolean) {
  let first: El | null = null
  form.querySelectorAll<El>('input:not([type=hidden]):not([type=checkbox]), textarea, select').forEach((el) => {
    const ok = el.checkValidity() && (extra ? extra(el) : true)
    el.classList.toggle('is-invalid', !ok)
    if (ok) el.removeAttribute('aria-invalid')
    else el.setAttribute('aria-invalid', 'true')
    if (!ok && !first) first = el
    if (!el.dataset.watch) {
      el.dataset.watch = '1'
      const clear = () => { if (el.checkValidity()) { el.classList.remove('is-invalid'); el.removeAttribute('aria-invalid') } }
      el.addEventListener('input', clear)
      el.addEventListener('change', clear)
    }
  })
  ;(first as El | null)?.focus()
  return !first
}

/** Validates, shows a short loading state, then calls onSuccess. */
export function useSubmit(onSuccess: (form: HTMLFormElement) => void, check?: (form: HTMLFormElement) => string | null) {
  const [loading, setLoading] = useState(false)
  const toast = useToast()
  const { lang } = useLang()
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (loading) return
    const form = e.currentTarget
    if (!validateForm(form)) {
      toast(lang === 'ar' ? 'يرجى تعبئة الحقول المطلوبة بشكل صحيح' : 'Please fill in the required fields correctly', 'error')
      return
    }
    const err = check?.(form)
    if (err) { toast(err, 'error'); return }
    setLoading(true)
    window.setTimeout(() => { setLoading(false); onSuccess(form) }, 700)
  }
  return { loading, onSubmit }
}
