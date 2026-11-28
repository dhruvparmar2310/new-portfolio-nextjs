import Head from 'next/head'
import App from '../shared/components/App'

export default function Home() {
  return (
    <>
      <Head>
        <title>Dhruv Parmar - Portfolio</title>
        <meta name="description" content="Welcome to Dhruv Parmar's portfolio. I'm a skilled React.js developer creating scalable, optimized, and SEO-friendly web applications." />
        <link rel="canonical" href="https://dhanparmar.netlify.app/" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="keywords" content="Dhruv Parmar, React Developer, Next.js Developer, Frontend Developer, Portfolio, jswithdhruv" />
        <meta name="author" content="Dhruv Parmar" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta property="og:title" content="Dhruv Parmar | Senior Software Engineer" />
        <meta property="og:description" content="Frontend specialist crafting responsive, SEO-friendly web apps using React and Next.js." />
        <meta property="og:url" content="https://dhanparmar.netlify.app/" />
        <meta property="og:site_name" content="Dhruv Parmar" />
        <meta property="og:image" content="https://dhanparmar.netlify.app/main-logo-2.png" />
        <meta property="og:image:alt" content="Dhruv Parmar | Senior Software Engineer" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Dhruv Parmar | Senior Software Engineer" />
        <meta name="twitter:description" content="Senior Software Engineer specializing in React and Next.js." />
        <meta name="twitter:image" content="https://dhanparmar.netlify.app/main-logo-2.png" />
      </Head>
      <App />
    </>
  )
}
