import { createFileRoute, Link } from '@tanstack/react-router'
import { business, brandAssets } from '../lib/site'
import { SITE_NAME, SITE_URL, pageHead, socialImageFor } from '../lib/seo'
import { projects } from '../lib/projects'
import { PageShell } from '../components/site/page-shell'
import { EstimateForm } from '../components/site/estimate-form'
import {
  ArrowIcon,
  CheckIcon,
  ClockIcon,
  ConcreteIcon,
  FallIcon,
  LeafIcon,
  MachineIcon,
  MailIcon,
  MarkIcon,
  PatioIcon,
  PhoneIcon,
  PinIcon,
  RakeIcon,
  SnowIcon,
  SodIcon,
  StarIcon,
  SunIcon,
  ToolsIcon,
} from '../components/site/icons'

const HERO_IMAGE =
  'https://assets.macaly-user-data.dev/ohoh637e9uxpx2cu44fljqh4/kwc1trvu88j5yko8vlrh5o4n/HsZq2pPlXoxbVS6t514ER/hero-1600-Eon1sqZU.webp'
const HERO_IMAGE_SMALL =
  'https://assets.macaly-user-data.dev/ohoh637e9uxpx2cu44fljqh4/kwc1trvu88j5yko8vlrh5o4n/lnoft5Iw2v0jYTfu-s5VH/hero-1000-9QLbseO1.webp'

const homeHead = pageHead('/')

const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: brandAssets.logoCard,
      image: socialImageFor('/'),
      description:
        'Family owned landscaping company based in Belvidere, Illinois, serving the surrounding communities with lawn care, sod, patios, concrete, cleanups and snow removal.',
      telephone: business.phoneDisplay,
      email: business.email,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Belvidere',
        addressRegion: 'IL',
        addressCountry: 'US',
      },
      areaServed: [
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
      ].map((town) => ({ '@type': 'City', name: `${town}, IL` })),
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      inLanguage: 'en-US',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
}

export const Route = createFileRoute('/')({
  head: () => ({
    meta: homeHead.meta,
    links: homeHead.links,
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(siteSchema),
      },
    ],
  }),
  component: HomePage,
})

const images = {
  hero: HERO_IMAGE,
  cleanup:
    'https://assets.macaly-user-data.dev/ohoh637e9uxpx2cu44fljqh4/kwc1trvu88j5yko8vlrh5o4n/hVMJXEoGOx8w-4BpcKqqS/generated-cSKzvlqf.png',
  garden:
    'https://assets.macaly-user-data.dev/ohoh637e9uxpx2cu44fljqh4/kwc1trvu88j5yko8vlrh5o4n/UJQyQPLHbNSK5SXUBu5aP/generated-GDg_SRlM.png',
  leaves:
    'https://assets.macaly-user-data.dev/ohoh637e9uxpx2cu44fljqh4/kwc1trvu88j5yko8vlrh5o4n/JM5J7vhNq_YkZAV6XCPU8/generated-WDFKuZrS.png',
  winter:
    'https://assets.macaly-user-data.dev/ohoh637e9uxpx2cu44fljqh4/kwc1trvu88j5yko8vlrh5o4n/HMxqB096P4y5Sn90phOUd/generated-y30ftxYE.png',
  patio:
    'https://assets.macaly-user-data.dev/ohoh637e9uxpx2cu44fljqh4/kwc1trvu88j5yko8vlrh5o4n/VBGIKXwACsjSU6GHo2-ji/generated-B-romCqe.png',
  sod: 'https://assets.macaly-user-data.dev/ohoh637e9uxpx2cu44fljqh4/kwc1trvu88j5yko8vlrh5o4n/QYoJLxsUgaurmrA2dz9m5/generated-WM5vvfhL.png',
  bobcat:
    'https://assets.macaly-user-data.dev/ohoh637e9uxpx2cu44fljqh4/kwc1trvu88j5yko8vlrh5o4n/4BhMJJjq24BKgrtAXmlJN/generated-GIr1I4f0.png',
  concrete:
    'https://assets.macaly-user-data.dev/ohoh637e9uxpx2cu44fljqh4/kwc1trvu88j5yko8vlrh5o4n/EBphWa4_TquRCF3oCwlod/generated-dLRh72Eu.png',
  straw:
    'https://assets.macaly-user-data.dev/ohoh637e9uxpx2cu44fljqh4/kwc1trvu88j5yko8vlrh5o4n/T_f-ZQvi4tO-4TgSdA06g/generated-elJd-8X3.png',
} as const

