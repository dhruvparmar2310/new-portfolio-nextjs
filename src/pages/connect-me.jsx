import Head from 'next/head'
import SiteLayout from '@/shared/layouts/SiteLayout'
import ContactUs from '@/shared/components/Contact'

const SITE_URL = 'https://dhanparmar.netlify.app'
const PAGE_URL = `${SITE_URL}/contact`
const TITLE = 'Contact Dhruv Parmar | React & Next.js Developer in Ahmedabad'
const DESCRIPTION =
  'Have a project in mind? Contact Dhruv Parmar, a React.js and Next.js developer in Ahmedabad, by email, WhatsApp or the project form.'
const OG_IMAGE = `${SITE_URL}/main-logo-2.png` // ideal size 1200x630

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ContactPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#person` },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` }
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: PAGE_URL }
      ]
    },
    {
      // Same @id as the home page, so search engines treat it as one person
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Dhruv Parmar',
      url: SITE_URL,
      email: 'mailto:dhanparmar23@gmail.com',
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'project enquiries',
        email: 'dhanparmar23@gmail.com',
        availableLanguage: ['English', 'Hindi', 'Gujarati']
      }
    }
  ]
}

export default function ConnectMe () {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name='description' content={DESCRIPTION} />
        <link rel='canonical' href={PAGE_URL} />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <meta name='author' content='Dhruv Parmar' />
        <meta name='robots' content='index, follow, max-image-preview:large, max-snippet:-1' />
        <meta name='theme-color' content='#0a0a0e' />

        <meta property='og:type' content='website' />
        <meta property='og:site_name' content='Dhruv Parmar' />
        <meta property='og:locale' content='en_IN' />
        <meta property='og:title' content={TITLE} />
        <meta property='og:description' content={DESCRIPTION} />
        <meta property='og:url' content={PAGE_URL} />
        <meta property='og:image' content={OG_IMAGE} />
        <meta property='og:image:alt' content='Dhruv Parmar, software developer in Ahmedabad' />

        <meta name='twitter:card' content='summary_large_image' />
        <meta name='twitter:title' content={TITLE} />
        <meta name='twitter:description' content={DESCRIPTION} />
        <meta name='twitter:image' content={OG_IMAGE} />

        <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      </Head>

      <SiteLayout>
        <ContactUs isPage />
      </SiteLayout>
    </>
  )
}