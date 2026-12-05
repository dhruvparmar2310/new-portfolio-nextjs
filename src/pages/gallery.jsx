import Head from 'next/head'
import SiteLayout from '@/shared/layouts/SiteLayout'
import Gallery from '@/shared/components/Gallery'

export default function GalleryPage () {
  return (
    <>
      <Head>
        <title>Gallery | Dhruv Parmar</title>
        <meta name='description' content="A gallery of captured moments by Dhruv Parmar: portraits, travel and everyday frames." />
        <link rel='canonical' href='https://dhanparmar.netlify.app/gallery' />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <meta name='author' content='Dhruv Parmar' />
        <meta name='robots' content='index, follow, max-image-preview:large' />
        <meta property='og:title' content='Gallery | Dhruv Parmar' />
        <meta property='og:description' content="A gallery of captured moments by Dhruv Parmar: portraits, travel and everyday frames." />
        <meta property='og:url' content='https://dhanparmar.netlify.app/gallery' />
        <meta property='og:site_name' content='Dhruv Parmar' />
        <meta property='og:image' content='https://dhanparmar.netlify.app/main-logo-2.png' />
        <meta property='og:type' content='website' />
        <meta name='twitter:card' content='summary_large_image' />
      </Head>

      <SiteLayout>
        <Gallery isPage />
      </SiteLayout>
    </>
  )
}