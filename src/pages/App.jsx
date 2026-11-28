/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import React, { useEffect, useRef, useState } from 'react'
import { FaArrowUp, FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import { IoLogoInstagram, IoMdMail, IoLogoJavascript } from 'react-icons/io'
import Qualification from '../shared/components/Qualification'
import Work from '../shared/components/Work'
import ContactUs from '../shared/components/Contact'
import Technology from '../shared/components/Technology'
import Header from '../shared/components/Header'
import Loader from '../shared/components/Loader'
import FluidCursor from '../shared/components/FluidCursor'
import Gallery from '../shared/components/Gallery'
import Hero from '../shared/components/Hero'

import SmoothScroll from '../shared/components/SmoothScroll/SmoothScroll'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const logo = '/assets/images/gallery/img-18.jpeg'
const aboutImg = '/assets/images/gallery/profile-3.jpeg'

gsap.registerPlugin(ScrollTrigger)

/*
 * ----------------------------------------------------
 * ABOUT CONTENT
 * ----------------------------------------------------
 * Replace ABOUT_TEXT with your original About paragraph.
 * It is split into words for the scroll-reveal effect.
 */
const ABOUT_TEXT =
  "I build fast, scalable web experiences with React.js and Next.js, shaping interfaces that feel considered and hold up under load. I bring AI-driven workflows into how I design and ship, and I'm learning cyber-security so what I build is secure by default."

const ABOUT_FOCUS = [
  {
    title: 'React.js & Next.js',
    text: 'Scalable, SEO-friendly interfaces built to last.'
  },
  {
    title: 'Frontend Architecture',
    text: 'Structure that stays maintainable as products grow.'
  },
  {
    title: 'Performance',
    text: 'Fast loads and smooth interaction on every device.'
  },
  {
    title: 'AI Workflows',
    text: 'Prompting and automation built into how I deliver.'
  }
]

const ArrowUpRight = ({ className }) => (
  <svg
    className={className}
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth='2'
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
  >
    <path d='M7 17 17 7M8 7h9v9' />
  </svg>
)

function App () {
  const [text, setText] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [pageReady, setPageReady] = useState(false)

  const fullText = "Hi, I'm\nDhruv"
  const typingSpeed = 100

  const heroRef = useRef(null)
  const aboutRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const descRef = useRef(null)
  const btnRef = useRef(null)

  /*
   * ----------------------------------------------------
   * FORCE PAGE TO TOP ON REFRESH
   * ----------------------------------------------------
   */
  useEffect(() => {
    // Prevent browser from restoring previous scroll position
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    // Immediately move page to top
    window.scrollTo(0, 0)

    return () => {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'auto'
      }
    }
  }, [])

  /*
   * ----------------------------------------------------
   * HERO SPOTLIGHT
   * ----------------------------------------------------
   *
   * Moves a soft purple light and a light parallax with the cursor.
   * Writes CSS variables directly, so React never re-renders.
   * Skipped for touch devices and reduced-motion users.
   */
  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isTouch = window.matchMedia('(hover: none)').matches
    if (reduceMotion || isTouch) return

    let frame = null

    const handleMove = (e) => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top

        // Spotlight position
        hero.style.setProperty('--mx', `${x}px`)
        hero.style.setProperty('--my', `${y}px`)

        // Parallax, normalised to -1 ... 1
        hero.style.setProperty('--px', ((x / rect.width) * 2 - 1).toFixed(3))
        hero.style.setProperty('--py', ((y / rect.height) * 2 - 1).toFixed(3))

        frame = null
      })
    }

    hero.addEventListener('mousemove', handleMove)

    return () => {
      hero.removeEventListener('mousemove', handleMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  /*
   * ----------------------------------------------------
   * HERO ANIMATION
   * ----------------------------------------------------
   *
   * This does NOT run while loader is active.
   */
  useEffect(() => {
    if (isLoading) return

    /*
     * ScrollTrigger defaults
     */
    ScrollTrigger.defaults({
      toggleActions: 'play none none none',
      ease: 'power1.out'
    })

    /*
     * Fade-up elements
     */
    gsap.utils.toArray('.fade-up').forEach((el) => {
      gsap.fromTo(
        el,
        {
          opacity: 0,
          y: 50
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            end: 'bottom 10%',
            scrub: false
          }
        }
      )
    })

    /*
     * ----------------------------------------------------
     * HERO TYPING EFFECT
     * ----------------------------------------------------
     */
    let index = 0

    const timer = setInterval(() => {
      setText(fullText.slice(0, index + 1))
      index++

      if (index === fullText.length) {
        clearInterval(timer)
      }
    }, typingSpeed)

    /*
     * ----------------------------------------------------
     * HERO GSAP TIMELINE
     * ----------------------------------------------------
     *
     * One slow, orchestrated entrance:
     * frame -> badge -> title -> subtitle -> description
     * -> buttons -> contact strip -> scroll cue
     */
    const tl = gsap.timeline({
      defaults: {
        ease: 'power3.out'
      }
    })

    tl.fromTo('.hero-badge', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 1 })
      .fromTo(titleRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.4 }, '-=0.6')
      .fromTo(subtitleRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.1 }, '-=0.9')
      .fromTo(descRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.1 }, '-=0.8')
      .fromTo(btnRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1.1 }, '-=0.8')

    /*
     * ----------------------------------------------------
     * HERO VISUAL
     * ----------------------------------------------------
     *
     * Arch portrait is revealed upwards, then the
     * outline, ring and chips settle around it.
     */
    tl.fromTo(
      '.portrait-arch',
      { clipPath: 'inset(100% 0% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'power4.inOut' },
      0.2
    )
      .fromTo('.portrait-arch .home-img', { scale: 1.25 }, { scale: 1, duration: 2.2, ease: 'power3.out' }, 0.2)
      .fromTo('.arch-outline', { opacity: 0 }, { opacity: 0.7, duration: 1.4 }, 1.2)
      .fromTo('.hero-ring', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 1.1, ease: 'back.out(1.6)' }, 1.5)
      .fromTo('.hero-chip', { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.9, stagger: 0.2, ease: 'back.out(1.6)' }, 1.7)

    /*
     * ----------------------------------------------------
     * CONTACT STRIP + MARQUEE
     * ----------------------------------------------------
     */
    tl.fromTo('.my-info', { opacity: 0 }, { opacity: 1, duration: 1 }, 2)
      .fromTo('.my-info .info-item', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1, stagger: 0.25 }, '<')
      .fromTo('.hero-marquee', { opacity: 0 }, { opacity: 1, duration: 1.2 }, 1.6)

    /*
     * ----------------------------------------------------
     * PAGE IS NOW READY
     * ----------------------------------------------------
     *
     * The About section reads this value and starts
     * creating its ScrollTrigger animations.
     */
    setPageReady(true)

    /*
     * Give browser one frame to make the website visible
     * before refreshing ScrollTrigger positions.
     */
    requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    /*
     * CLEANUP
     */
    return () => {
      clearInterval(timer)

      tl.kill()
    }
  }, [isLoading])

  /*
   * ----------------------------------------------------
   * ABOUT ANIMATIONS
   * ----------------------------------------------------
   *
   * Starts only after the loader has finished (pageReady).
   * Scoped with gsap.context so everything is cleaned up together.
   */
  useEffect(() => {
    if (!pageReady || !aboutRef.current) return

    const ctx = gsap.context(() => {
      // Words light up as you scroll through the paragraph
      gsap.fromTo(
        '.about-word',
        { opacity: 0.15 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: {
            trigger: '.about-description',
            start: 'top 80%',
            end: 'bottom 45%',
            scrub: true
          }
        }
      )

      // Heading rises, hairline draws in
      gsap.fromTo(
        '.about-heading',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.about-heading', start: 'top 88%' }
        }
      )

      gsap.fromTo(
        '.about-rule',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.4,
          ease: 'power3.inOut',
          scrollTrigger: { trigger: '.about-rule', start: 'top 90%' }
        }
      )

      // Photo is revealed upwards
      gsap.fromTo(
        '.about-figure .about-img',
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.6,
          ease: 'power4.inOut',
          scrollTrigger: { trigger: '.about-figure', start: 'top 80%' }
        }
      )

      // Focus cells settle in one after another
      gsap.fromTo(
        '.about-cell',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.about-focus', start: 'top 88%' }
        }
      )

      gsap.fromTo(
        '.about-cta',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.about-cta', start: 'top 95%' }
        }
      )
    }, aboutRef)

    return () => ctx.revert()
  }, [pageReady])

  /*
   * ----------------------------------------------------
   * LOADER COMPLETE
   * ----------------------------------------------------
   */
  const handleLoaderComplete = () => {
    /*
     * Make sure we are at the very top before
     * showing the actual website.
     */
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    })

    /*
     * Hide loader
     */
    setIsLoading(false)
  }

  const currentYear = new Date().getFullYear()

  const SOCIALS = [
    {
      href: 'https://in.linkedin.com/in/dhruv-parmar-484636227',
      title: 'Dhruv Parmar | Linkedin',
      Icon: FaLinkedin
    },
    {
      href: 'https://www.instagram.com/dhan.parmar23/',
      title: 'Dhruv Parmar | Instagram',
      Icon: IoLogoInstagram
    },
    {
      href: 'https://www.instagram.com/jswithdhruv/',
      title: 'Js with Dhruv | Instagram',
      Icon: IoLogoJavascript
    },
    {
      href: 'https://github.com/dhruvparmar2310',
      title: 'Dhruv Parmar | Github',
      Icon: FaGithub
    }
  ]

  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  const handleCellMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--cx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--cy', `${e.clientY - r.top}px`)
  }
  return (
    <>
      {/* ------------------------------------------------
          SEO
      ------------------------------------------------ */}
      {/* ------------------------------------------------
          LOADER
      ------------------------------------------------ */}

      {isLoading && <Loader onLoaded={handleLoaderComplete} />}

      {/* ------------------------------------------------
          WEBSITE
          Hidden while loader is active
      ------------------------------------------------ */}
      <div
        style={{
          visibility: isLoading ? 'hidden' : 'visible',
          opacity: isLoading ? 0 : 1,
          transition: 'opacity 0.4s ease'
        }}
      >
        <Header />
        <main className='main'>
          <SmoothScroll>
            {/* =================================================
                HOME / HERO
            ================================================= */}
            <Hero heroRef={heroRef} titleRef={titleRef} subtitleRef={subtitleRef} descRef={descRef} btnRef={btnRef} text={text} portrait={logo} />

            {/* =================================================
                ABOUT

                Inline section. Its GSAP animations start
                only after the loader finishes (pageReady).
            ================================================= */}
            <section className='about' id='about' ref={aboutRef}>
              <div className='about-grid' aria-hidden='true' />
              <div className='about-glow' aria-hidden='true' />

              <div className='about-container container grid'>
                {/* ---------- Photo ---------- */}
                <div className='img-content about-figure'>
                  <div className='img-card'>
                    <div className='img-offset' aria-hidden='true' />
                    <span className='img-corner tl' aria-hidden='true' />
                    <span className='img-corner tr' aria-hidden='true' />
                    <span className='img-corner bl' aria-hidden='true' />
                    <span className='img-corner br' aria-hidden='true' />

                    <img src={aboutImg} alt='Dhruv Parmar' className='about-img' loading='lazy' />

                    <h3 className='myself-name'>Dhruv Parmar</h3>
                    <div className='img-caption'>Software Developer</div>
                  </div>
                </div>

                {/* ---------- Copy ---------- */}
                <div className='about-data'>
                  <h2 className='about-heading gradient-text'>About me</h2>
                  <div className='about-rule' aria-hidden='true' />

                  <p className='about-description'>
                    {ABOUT_TEXT.split(' ').map((word, i) => (
                      <span className='about-word' key={`${word}-${i}`}>
                        {word}
                      </span>
                    ))}
                  </p>

                  <div className='about-focus'>
                    {ABOUT_FOCUS.map((item, i) => (
                      <div className='about-cell' key={item.title} tabIndex={0}>
                        <span className='cell-index'>{String(i + 1).padStart(2, '0')}</span>

                        <div className='cell-main'>
                          <h3 className='cell-title'>{item.title}</h3>
                          <div className='cell-reveal'>
                            <p className='cell-text'>{item.text}</p>
                          </div>
                        </div>

                        <span className='cell-arrow-wrap'>
                          <ArrowUpRight className='cell-arrow' />
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className='about-cta'>
                    <a href='mailto:dhanparmar23@gmail.com' className='button'>
                      Let&apos;s work together
                    </a>
                    <a
                      href='https://in.linkedin.com/in/dhruv-parmar-484636227'
                      target='_blank'
                      rel='noreferrer'
                      className='button button-ghost'
                    >
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* =================================================
                OTHER SECTIONS
            ================================================= */}
            <Qualification />
            <Technology />
            <Work />
            <Gallery />
            <ContactUs />

            {/* =================================================
                FOOTER
            ================================================= */}
            <footer className='footer'>
              <div className='footer-bg'>
                {/* Back to top, sits on the vibranium line */}
                <button type='button' className='footer-top' onClick={scrollToTop} aria-label='Back to top'>
                  <FaArrowUp />
                </button>

                <div className='footer-container container'>
                  <div className='footer-brand'>
                    <span className='footer-name'>Dhruv Parmar</span>
                    <p className='footer-copy'>Copyright &#169; {currentYear}. All rights reserved.</p>
                  </div>

                  <div className='footer-socials'>
                    {SOCIALS.map(({ href, title, Icon }) => (
                      <div className='social-wrap' key={href}>
                        <a href={href} title={title} aria-label={title} target='_blank' className='social-link' rel='noreferrer'>
                          <Icon />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </footer>
          </SmoothScroll>
        </main>
      </div>
    </>
  )
}

export default App
