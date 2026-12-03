import type { ReactNode } from 'react'
import { MobileCallBar, SiteFooter } from './site-footer'
import { SiteHeader } from './site-header'

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <MobileCallBar />
      <div className="h-16 sm:hidden" aria-hidden />
    </div>
  )
}
