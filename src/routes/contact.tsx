import { createFileRoute, Link } from '@tanstack/react-router'
import { canonicalUrl } from '../lib/canonical-url'
import siteMetadata from '../metadata.json'
import { business } from '../lib/site'
import { PageShell } from '../components/site/page-shell'
import { EstimateForm } from '../components/site/estimate-form'
import { ArrowIcon, ClockIcon, MailIcon, PhoneIcon, PinIcon } from '../components/site/icons'

const meta = siteMetadata['/contact']

export const Route = createFileRoute('/contact')({
  head: () => {
    const canonical = canonicalUrl('/contact')
    return {
      meta: [
        { title: meta.title },
        { name: 'description', content: meta.description },
      ],
      links: canonical ? [{ rel: 'canonical', href: canonical }] : [],
    }
  },
  component: ContactPage,
})

function ContactPage() {
  return (
    <PageShell>
      <section className="bg-forest text-cream">
        <div className="mx-auto max-w-[1320px] px-5 py-16 lg:px-10 lg:py-24">
          <p className="eyebrow text-grass">Contact us</p>
          <h1 className="mt-5 max-w-2xl font-display text-[2.5rem] leading-[1.02] sm:text-6xl">
            Let’s get your property on the schedule.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/70">
            Call, text or send the form below. Every estimate is free, and you will hear back from
            Roberto or Maria directly, not a call center.
          </p>
          <a
            href={business.phoneHref}
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-grass px-7 py-4 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-forest-deep transition-colors hover:bg-grass-soft"
            data-testid="contact-hero-call"
          >
            <PhoneIcon className="h-4 w-4" />
            Call {business.phoneDisplay}
          </a>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-10 lg:py-24">
          <div>
            <h2 className="font-display text-3xl leading-tight text-forest sm:text-4xl">
              Request a free estimate
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
              Fill in the details below and send it straight to our office. We call back with a
              clear written price, or call us now and we take it by phone.
            </p>
            <div className="mt-8">
              <EstimateForm />
            </div>
          </div>

          <div className="space-y-3">
            <a
              href={business.phoneHref}
              className="group flex items-center justify-between gap-4 rounded-lg bg-forest px-6 py-5 text-cream transition-colors hover:bg-forest-deep"
            >
              <span className="flex items-center gap-3">
                <PhoneIcon className="h-5 w-5 text-grass" />
                <span>
                  <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-cream/55">
                    Call or text
                  </span>
                  <span className="mt-1 block font-display text-xl">{business.phoneDisplay}</span>
                </span>
              </span>
              <ArrowIcon className="h-5 w-5 text-grass transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href={`mailto:${business.email}`}
              className="group flex items-center justify-between gap-4 rounded-lg border border-line-soft bg-white px-6 py-5 transition-colors hover:border-moss"
            >
              <span className="flex items-center gap-3">
                <MailIcon className="h-5 w-5 text-moss" />
                <span>
                  <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink-soft/70">
                    Email
                  </span>
                  <span className="mt-1 block break-all text-sm font-semibold text-forest">
                    {business.email}
                  </span>
                </span>
              </span>
              <ArrowIcon className="h-5 w-5 text-moss transition-transform group-hover:translate-x-1" />
            </a>

            <div className="rounded-lg border border-line-soft bg-white px-6 py-5">
              <PinIcon className="h-5 w-5 text-moss" />
              <p className="mt-3 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink-soft/70">
                Service area
              </p>
              <p className="mt-1 text-sm leading-snug text-ink">{business.serviceArea}</p>
            </div>

            <div className="rounded-lg border border-line-soft bg-white px-6 py-5">
              <ClockIcon className="h-5 w-5 text-moss" />
              <p className="mt-3 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink-soft/70">
                Hours
              </p>
              <p className="mt-1 text-sm leading-snug text-ink">{business.hours}</p>
              <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                Winter storm plowing runs outside normal hours.
              </p>
            </div>

            <div className="rounded-lg bg-cream-deep px-6 py-5">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink-soft/70">
                Prefer to browse first?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                The homepage lists every service, our team and recent projects.
              </p>
              <Link
                to="/"
                className="mt-3 inline-flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-forest underline decoration-grass decoration-2 underline-offset-4"
              >
                Back to the homepage
                <ArrowIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
