import { Link } from '@tanstack/react-router'
import { brandAssets, business, navLinks } from '../../lib/site'
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from './icons'

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep text-cream">
      <div className="mx-auto max-w-[1320px] px-5 py-14 lg:px-10 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={brandAssets.logoEmblem}
                alt="Creative Hardscape & Landscape logo"
                className="h-12 w-12 rounded-[3px] object-cover ring-1 ring-cream/20"
              />
              <span>
                <span className="block font-display text-2xl leading-none">Creative</span>
                <span className="mt-1.5 block text-[0.55rem] font-semibold uppercase tracking-[0.24em] text-cream/55">
                  Hardscape &amp; Landscape
                </span>
              </span>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/65">
              A family-run outdoor property company serving Northern Illinois in every season.
              Cleanups, lawns, hardscapes, sod, concrete and machine work, all handled by one
              trusted crew.
            </p>
            <p className="mt-6 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-grass">
              From ground to green, we handle it all.
            </p>
          </div>

          <div>
            <h2 className="eyebrow text-cream/45">Explore</h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-cream/75 transition-colors hover:text-grass"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-cream/45">Get in touch</h2>
            <ul className="mt-5 space-y-4 text-sm text-cream/75">
              <li>
                <a
                  href={business.phoneHref}
                  className="flex items-start gap-3 transition-colors hover:text-grass"
                >
                  <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-grass" />
                  {business.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${business.email}`}
                  className="flex items-start gap-3 break-all transition-colors hover:text-grass"
                >
                  <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-grass" />
                  {business.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-grass" />
                <span>{business.serviceArea}</span>
              </li>
              <li className="flex items-start gap-3">
                <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-grass" />
                <span>{business.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-cream/10 pt-6 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {business.legalName}. All rights reserved.
          </p>
          <p>
            Owner: {business.owner} · Secretary: {business.secretary}
          </p>
        </div>
      </div>
    </footer>
  )
}

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-cream/15 bg-forest-deep/95 p-2.5 backdrop-blur sm:hidden">
      <a
        href={business.phoneHref}
        className="flex items-center justify-center gap-2 rounded-full border border-cream/30 px-3 py-2.5 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-cream"
        data-testid="mobile-call"
      >
        <PhoneIcon className="h-4 w-4" />
        Call Now
      </a>
      <Link
        to="/contact"
        className="flex items-center justify-center rounded-full bg-grass px-3 py-2.5 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-forest-deep"
      >
        Free Estimate
      </Link>
    </div>
  )
}