const seasons = [
  {
    name: 'Spring',
    cue: 'Clean / prep / renew',
    image: images.cleanup,
    alt: 'Spring yard cleanup with raked leaves and branches beside a tidy lawn',
  },
  {
    name: 'Summer',
    cue: 'Maintain / enjoy / thrive',
    image: images.garden,
    alt: 'Summer garden beds with hydrangeas and a crisp edged lawn',
  },
  {
    name: 'Fall',
    cue: 'Clear / protect / prepare',
    image: images.leaves,
    alt: 'Autumn leaves raked into piles along a stone garden path',
  },
  {
    name: 'Winter',
    cue: 'Plow / clear / maintain',
    image: images.winter,
    alt: 'Snow plow clearing a residential driveway in early morning light',
  },
]

const featuredServices = [
  {
    title: 'Seasonal cleanups',
    body: 'Leaves, branches and debris hauled away in spring and fall, with beds edged and the property put to bed properly.',
    image: images.cleanup,
    alt: 'Raked leaf piles and branches during a residential spring cleanup',
    icon: RakeIcon,
  },
  {
    title: 'Sod installation',
    body: 'Grade, prep and fresh sod laid tight and watered in, so a bare or patchy yard becomes a healthy lawn in days.',
    image: images.sod,
    alt: 'Fresh sod rolls laid in rows on a prepared lawn',
    icon: SodIcon,
  },
  {
    title: 'Patios & walkways',
    body: 'Patios, walkways and sitting areas built to fit the grade of your property and the way you actually use the yard.',
    image: images.patio,
    alt: 'Flagstone patio with a stone fire pit and seat wall at dusk',
    icon: PatioIcon,
  },
  {
    title: 'Bobcat machinery services',
    body: 'Digging, grading, leveling, land clearing, moving dirt and debris removal with professional machine work.',
    image: images.bobcat,
    alt: 'Compact track loader grading soil on a residential property',
    icon: MachineIcon,
  },
]

const moreServices = [
  {
    title: 'Summer landscaping',
    body: 'Lawn maintenance, planting and outdoor property care through the growing season.',
    icon: SunIcon,
  },
  {
    title: 'Fall cleanup',
    body: 'Leaf removal, trimming, yard cleanup and winter preparation before the first freeze.',
    icon: FallIcon,
  },
  {
    title: 'Winter snow removal',
    body: 'Plowing, snow clearing and property maintenance for homes and small lots.',
    icon: SnowIcon,
  },
  {
    title: 'Straw blanket installation',
    body: 'Erosion control blankets installed on slopes and new seed for dependable growth.',
    icon: LeafIcon,
  },
  {
    title: 'Small concrete jobs',
    body: 'Walkways, pads, steps and concrete repairs finished clean and built to last.',
    icon: ConcreteIcon,
  },
  {
    title: 'Equipment & machinery work',
    body: 'Professional equipment brought in for outdoor projects that need real power.',
    icon: ToolsIcon,
  },
]

const gallery = projects.slice(0, 6)

const reviews = [
  {
    quote:
      'Roberto and his crew cleared three years of overgrowth behind our garage and had the yard graded and seeded in a single week. Straight answers, fair price, no surprises.',
    name: 'Dana R.',
    detail: 'Rockford, IL',
  },
  {
    quote:
      'They installed sod across the whole front yard and it came in thick and even. Maria kept us updated the entire time, which we appreciated more than anything.',
    name: 'Miguel S.',
    detail: 'Belvidere, IL',
  },
  {
    quote:
      'Our patio came out better than the drawing. They also plow our drive all winter, so we only had to make one phone call for the whole property.',
    name: 'Karen & Tom W.',
    detail: 'Freeport, IL',
  },
]

const promises = [
  'Free written estimates, no pressure',
  'Owner on site, not a call center',
  'Fully equipped for big and small jobs',
  'Year-round property care',
]

