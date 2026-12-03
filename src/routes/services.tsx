import { createFileRoute } from '@tanstack/react-router'
import { canonicalUrl } from '../lib/canonical-url'
import siteMetadata from '../metadata.json'
import { PageShell } from '../components/site/page-shell'
import { ComingSoon, PlannedList } from '../components/site/coming-soon'

const meta = siteMetadata['/services']

export const Route = createFileRoute('/services')({
  head: () => {
    const canonical = canonicalUrl('/services')
    return {
      meta: [
        { title: meta.title },
        { name: 'description', content: meta.description },
      ],
      links: canonical ? [{ rel: 'canonical', href: canonical }] : [],
    }
  },
  component: ServicesPage,
})

const planned = [
  'Detailed write-ups for all ten services with photographs',
  'Seasonal cleanup details for spring and fall',
  'Sod, patio and small concrete project walkthroughs',
  'Bobcat machinery and equipment service details',
  'Winter snow removal plans and seasonal contracts',
  'Pricing guidance and what is included in an estimate',
]

function ServicesPage() {
  return (
    <PageShell>
      <ComingSoon
        title="The full services page is not built yet."
        intro="Every service is already listed on the homepage with photos and descriptions. This page will expand each one with what is included, how long it takes and how pricing works."
        planned={planned}
      />
      <PlannedList planned={planned} />
    </PageShell>
  )
}
