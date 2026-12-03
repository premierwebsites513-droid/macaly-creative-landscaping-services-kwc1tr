import { useState } from 'react'
import { useMutation } from 'convex/react'
import { api } from '@/convex/_generated/api'
import { business } from '../../lib/site'
import { ArrowIcon, CheckIcon, PhoneIcon } from './icons'

const serviceOptions = [
  'Spring cleanup',
  'Summer landscaping',
  'Fall cleanup',
  'Winter snow removal',
  'Straw blanket installation',
  'Sod installation',
  'Patio installation',
  'Small concrete job',
  'Bobcat machinery services',
  'Equipment and machinery work',
  'Something else',
]

type FormState = {
  name: string
  phone: string
  email: string
  service: string
  details: string
}

const emptyForm: FormState = {
  name: '',
  phone: '',
  email: '',
  service: '',
  details: '',
}

const fieldClass =
  'w-full rounded-md border border-line-soft bg-cream px-3.5 py-3 text-sm text-ink placeholder:text-ink-soft/60 focus:border-moss focus:outline-none focus:ring-2 focus:ring-moss/25'

const labelClass =
  'mb-1.5 block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-soft'

export function EstimateForm() {
  const [form, setForm] = useState<FormState>(emptyForm)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'error'>('idle')
  const [submitError, setSubmitError] = useState<string | null>(null)
  const saveRequest = useMutation(api.estimates.submit)

  const update = (key: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((current) => ({ ...current, [key]: event.target.value }))
  }

  const summary = [
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    form.email ? `Email: ${form.email}` : '',
    form.service ? `Service: ${form.service}` : '',
    '',
    'Project details:',
    form.details || '(none provided)',
  ]
    .filter(Boolean)
    .join('\n')

  const mailtoHref = `mailto:${business.email}?subject=${encodeURIComponent(
    `Free estimate request — ${form.name || 'new customer'}`,
  )}&body=${encodeURIComponent(summary)}`

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'submitting') return
    const nextErrors: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    const digits = form.phone.replace(/\D/g, '')
    if (digits.length < 10) nextErrors.phone = 'Please enter a 10-digit phone number.'
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!form.details.trim()) nextErrors.details = 'Tell us a little about the project.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false)
      return
    }

    setStatus('submitting')
    setSubmitError(null)
    try {
      await saveRequest({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || undefined,
        service: form.service || undefined,
        details: form.details.trim(),
        sourcePage: typeof window === 'undefined' ? undefined : window.location.pathname,
      })
      console.info('[estimate] request saved', {
        service: form.service || 'unspecified',
      })
      setStatus('idle')
      setSubmitted(true)
    } catch (error) {
      console.error('[estimate] could not save request', error)
      setStatus('error')
      setSubmitError(
        `We could not save the request. Please call ${business.phoneDisplay} and we will take it by phone.`,
      )
    }
  }

  const copyDetails = async () => {
    try {
      await navigator.clipboard.writeText(summary)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch (error) {
      console.warn('[estimate] clipboard unavailable', error)
    }
  }

  if (submitted) {
    return (
      <div
        className="rounded-lg border border-line-soft bg-white p-6 sm:p-8"
        data-testid="estimate-success"
        data-state="ready"
      >
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-grass/20 text-forest">
          <CheckIcon className="h-5 w-5" />
        </span>
        <h3 className="mt-5 text-2xl text-forest">Request received</h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          Thanks, {form.name.split(' ')[0] || 'neighbor'}. Your request is saved and Maria will
          call you back at {form.phone} to talk through the work. Estimates are always free.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={mailtoHref}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-moss"
          >
            Email a copy
            <ArrowIcon className="h-4 w-4" />
          </a>
          <a
            href={business.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-forest/25 px-6 py-3 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-forest transition-colors hover:border-forest hover:bg-forest/5"
          >
            <PhoneIcon className="h-4 w-4" />
            {business.phoneDisplay}
          </a>
        </div>
        <div className="mt-6 rounded-md bg-cream p-4">
          <p className="eyebrow text-ink-soft/70">Your request</p>
          <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-ink-soft">
            {summary}
          </pre>
          <button
            type="button"
            onClick={copyDetails}
            className="mt-3 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-forest underline decoration-grass decoration-2 underline-offset-4"
          >
            {copied ? 'Copied to clipboard' : 'Copy details'}
          </button>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm(emptyForm)
            setSubmitted(false)
          }}
          className="mt-6 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-ink-soft hover:text-forest"
        >
          Start another request
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-line-soft bg-white p-6 sm:p-8"
      data-testid="estimate-form"
      data-state={status === 'submitting' ? 'loading' : status === 'error' ? 'error' : 'ready'}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="estimate-name">
            Name
          </label>
          <input
            id="estimate-name"
            name="name"
            value={form.name}
            onChange={update('name')}
            className={fieldClass}
            placeholder="Your full name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <p className="mt-1.5 text-xs text-destructive">{errors.name}</p>}
        </div>
        <div>
          <label className={labelClass} htmlFor="estimate-phone">
            Phone
          </label>
          <input
            id="estimate-phone"
            name="phone"
            value={form.phone}
            onChange={update('phone')}
            className={fieldClass}
            placeholder="(815) 000-0000"
            inputMode="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && <p className="mt-1.5 text-xs text-destructive">{errors.phone}</p>}
        </div>
        <div>
          <label className={labelClass} htmlFor="estimate-email">
            Email
          </label>
          <input
            id="estimate-email"
            name="email"
            value={form.email}
            onChange={update('email')}
            className={fieldClass}
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className="mt-1.5 text-xs text-destructive">{errors.email}</p>}
        </div>
        <div>
          <label className={labelClass} htmlFor="estimate-service">
            Service needed
          </label>
          <select
            id="estimate-service"
            name="service"
            value={form.service}
            onChange={update('service')}
            className={fieldClass}
          >
            <option value="">Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="estimate-details">
            Project description
          </label>
          <textarea
            id="estimate-details"
            name="details"
            value={form.details}
            onChange={update('details')}
            rows={4}
            className={fieldClass}
            placeholder="Tell us about the property, the work you need, and roughly when you would like it done."
            aria-invalid={Boolean(errors.details)}
          />
          {errors.details && <p className="mt-1.5 text-xs text-destructive">{errors.details}</p>}
        </div>
      </div>

      {submitError && (
        <p className="mt-5 rounded-md bg-destructive/10 px-4 py-3 text-xs leading-relaxed text-destructive" role="alert">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-grass px-6 py-3.5 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-forest-deep transition-colors hover:bg-grass-soft disabled:opacity-70 sm:w-auto"
        data-testid="estimate-submit"
      >
        {status === 'submitting' ? 'Sending request…' : 'Request my free estimate'}
        <ArrowIcon className="h-4 w-4" />
      </button>
      <p className="mt-3 text-xs leading-relaxed text-ink-soft/80">
        No obligation. We review every request and reply with a clear, written price.
      </p>
    </form>
  )
}