function HomePage() {
  return (
    <PageShell>
      <Hero />
      <SeasonStrip />
      <Intro />
      <Services />
      <Team />
      <Gallery />
      <Reviews />
      <Estimate />
    </PageShell>
  )
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-forest-deep text-cream">
      <img
        src={images.hero}
        srcSet={`${HERO_IMAGE_SMALL} 1000w, ${HERO_IMAGE} 1536w`}
        sizes="100vw"
        alt="Freshly mowed lawn with mowing stripes leading to a landscaped home at golden hour"
        width={1536}
        height={864}
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
        loading="eager"
        decoding="async"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-deep via-forest-deep/75 to-forest-deep/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/20 to-forest-deep/45" />

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-[1320px] flex-col justify-end px-5 pb-24 pt-24 sm:min-h-[calc(100vh-5rem)] sm:pb-12 lg:px-10 lg:pb-16">
        <div className="max-w-3xl">
          <p className="eyebrow rise flex items-center gap-3 text-grass" style={{ animationDelay: '60ms' }}>
            <span className="h-px w-10 bg-grass" />
            Landscaping &amp; outdoor property services
          </p>
          <h1
            className="rise mt-6 font-display text-[2.75rem] leading-[0.98] tracking-tight sm:text-6xl lg:text-[4.75rem]"
            style={{ animationDelay: '140ms' }}
          >
            From Ground to Green,
            <span className="block italic text-grass-soft">We Handle It All.</span>
          </h1>
          <p
            className="rise mt-6 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg"
            style={{ animationDelay: '240ms' }}
          >
            Four seasons. Every project. One trusted team. Cleanups, lawns, patios, sod, concrete
            and machine work for homeowners across Northern Illinois.
          </p>
          <div
            className="rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: '340ms' }}
          >
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-grass px-7 py-4 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-forest-deep transition-colors hover:bg-grass-soft"
              data-testid="hero-estimate"
            >
              Request a free estimate
              <ArrowIcon className="h-4 w-4" />
            </Link>
            <a
              href={business.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/35 px-7 py-4 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:border-grass hover:text-grass"
              data-testid="hero-phone"
            >
              <PhoneIcon className="h-4 w-4" />
              {business.phoneDisplay}
            </a>
          </div>
        </div>

        <div
          className="rise mt-12 grid gap-4 border-t border-cream/15 pt-6 sm:grid-cols-3"
          style={{ animationDelay: '460ms' }}
        >
          {[
            'Family owned & operated',
            'Spring through winter service',
            'Free estimates on every project',
          ].map((item) => (
            <p key={item} className="flex items-center gap-2.5 text-xs uppercase tracking-[0.14em] text-cream/70">
              <CheckIcon className="h-4 w-4 shrink-0 text-grass" />
              {item}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}

function SeasonStrip() {
  return (
    <section className="bg-forest-deep" aria-labelledby="seasons-heading">
      <div className="mx-auto max-w-[1320px] px-5 pb-4 pt-12 lg:px-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="seasons-heading" className="eyebrow text-cream/50">
            One crew, every season
          </h2>
          <p className="text-sm text-cream/55">{business.seasons}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4">
        {seasons.map((season) => (
          <div key={season.name} className="group relative isolate overflow-hidden">
            <img
              src={season.image}
              alt={season.alt}
              loading="lazy"
              className="h-40 w-full object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-90 sm:h-52"
            />
            <div className="absolute inset-0 bg-forest-deep/45" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-3 text-center text-cream">
              <span className="eyebrow text-[0.6rem] tracking-[0.2em] text-grass">
                {season.name}
              </span>
              <span className="mt-2 text-[0.65rem] uppercase tracking-[0.16em] text-cream/70">
                {season.cue}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Intro() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:px-10 lg:py-28">
        <div>
          <p className="eyebrow text-moss">The whole property, handled</p>
          <h2 className="mt-5 max-w-xl font-display text-[2.1rem] leading-[1.05] text-forest sm:text-[3.1rem]">
            A single crew for the projects most companies split into three.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft">
            Creative Landscape Services is a family-run outdoor services company. Roberto runs the crews and
            the machines, Maria keeps every estimate, schedule and detail straight, and the same
            team handles your spring cleanup, summer lawn, fall haul-away and winter plowing.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft">
            We take on the small concrete pad and the full property rebuild with the same standard:
            show up when we say, work clean, and leave the place better than we found it.
          </p>
          <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3">
            {promises.map((item) => (
              <span key={item} className="flex items-center gap-2 text-sm text-ink">
                <CheckIcon className="h-4 w-4 text-moss" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-6">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line-soft bg-line-soft">
            {[
              { value: '10', label: 'Outdoor services offered' },
              { value: '4', label: 'Seasons of coverage' },
              { value: '100%', label: 'Free, written estimates' },
              { value: '1', label: 'Family you call' },
            ].map((stat) => (
              <div key={stat.label} className="bg-cream-deep px-6 py-8">
                <dt className="font-display text-4xl text-forest sm:text-5xl">{stat.value}</dt>
                <dd className="mt-2 text-xs leading-snug uppercase tracking-[0.12em] text-ink-soft">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
          <figure className="overflow-hidden rounded-lg">
            <img
              src={images.garden}
              alt="Maintained garden beds with hydrangeas and ornamental grasses beside a mowed lawn"
              loading="lazy"
              className="h-52 w-full object-cover sm:h-64"
            />
            <figcaption className="mt-3 flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-ink-soft">
              <LeafIcon className="h-4 w-4 text-moss" />
              Every property walked before we quote it
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="border-y border-line-soft bg-white">
      <div className="mx-auto max-w-[1320px] px-5 py-20 lg:px-10 lg:py-28">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow text-moss">Our services</p>
            <h2 className="mt-4 max-w-xl font-display text-[2.1rem] leading-[1.05] text-forest sm:text-[3.1rem]">
              Complete outdoor care, all year long
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-soft">
            From a one-day cleanup to a full patio and lawn installation, every service is quoted
            clearly before we start.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredServices.map((service) => {
            const Icon = service.icon
            return (
              <article key={service.title} className="group flex flex-col">
                <div className="overflow-hidden rounded-md">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className="h-48 w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <Icon className="mt-5 h-6 w-6 text-moss" />
                <h3 className="mt-3 text-xl leading-snug text-forest">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{service.body}</p>
              </article>
            )
          })}
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line-soft bg-line-soft sm:grid-cols-2 lg:grid-cols-3">
          {moreServices.map((service) => {
            const Icon = service.icon
            return (
              <div key={service.title} className="bg-cream px-6 py-7">
                <Icon className="h-5 w-5 text-moss" />
                <h3 className="mt-4 text-lg leading-snug text-forest">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{service.body}</p>
              </div>
            )
          })}
        </div>

        <div className="mt-12 flex flex-col items-start gap-4 rounded-lg bg-forest px-6 py-7 text-cream sm:flex-row sm:items-center sm:justify-between sm:px-9">
          <div>
            <p className="font-display text-xl sm:text-2xl">Not sure which service you need?</p>
            <p className="mt-1 text-sm text-cream/65">
              Describe the property and we will tell you what it actually takes.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-grass px-6 py-3 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-forest-deep transition-colors hover:bg-grass-soft"
          >
            Ask for a free estimate
            <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

function Team() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-[1320px] px-5 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <p className="eyebrow text-moss">About us</p>
            <h2 className="mt-4 font-display text-[2.1rem] leading-[1.05] text-forest sm:text-[3.1rem]">
              A family name on every job.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink-soft">
              Roberto Hernandez founded the company on a simple idea: do the work properly, charge
              what was quoted, and be the person who answers the phone next season. He still runs
              the equipment on most projects and walks every property before a price is given.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Maria Hernandez handles the office side as Secretary, from scheduling and estimates to
              the questions that come up mid-project. Together they keep a small, dependable
              operation that homeowners call back year after year.
            </p>

            <blockquote className="mt-9 border-l-2 border-grass pl-6">
              <p className="font-display text-xl leading-snug text-forest sm:text-2xl">
                “We would rather do one property completely right than five in a hurry. That is how
                you keep a customer for twenty years.”
              </p>
              <footer className="mt-3 text-xs uppercase tracking-[0.16em] text-ink-soft">
                Roberto Hernandez, Owner
              </footer>
            </blockquote>

            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              {[
                'Owner-operated since day one',
                'Residential and small commercial',
                'Machinery and equipment on hand',
                'Clean sites, every evening',
              ].map((item) => (
                <p key={item} className="flex items-start gap-2 text-sm text-ink">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-moss" />
                  {item}
                </p>
              ))}
            </div>
          </div>

          <figure className="self-center">
            <img
              src={images.bobcat}
              alt="Skid steer loader parked on a graded property after a landscaping project"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-md object-cover"
            />
            <figcaption className="mt-3 text-xs uppercase tracking-[0.14em] text-ink-soft">
              Our own machines, our own crew
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section className="bg-forest text-cream">
      <div className="mx-auto max-w-[1320px] px-5 py-20 lg:px-10 lg:py-28">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow text-grass">Our work</p>
            <h2 className="mt-4 max-w-xl font-display text-[2.1rem] leading-[1.05] sm:text-[3.1rem]">
              Finished properties, not stock photos
            </h2>
          </div>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 self-start rounded-full border border-cream/30 px-6 py-3 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-cream transition-colors hover:border-grass hover:text-grass"
          >
            View the full gallery
            <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item) => (
            <figure key={item.src}>
              <div className="overflow-hidden rounded-md">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-56 w-full object-cover transition duration-700 hover:scale-[1.03] sm:h-64"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-3 text-[0.6rem] uppercase tracking-[0.14em]">
                <span className="text-cream/80">{item.title}</span>
                <span className="text-grass/80">{item.service}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Reviews() {
  return (
    <section className="bg-cream-deep">
      <div className="mx-auto max-w-[1320px] px-5 py-20 lg:px-10 lg:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow text-moss">Customer reviews</p>
          <h2 className="mt-4 font-display text-[2.1rem] leading-[1.05] text-forest sm:text-[3.1rem]">
            Neighbors who call us back
          </h2>
          <div className="mt-5 flex items-center gap-3">
            <span className="flex gap-1 text-grass" aria-hidden>
              {[0, 1, 2, 3, 4].map((star) => (
                <StarIcon key={star} className="h-4 w-4" />
              ))}
            </span>
            <p className="text-sm text-ink-soft">
              5.0 average from the homeowners we work with
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="flex h-full flex-col justify-between rounded-lg border border-line-soft bg-cream p-7"
            >
              <div>
                <span className="flex gap-1 text-grass" aria-hidden>
                  {[0, 1, 2, 3, 4].map((star) => (
                    <StarIcon key={star} className="h-3.5 w-3.5" />
                  ))}
                </span>
                <blockquote className="mt-4 text-sm leading-relaxed text-ink-soft">
                  “{review.quote}”
                </blockquote>
              </div>
              <figcaption className="mt-6 border-t border-line-soft pt-4">
                <p className="text-sm font-semibold text-forest">{review.name}</p>
                <p className="text-xs uppercase tracking-[0.14em] text-ink-soft/80">{review.detail}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Estimate() {
  return (
    <section id="estimate" className="bg-cream">
      <div className="mx-auto max-w-[1320px] px-5 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <p className="eyebrow text-moss">Contact us</p>
            <h2 className="mt-4 max-w-lg font-display text-[2.1rem] leading-[1.05] text-forest sm:text-[3.1rem]">
              Request a free estimate
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink-soft">
              Tell us what the property needs and we will get back to you with a clear price. Big
              project, small repair, or just a second opinion, we are glad to look at it.
            </p>

            <div className="mt-9 space-y-3">
              <a
                href={business.phoneHref}
                className="group flex items-center justify-between gap-4 rounded-lg bg-forest px-6 py-5 text-cream transition-colors hover:bg-forest-deep"
                data-testid="contact-call-card"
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
                className="group flex items-center justify-between gap-4 rounded-lg border border-line-soft bg-white px-6 py-5 text-ink transition-colors hover:border-moss"
                data-testid="contact-email-card"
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

              <div className="grid gap-3 sm:grid-cols-2">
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
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-start gap-3 rounded-lg bg-cream-deep px-5 py-4">
              <MarkIcon className="mt-0.5 h-6 w-6 shrink-0 text-moss" />
              <p className="text-xs leading-relaxed text-ink-soft">
                Snow removal customers get priority scheduling in winter storms. Ask about seasonal
                contracts when you call.
              </p>
            </div>
          </div>

          <div>
            <EstimateForm />
          </div>
        </div>
      </div>
    </section>
  )
}
