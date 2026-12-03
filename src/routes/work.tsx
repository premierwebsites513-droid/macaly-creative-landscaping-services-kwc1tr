import { useEffect, useMemo, useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { canonicalUrl } from '../lib/canonical-url'
import siteMetadata from '../metadata.json'
import { business } from '../lib/site'
import { projects } from '../lib/projects'
import { PageShell } from '../components/site/page-shell'
import { ArrowIcon, CloseIcon, PhoneIcon } from '../components/site/icons'

const meta = siteMetadata['/work']

export const Route = createFileRoute('/work')({
  head: () => {
    const canonical = canonicalUrl('/work')
    return {
      meta: [
        { title: meta.title },
        { name: 'description', content: meta.description },
      ],
      links: canonical ? [{ rel: 'canonical', href: canonical }] : [],
    }
  },
  component: WorkPage,
})

const categories = ['All work', 'Sod', 'Straw blanket', 'Beds & concrete', 'Other'] as const

function categoryOf(service: string) {
  if (service.includes('Straw')) return 'Straw blanket'
  if (service.includes('Sod')) return 'Sod'
  if (service.includes('beds') || service.includes('Concrete')) return 'Beds & concrete'
  return 'Other'
}

function WorkPage() {
  const [active, setActive] = useState<(typeof categories)[number]>('All work')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const visible = useMemo(
    () => projects.filter((project) => active === 'All work' || categoryOf(project.service) === active),
    [active],
  )

  useEffect(() => {
    if (openIndex === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenIndex(null)
      if (event.key === 'ArrowRight') setOpenIndex((i) => (i === null ? i : (i + 1) % visible.length))
      if (event.key === 'ArrowLeft')
        setOpenIndex((i) => (i === null ? i : (i - 1 + visible.length) % visible.length))
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [openIndex, visible.length])

  const openProject = openIndex === null ? null : visible[openIndex]

  return (
    <PageShell>
      <section className="bg-forest text-cream">
        <div className="mx-auto max-w-[1320px] px-5 py-16 lg:px-10 lg:py-24">
          <p className="eyebrow text-grass">Our work</p>
          <h1 className="mt-5 max-w-3xl font-display text-[2.5rem] leading-[1.02] sm:text-6xl">
            Real properties, finished by our own crew.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/70">
            Sod lawns, straw blanket seeding, rebuilt foundation beds and concrete work from recent
            jobs around Northern Illinois. Every photo below is a project we completed.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-grass px-7 py-4 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-forest-deep transition-colors hover:bg-grass-soft"
            >
              Request a free estimate
              <ArrowIcon className="h-4 w-4" />
            </Link>
            <a
              href={business.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/35 px-7 py-4 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:border-grass hover:text-grass"
            >
              <PhoneIcon className="h-4 w-4" />
              {business.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-[1320px] px-5 py-14 lg:px-10 lg:py-20">
          <div className="flex flex-col gap-5 border-b border-line-soft pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by service">
              {categories.map((category) => {
                const count =
                  category === 'All work'
                    ? projects.length
                    : projects.filter((project) => categoryOf(project.service) === category).length
                const isActive = category === active
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setActive(category)
                      setOpenIndex(null)
                    }}
                    aria-pressed={isActive}
                    data-testid={`filter-${category.toLowerCase().replace(/[^a-z]+/g, '-')}`}
                    className={`rounded-full border px-4 py-2 text-[0.65rem] font-bold uppercase tracking-[0.14em] transition-colors ${
                      isActive
                        ? 'border-forest bg-forest text-cream'
                        : 'border-line-soft bg-white text-ink-soft hover:border-moss hover:text-forest'
                    }`}
                  >
                    {category}
                    <span className={isActive ? 'ml-2 text-grass' : 'ml-2 text-ink-soft/60'}>{count}</span>
                  </button>
                )
              })}
            </div>
            <p className="text-xs uppercase tracking-[0.14em] text-ink-soft/70">
              Click any photo to view it larger
            </p>
          </div>

          <div
            className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            data-testid="work-gallery"
            data-state="ready"
          >
            {visible.map((project, index) => (
              <figure key={project.id} data-testid="work-item" data-project={project.id}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  className="group block w-full overflow-hidden rounded-md bg-cream-deep text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
                  aria-label={`View larger photo: ${project.title}`}
                >
                  <img
                    src={project.src}
                    alt={project.alt}
                    loading={index < 3 ? 'eager' : 'lazy'}
                    className="h-64 w-full object-cover transition duration-700 group-hover:scale-[1.04] sm:h-72"
                  />
                </button>
                <figcaption className="mt-3 flex items-baseline justify-between gap-3">
                  <span className="text-sm font-semibold text-forest">{project.title}</span>
                  <span className="shrink-0 text-[0.6rem] uppercase tracking-[0.14em] text-moss">
                    {project.service}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start gap-4 rounded-lg bg-forest px-6 py-7 text-cream sm:flex-row sm:items-center sm:justify-between sm:px-9">
            <div>
              <p className="font-display text-xl sm:text-2xl">Want your property in this gallery?</p>
              <p className="mt-1 text-sm text-cream/65">
                Tell us what you have in mind. Estimates are free and there is no pressure.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-grass px-6 py-3 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-forest-deep transition-colors hover:bg-grass-soft"
            >
              Start your project
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {openProject && openIndex !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-forest-deep/92 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={openProject.title}
          data-testid="work-lightbox"
          onClick={() => setOpenIndex(null)}
        >
          <div className="relative w-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-start justify-between gap-4 pb-3 text-cream">
              <div>
                <p className="font-display text-lg sm:text-xl">{openProject.title}</p>
                <p className="mt-1 text-[0.6rem] uppercase tracking-[0.16em] text-grass">
                  {openProject.service}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpenIndex(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cream/30 text-cream transition-colors hover:border-grass hover:text-grass"
                aria-label="Close photo"
                data-testid="lightbox-close"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
            <img
              src={openProject.src}
              alt={openProject.alt}
              className="max-h-[70vh] w-full rounded-md object-contain"
            />
            <div className="mt-3 flex items-center justify-between gap-3 text-cream">
              <button
                type="button"
                onClick={() =>
                  setOpenIndex((i) => (i === null ? i : (i - 1 + visible.length) % visible.length))
                }
                className="rounded-full border border-cream/30 px-4 py-2 text-[0.6rem] font-bold uppercase tracking-[0.14em] transition-colors hover:border-grass hover:text-grass"
              >
                Previous
              </button>
              <span className="text-[0.6rem] uppercase tracking-[0.16em] text-cream/55">
                {openIndex + 1} / {visible.length}
              </span>
              <button
                type="button"
                onClick={() => setOpenIndex((i) => (i === null ? i : (i + 1) % visible.length))}
                className="rounded-full border border-cream/30 px-4 py-2 text-[0.6rem] font-bold uppercase tracking-[0.14em] transition-colors hover:border-grass hover:text-grass"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </PageShell>
  )
}
