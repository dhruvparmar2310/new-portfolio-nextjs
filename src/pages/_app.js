import 'bootstrap/dist/css/bootstrap.min.css'
import '../assets/scss/main.scss'
import '../styles/globals.scss'

import Header from '../shared/components/Header'
import Footer from '../shared/components/Footer'
import SmoothScroll from '../shared/components/SmoothScroll/SmoothScroll'
import { useRouter } from 'next/router'
import { useEffect } from 'react'
import { Syne, Poppins } from 'next/font/google'

// Syne — headings and display typography
const syne = Syne({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

// Poppins — body typography
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-poppins',
  display: 'swap',
})

/*
 * App shell, shared by EVERY page (home included):
 *
 *   <Header />            fixed at the top, stays mounted between pages
 *   .app-shell            full-height column
 *     <main>              the page content (smooth scroll wraps it)
 *     <Footer />          always at the bottom: on short pages it sits at the
 *                         bottom of the screen, on long pages it follows the content
 *
 * Pages only render their own content. Layout CSS: `.app-shell` in helper/_base.scss.
 */
export default function MyApp ({ Component, pageProps }) {
  const router = useRouter();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [router.asPath]);
  return (
    <>
      <Header />
      <div className={`app-shell ${syne.variable} ${poppins.variable}`}>
        <main className='main'>
          <SmoothScroll>
            <Component {...pageProps} />
          </SmoothScroll>
        </main>
      </div>
        <Footer />
    </>
  )
}