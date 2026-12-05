/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import React, { useEffect, useRef, useState } from 'react'
import FeaturedWork from '@/shared/components/FeaturedWork'
import HomeIntro from '@/shared/components/HomeIntro'
import HomeProcess from '@/shared/components/HomeProcess'
import Loader from '@/shared/components/Loader'
import Hero from '@/shared/components/Hero'
import HomeCta from '@/shared/components/HomeCTA'
import Expertise from '@/shared/components/Expertise'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const logo = '/assets/images/gallery/img-18.jpeg'
const aboutImg = '/assets/images/profile-3.jpeg'

gsap.registerPlugin(ScrollTrigger)

// The loader plays on the first home-page visit of a browser tab. Coming back to Home
// from another page (logo / "Home") skips it. Set to false to play it every time.
const LOADER_ONCE_PER_SESSION = true
const LOADER_KEY = 'portfolio-loader-seen'

function App () {
  const [text, setText] = useState('')
  // const [isLoading, setIsLoading] = useState(true)
  const [pageReady, setPageReady] = useState(false)

  const fullText = "Hi, I'm\nDhruv"
  const typingSpeed = 100

  const heroRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const descRef = useRef(null)
  const btnRef = useRef(null)
  const locRef = useRef(null)
  const progressRef = useRef(null)

  // Skip the loader when it has already played in this tab
  // useEffect(() => {
  //   if (LOADER_ONCE_PER_SESSION && sessionStorage.getItem(LOADER_KEY)) {
  //     setIsLoading(false)
  //   }
  // }, [])

  /*
   * FORCE PAGE TO TOP ON REFRESH
   */
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    window.scrollTo(0, 0)

    return () => {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'auto'
      }
    }
  }, [])

  /*
   * HERO SPOTLIGHT (unchanged)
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

        hero.style.setProperty('--mx', `${x}px`)
        hero.style.setProperty('--my', `${y}px`)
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
   * HERO ANIMATION (unchanged). Does NOT run while the loader is active.
   */
  useEffect(() => {
    // if (isLoading) return

    ScrollTrigger.defaults({
      toggleActions: 'play none none none',
      ease: 'power1.out'
    })

    // Fade-up elements (used by Expertise and the closing CTA)
    gsap.utils.toArray('.fade-up').forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 50 },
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

    // Hero typing effect
    let index = 0

    const timer = setInterval(() => {
      setText(fullText.slice(0, index + 1))
      index++

      if (index === fullText.length) {
        clearInterval(timer)
      }
    }, typingSpeed)

    // Hero GSAP timeline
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
      .fromTo(locRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1.1 }, '-=0.9')

    // Hero visual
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

    // Contact strip + marquee
    tl.fromTo('.my-info', { opacity: 0 }, { opacity: 1, duration: 1 }, 2)
      .fromTo('.my-info .info-item', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1, stagger: 0.25 }, '<')
      .fromTo('.hero-marquee', { opacity: 0 }, { opacity: 1, duration: 1.2 }, 1.6)

    // The sections below the hero read this value and create their ScrollTriggers
    setPageReady(true)

    requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    return () => {
      clearInterval(timer)

      tl.kill()
    }
  }, [])

  /*
   * PAGE PROGRESS LINE + LAYOUT REFRESH
   *
   * Runs after the child sections have created their triggers (children's effects run first),
   * then refreshes once more so pinned sections push everything below them correctly.
   */
  useEffect(() => {
    if (!pageReady) return

    const bar = progressRef.current
    const tween = bar
      ? gsap.to(bar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.3 }
      })
      : null

    let r2 = null
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => ScrollTrigger.refresh())
    })
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)

    return () => {
      cancelAnimationFrame(r1)
      if (r2) cancelAnimationFrame(r2)
      window.removeEventListener('load', onLoad)
      if (tween) {
        tween.scrollTrigger?.kill()
        tween.kill()
      }
    }
  }, [pageReady])

  /*
   * LOADER COMPLETE
   */
  const handleLoaderComplete = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    })

    if (LOADER_ONCE_PER_SESSION) sessionStorage.setItem(LOADER_KEY, '1')

    // setIsLoading(false)
  }

  return (
    <>
      {/* {isLoading && <Loader onLoaded={handleLoaderComplete} />} */}

      {/* Faded out while the loader is active (still in the HTML for search engines) */}
      <div
        style={{
          // opacity: isLoading ? 0 : 1,
          transition: 'opacity 0.4s ease'
        }}
      >
        <div className='page-progress' ref={progressRef} aria-hidden='true' />

        {/* 1. HERO (unchanged) */}
        <Hero heroRef={heroRef} titleRef={titleRef} subtitleRef={subtitleRef} descRef={descRef} btnRef={btnRef} locRef={locRef} text={text} portrait={logo} />

        {/* 2. INTRO: who I am, links to /about-me */}
        <HomeIntro ready={pageReady} portrait={aboutImg} />

        {/* 3. SELECTED WORK: pinned 3D fly-through, links to /my-works */}
        <FeaturedWork ready={pageReady} />

        {/* 4. WHAT I BUILD */}
        <Expertise />

        {/* 5. HOW I WORK */}
        <HomeProcess ready={pageReady} />

        {/* 6. CALL TO ACTION: links to /contact */}
        <HomeCta />
      </div>
    </>
  )
}

export default App