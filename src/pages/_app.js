
import 'bootstrap/dist/css/bootstrap.min.css'
import '../assets/scss/main.scss'
import '../styles/globals.scss'

import Header from '../shared/components/Header'
import Footer from '../shared/components/Footer'
import SmoothScroll from '../shared/components/SmoothScroll/SmoothScroll'

import { Syne, Poppins } from 'next/font/google'

const syne = Syne({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-syne',
  display: 'swap'
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-poppins',
  display: 'swap'
})

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <div className={`${syne.variable} ${poppins.variable}`}>
        <Header />

        <div className="app-shell">
          <main className="main">
            <SmoothScroll>
              <Component {...pageProps} />
            </SmoothScroll>
          </main>
        </div>

        <Footer />
      </div>
    </>
  )
}
