import Head from 'next/head'
import App from './App'
import { FEATURED_PROJECTS, SITE_URL } from '@/shared/data/home-projects'

const NAME = 'Dhruv Parmar'
const TITLE = 'Dhruv Parmar | React & Next.js Developer in Ahmedabad'
const DESCRIPTION =
  'Ahmedabad-based software developer with 3+ years building fast, accessible, SEO-friendly web apps in React.js and Next.js. See selected work.'
const OG_IMAGE = `${SITE_URL}/main-logo-2.png` // ideal size 1200x630

const PERSON_ID = `${SITE_URL}/#person`
const WEBSITE_ID = `${SITE_URL}/#website`
const PAGE_ID = `${SITE_URL}/#webpage`

/*
 * One @graph connects the website, the person, the page and the featured work,
 * so search engines understand how they relate.
 * Keep jobTitle in sync with what the page visibly says (Hero: "Software Developer").
 */
const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: SITE_URL,
      name: `${NAME} Portfolio`,
      inLanguage: 'en',
      publisher: { '@id': PERSON_ID }
    },
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: NAME,
      url: SITE_URL,
      image: OG_IMAGE,
      jobTitle: 'Software Developer',
      description: DESCRIPTION,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Ahmedabad',
        addressRegion: 'Gujarat',
        addressCountry: 'IN'
      },
      sameAs: [
        'https://www.linkedin.com/in/dhruv-parmar-484636227/',
        'https://github.com/dhruvparmar2310'
      ],
      knowsAbout: [
        'React.js',
        'Next.js',
        'JavaScript',
        'Frontend architecture',
        'Web performance',
        'Search engine optimization',
        'GSAP animation'
      ]
    },
    {
      '@type': 'ProfilePage',
      '@id': PAGE_ID,
      url: SITE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'en',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': PERSON_ID },
      mainEntity: { '@id': PERSON_ID },
      primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE }
    },
    {
      // Remove this block until FEATURED_PROJECTS holds your real projects
      '@type': 'ItemList',
      name: 'Selected work',
      itemListElement: FEATURED_PROJECTS.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'CreativeWork',
          name: project.title,
          description: project.summary,
          url: project.live || `${SITE_URL}${project.href}`,
          image: `${SITE_URL}${project.image}`,
          author: { '@id': PERSON_ID }
        }
      }))
    }
  ]
}

export default function Home () {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name='description' content={DESCRIPTION} />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <link rel='canonical' href={`${SITE_URL}/`} />
        <meta name='author' content={NAME} />
        <meta name='robots' content='index, follow, max-image-preview:large, max-snippet:-1' />
        <meta name='theme-color' content='#0a0a0e' />

        <meta property='og:type' content='website' />
        <meta property='og:site_name' content={NAME} />
        <meta property='og:locale' content='en_IN' />
        <meta property='og:title' content={TITLE} />
        <meta property='og:description' content={DESCRIPTION} />
        <meta property='og:url' content={`${SITE_URL}/`} />
        <meta property='og:image' content={OG_IMAGE} />
        <meta property='og:image:alt' content={`${NAME}, software developer in Ahmedabad`} />

        <meta name='twitter:card' content='summary_large_image' />
        <meta name='twitter:title' content={TITLE} />
        <meta name='twitter:description' content={DESCRIPTION} />
        <meta name='twitter:image' content={OG_IMAGE} />

        {/* Warm up the connections the fonts and first image need */}
        <link rel='preconnect' href='https://fonts.googleapis.com' />
        <link rel='preconnect' href='https://fonts.gstatic.com' crossOrigin='anonymous' />

        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </Head>
      <App />
    </>
  )
}