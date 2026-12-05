import Head from 'next/head'
import { useEffect } from 'react'
import SiteLayout from '@/shared/layouts/SiteLayout'
import { buildSchema, PAGE_URL, SEO } from '@/shared/data/about-data'
import { Chapters, Chrome, Contact, Faq, Hero, Journey, Manifesto, Reel, TechWall } from '@/shared/components/AboutMe'

export default function AboutMePage () {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [])

  return (
    <>
      <Head>
        <title>{SEO.title}</title>
        <meta name='description' content={SEO.description} />
        <link rel='canonical' href={PAGE_URL} />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <meta name='author' content='Dhruv Parmar' />
        <meta name='robots' content='index, follow, max-image-preview:large' />

        <meta property='og:type' content='profile' />
        <meta property='og:title' content={SEO.title} />
        <meta property='og:description' content={SEO.description} />
        <meta property='og:url' content={PAGE_URL} />
        <meta property='og:site_name' content='Dhruv Parmar' />
        <meta property='og:locale' content='en_IN' />
        <meta property='og:image' content={SEO.ogImage} />
        <meta property='og:image:alt' content='Dhruv Parmar, Senior Software Engineer' />
        <meta property='profile:first_name' content='Dhruv' />
        <meta property='profile:last_name' content='Parmar' />

        <meta name='twitter:card' content='summary_large_image' />
        <meta name='twitter:title' content={SEO.title} />
        <meta name='twitter:description' content={SEO.description} />
        <meta name='twitter:image' content={SEO.ogImage} />

        <script
          type='application/ld+json'
          key='about-jsonld'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSchema()) }}
        />
      </Head>

      <SiteLayout>
        <div className='cn'>
          <Hero />
          <Manifesto />
          <Chapters />
          <Journey />
          <TechWall />
          <Reel />
          {/* <Faq /> */}
          {/* <Contact /> */}
          {/* <Chrome /> */}
        </div>
      </SiteLayout>
    </>
  )
}