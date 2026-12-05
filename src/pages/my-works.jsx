import Head from 'next/head'
import SiteLayout from '@/shared/layouts/SiteLayout'
import { SITE, buildJsonLd } from '@/shared/data/work-data'
import WorksShowcase from '@/shared/components/WorkShowcase'

const TITLE = 'React & Next.js Portfolio: Selected Projects | Dhruv Parmar'
const DESCRIPTION =
  'Selected React.js and Next.js projects by Dhruv Parmar: business websites, research publications, interactive web apps and real-time multiplayer games.'

// Escape "<" so the JSON can never close the <script> tag early
const jsonLd = JSON.stringify(buildJsonLd()).replace(/</g, '\\u003c')

export default function MyWorksPage () {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name='description' content={DESCRIPTION} key='description' />
        <link rel='canonical' href={SITE.pageUrl} key='canonical' />
        <meta name='viewport' content='width=device-width, initial-scale=1' key='viewport' />
        <meta name='author' content={SITE.name} key='author' />
        <meta name='robots' content='index, follow, max-image-preview:large, max-snippet:-1' key='robots' />

        {/* Open Graph */}
        <meta property='og:type' content='website' key='og:type' />
        <meta property='og:site_name' content={SITE.name} key='og:site_name' />
        <meta property='og:locale' content='en_US' key='og:locale' />
        <meta property='og:title' content={TITLE} key='og:title' />
        <meta property='og:description' content={DESCRIPTION} key='og:description' />
        <meta property='og:url' content={SITE.pageUrl} key='og:url' />
        <meta property='og:image' content={SITE.ogImage} key='og:image' />
        <meta property='og:image:alt' content='Dhruv Parmar, software engineer: selected web projects' key='og:image:alt' />

        {/* Twitter / X */}
        <meta name='twitter:card' content='summary_large_image' key='twitter:card' />
        <meta name='twitter:title' content={TITLE} key='twitter:title' />
        <meta name='twitter:description' content={DESCRIPTION} key='twitter:description' />
        <meta name='twitter:image' content={SITE.ogImage} key='twitter:image' />

        {/* Structured data: Person, WebSite, CollectionPage, Breadcrumb, ItemList, FAQPage */}
        <script
          type='application/ld+json'
          key='ld-json'
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
      </Head>

      <SiteLayout>
        <WorksShowcase />
      </SiteLayout>
    </>
  )
}