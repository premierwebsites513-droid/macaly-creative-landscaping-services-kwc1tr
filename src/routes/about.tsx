import { createFileRoute, Link } from '@tanstack/react-router'
import { canonicalUrl } from '../lib/canonical-url'
import siteMetadata from '../metadata.json'
import { brandAssets, business } from '../lib/site'
import { PageShell } from '../components/site/page-shell'
import {
  ArrowIcon,
  CheckIcon,
  LeafIcon,
  MachineIcon,
  PhoneIcon,
  PinIcon,
  RakeIcon,
  StarIcon,
  SunIcon,
  ToolsIcon,
} from '../components/site/icons'

const meta = siteMetadata['/about']

export const Route = createFileRoute('/about')({
  head: () => {
    const canonical = canonicalUrl('/about')
    return {
      meta: [
        { title: meta.title },
        { name: 'description', content: meta.description },
      ],
      links: canonical ? [{ rel: 'canonical', href: canonical }] : [],
    }
  },
  component: AboutPage,
})

const images = {
  crew: 'https://assets.macaly-user-data.dev/ohoh637e9uxpx2cu44fljqh4/kwc1trvu88j5yko8vlrh5o4n/4BhMJJjq24BKgrtAXmlJN/generated-GIr1I4f0.png',
  beds: 'https://assets.macaly-user-data.dev/ohoh637e9uxpx2cu44fljqh4/kwc1trvu88j5yko8vlrh5o4n/UJQyQPLHbNSK5SXUBu5aP/generated-GDg_SRlM.png',
} as const

const values = [
  {
    icon: SunIcon,
    title: 'Hard working crew',
    body: 'Our people show up early, work full days and finish what they start. No shortcuts, no leaving a site half done.',
  },
  {
    icon: RakeIcon,
    title: 'Clean sites, every day',
    body: 'Equipment goes home with us and every property is swept, blown off and left tidy at the end of the day.',
  },
  {
    icon: MachineIcon,
    title: 'The right equipment',
    body: 'Bobcat machines, trailers and professional tools mean we handle grading and hauling ourselves instead of farming it out.',
  },
  {
    icon: ToolsIcon,
    title: 'One team, every season',
    body: 'Spring cleanup to winter plowing is the same crew you already know, so nothing gets lost between jobs.',
  },
]

const towns = [
  'Belvidere',
  'Rockford',
  'Loves Park',
  'Machesney Park',
  'Cherry Valley',
  'Poplar Grove',
  'Capron',
  'Garden Prairie',
  'Caledonia',
  'Rockton',
  'Roscoe',
  'Marengo',
]

