import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { brandAssets, business, navLinks } from '../../lib/site'
import { ArrowIcon, CloseIcon, MenuIcon, PhoneIcon } from './icons'

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-forest-deep/95 text-cream backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 px-5 sm:h-20 lg:px-10">
        <Link
          to="/"
          className="group flex items-center gap-3"
          aria-label={`${business.legalName} home`}
          data-testid="header-logo"
        >
          <img
            src={brandAssets.logoEmblem}
            alt=""
            className="h-10 w-10 rounded-[3px] object-cover ring-1 ring-cream/25 sm:h-11 sm:w-11"
          />
          <span className="leading-none">
            <span className="block font-display text-[1.05rem] tracking-tight text-cream sm:text-xl">
              Creative
            </span>
            <span className="mt-1 block text-[0.5rem] font-semibold uppercase tracking-[0.2em] text-cream/60 sm:text-[0.55rem] sm:tracking-[0.24em]">
              Hardscape &amp; Landscape
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-cream/70 transition-colors hover:text-grass"
              activeProps={{ className: 'text-grass' }}
              activeOptions={{ exact: link.to === '/' }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href={business.phoneHref}
            className="hidden items-center gap-2 text-sm font-medium text-cream/85 transition-colors hover:text-grass sm:flex"
            data-testid="header-phone"
          >
            <PhoneIcon className="h-4 w-4" />
            {business.phoneDisplay}
          </a>
          <Link
            to="/contact"
            className="hidden items-center gap-2 rounded-full bg-grass px-5 py-2.5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-forest-deep transition-colors hover:bg-grass-soft sm:inline-flex"
            data-testid="header-estimate"
          >
            Free Estimate
            <ArrowIcon className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 text-cream transition-colors hover:border-grass hover:text-grass lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            data-testid="header-menu-toggle"
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-cream/10 bg-forest-deep lg:hidden">
          <nav className="mx-auto flex max-w-[1320px] flex-col px-5 py-3" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="border-b border-cream/10 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-cream/80 last:border-b-0 hover:text-grass"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 py-4">
              <a
                href={business.phoneHref}
                className="flex items-center justify-center gap-2 rounded-full border border-cream/25 px-5 py-3 text-sm font-semibold text-cream"
              >
                <PhoneIcon className="h-4 w-4" />
                {business.phoneDisplay}
              </a>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-grass px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] text-forest-deep"
              >
                Request a Free Estimate
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
