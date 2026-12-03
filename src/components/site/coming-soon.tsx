import { Link } from '@tanstack/react-router'
import { business } from '../../lib/site'
import { ArrowIcon, CheckIcon, LeafIcon, PhoneIcon } from './icons'

type ComingSoonProps = {
  title: string
  intro: string
  planned: string[]
}

export function ComingSoon({ title, intro, planned }: ComingSoonProps) {
  return (
    <section className="relative overflow-hidden bg-forest text-cream">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-cream/10" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full border border-cream/10" />
      <div className="mx-auto max-w-[1320px] px-5 py-16 lg:px-10 lg:py-24">
        <div
          className="inline-flex items-center gap-2 rounded-full border border-grass/40 bg-grass/10 px-3.5 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-grass"
          role="status"
          data-testid="not-implemented-badge"
        >
          <LeafIcon className="h-3.5 w-3.5" />
          This section is not yet implemented
        </div>

        <h1 className="mt-7 max-w-3xl font-display text-[2.5rem] leading-[1.02] tracking-tight sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/70 sm:text-lg">{intro}</p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a
            href={business.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-grass px-6 py-3.5 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-forest-deep transition-colors hover:bg-grass-soft"
          >
            <PhoneIcon className="h-4 w-4" />
            Call {business.phoneDisplay}
          </a>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/30 px-6 py-3.5 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:border-grass hover:text-grass"
            data-testid="back-home"
          >
            Back to the homepage
            <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export function PlannedList({ planned }: { planned: string[] }) {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-[1320px] px-5 py-16 lg:px-10 lg:py-20">
        <p className="eyebrow text-moss">What is coming to this page</p>
        <h2 className="mt-4 max-w-xl font-display text-3xl leading-tight text-forest sm:text-4xl">
          The rest of the site is on the way.
        </h2>
        <ul className="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2">
          {planned.map((item) => (
            <li key={item} className="flex items-start gap-3 border-t border-line-soft pt-4">
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-moss" />
              <span className="text-sm leading-relaxed text-ink-soft">{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-2xl text-sm leading-relaxed text-ink-soft">
          In the meantime, the homepage covers every service we offer, our story and our contact
          details. You can always call {business.phoneDisplay} to speak with us directly.
        </p>
      </div>
    </section>
  )
}