function AboutPage() {
  return (
    <PageShell>
      <section className="bg-forest text-cream">
        <div className="mx-auto max-w-[1320px] px-5 py-16 lg:px-10 lg:py-24">
          <p className="eyebrow text-grass">About us</p>
          <h1 className="mt-5 max-w-3xl font-display text-[2.5rem] leading-[1.02] sm:text-6xl">
            A Belvidere family business built on hard work.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/70">
            Creative Hardscape &amp; Landscape is family owned and operated out of Belvidere,
            Illinois. We take care of properties here and in the communities around us, with a crew
            that would rather do the job right than do it fast.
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
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-10 lg:py-24">
          <div>
            <p className="eyebrow text-moss">Our story</p>
            <h2 className="mt-4 max-w-xl font-display text-[2rem] leading-[1.05] text-forest sm:text-[2.9rem]">
              Started in Belvidere, still working the same streets.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink-soft">
              Roberto Hernandez started this company with a truck, a trailer and a reputation for
              showing up. Today the family still runs it the same way: Roberto on the machines and
              on site, Maria in the office keeping estimates, schedules and customers straight.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              We are based in Belvidere and work throughout the surrounding area, from small yard
              cleanups to sod, patios, concrete and full property turnarounds. The crew is made up
              of hard working local people who take pride in what a finished property looks like.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                'Family owned and operated',
                'Based in Belvidere, Illinois',
                'Serving the surrounding communities',
                'Free estimates on every project',
              ].map((item) => (
                <p key={item} className="flex items-start gap-2 text-sm text-ink">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-moss" />
                  {item}
                </p>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            <figure className="overflow-hidden rounded-lg border border-line-soft bg-white p-4">
              <img
                src={brandAssets.logoCard}
                alt="Creative Hardscape & Landscape logo"
                className="mx-auto h-auto w-full max-w-xs object-contain"
              />
            </figure>
            <figure className="overflow-hidden rounded-lg">
              <img
                src={images.beds}
                alt="Maintained garden beds with hydrangeas beside a mowed lawn"
                loading="lazy"
                className="h-44 w-full object-cover sm:h-52"
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="border-y border-line-soft bg-white">
        <div className="mx-auto grid max-w-[1320px] grid-cols-2 gap-px bg-line-soft lg:grid-cols-4">
          {[
            { value: `${business.rating}★`, label: 'Average customer rating' },
            { value: '10', label: 'Outdoor services offered' },
            { value: '100%', label: 'Family owned & operated' },
            { value: '4', label: 'Seasons of coverage' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white px-6 py-8">
              <p className="font-display text-4xl text-forest sm:text-5xl">{stat.value}</p>
              <p className="mt-2 text-xs leading-snug uppercase tracking-[0.12em] text-ink-soft">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-[1320px] px-5 py-16 lg:px-10 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <p className="eyebrow text-moss">The people</p>
              <h2 className="mt-4 font-display text-[2rem] leading-[1.05] text-forest sm:text-[2.9rem]">
                The family you call, and the crew that shows up.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-ink-soft">
                Roberto runs the equipment and walks every property before a price is given. Maria
                answers the phone, books the work and keeps customers updated while the job is
                happening. Behind them is a crew of local workers who have been doing this long
                enough to know how a finished yard should look.
              </p>

              <div className="mt-8 grid gap-px overflow-hidden rounded-lg border border-line-soft bg-line-soft sm:grid-cols-2">
                {values.map((value) => {
                  const Icon = value.icon
                  return (
                    <div key={value.title} className="bg-cream px-6 py-6">
                      <Icon className="h-5 w-5 text-moss" />
                      <h3 className="mt-4 text-lg leading-snug text-forest">{value.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{value.body}</p>
                    </div>
                  )
                })}
              </div>
            </div>

            <figure className="self-center">
              <img
                src={images.crew}
                alt="Skid steer loader and crew equipment on a finished landscaping project"
                loading="lazy"
                className="aspect-[4/5] w-full rounded-md object-cover"
              />
              <figcaption className="mt-3 text-xs uppercase tracking-[0.14em] text-ink-soft">
                Our own machines, our own local crew
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="bg-forest text-cream">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-16 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:px-10 lg:py-24">
          <div>
            <p className="eyebrow text-grass">Reviews &amp; compliments</p>
            <h2 className="mt-4 max-w-md font-display text-[2rem] leading-[1.05] sm:text-[2.9rem]">
              Rated {business.rating} stars by the neighbors we work for.
            </h2>
            <div className="mt-5 flex items-center gap-3">
              <span className="flex gap-1 text-grass" aria-hidden>
                {[0, 1, 2, 3, 4].map((star) => (
                  <StarIcon key={star} className="h-4 w-4" />
                ))}
              </span>
              <p className="text-sm text-cream/70">
                {business.rating} average from homeowners in and around Belvidere
              </p>
            </div>
            <blockquote className="mt-8 border-l-2 border-grass pl-6">
              <p className="font-display text-xl leading-snug sm:text-2xl">
                “The compliments we get are usually the same: the crew worked hard, the yard looked
                better than expected, and everything was cleaned up when they left.”
              </p>
              <footer className="mt-3 text-xs uppercase tracking-[0.16em] text-cream/55">
                Roberto Hernandez, Owner
              </footer>
            </blockquote>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-cream/60">
              Happy with a job we finished? Send us a note or leave a review. It is how a small
              family business keeps working in the same towns for years.
            </p>
          </div>

          <div className="rounded-lg border border-cream/15 bg-forest-deep/60 p-7">
            <p className="flex items-center gap-2 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-grass">
              <PinIcon className="h-4 w-4" />
              Where we work
            </p>
            <p className="mt-3 text-sm leading-relaxed text-cream/70">
              Based in Belvidere, Illinois, with crews working in the towns around it.
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {towns.map((town) => (
                <li key={town} className="flex items-center gap-2 text-sm text-cream/75">
                  <LeafIcon className="h-3.5 w-3.5 shrink-0 text-grass" />
                  {town}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-cream/50">
              Not sure if we cover your street? Call {business.phoneDisplay} and ask. If it is close
              to Belvidere, the answer is usually yes.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start gap-4 px-5 py-14 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <div>
            <p className="font-display text-2xl text-forest sm:text-3xl">
              Ready to get your property on the schedule?
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              Free estimates, no pressure, and a family business that answers the phone.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-moss"
            >
              Request an estimate
              <ArrowIcon className="h-4 w-4" />
            </Link>
            <a
              href={business.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-forest/25 px-6 py-3.5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-forest transition-colors hover:border-forest hover:bg-forest/5"
            >
              <PhoneIcon className="h-4 w-4" />
              {business.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
