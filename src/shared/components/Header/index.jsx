import { faBars, faMoon, faSun, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Button } from 'react-bootstrap'
const logo = '/assets/images/logo-purple-trans.png'
import useMediaQuery from '../../hooks/useMediaQuery'
// import { CiLight } from 'react-icons/ci'
import { MdLightMode } from 'react-icons/md'
import gsap from 'gsap'

// { id: 'home', label: 'Home' } and { id: 'services', label: 'Services' } were commented out in the original
// `href` = opens a separate page. No `href` = scrolls to a section (on the home page,
// or on any page that has an element with that id).
const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'about', label: 'About', href: '/about-me' },
  { id: 'work', label: 'Works', href: '/my-works' },
  // { id: 'clicks', label: 'Gallery', href: '/gallery' },
  { id: 'contact', label: 'Contact', href: '/connect-me' }
]

// Which nav item is highlighted on each separate page
const PAGE_SECTIONS = {
  '/about-me': 'about',
  '/my-works': 'work',
  '/projects/[slug]': 'work',
  '/my-works/[slug]': 'work',
  '/gallery': 'clicks',
  '/connect-me': 'contact',
}

const SECTION_IDS = NAV_LINKS.filter((link) => !link.href).map((link) => link.id)

const Header = () => {
  const router = useRouter()
  const [currentSection, setCurrentSection] = useState('home')
  const [show, setShow] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const progressRef = useRef(null)
  const width = useMediaQuery('(max-width: 1024px)')
  const [mode, setMode] = useState(false)
  const [themeLoaded, setThemeLoaded] = useState(false)

  const handleModeClick = () => {
    const newMode = !mode
    setMode(newMode)

    document.cookie = `theme-mode=${newMode}; path=/; max-age=31536000; SameSite=Lax`
  }

  useEffect(() => {
    if (show && width) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [width, show])

  useEffect(() => {
    const themeCookie = document.cookie
      .split('; ')
      .find((row) => row.startsWith('theme-mode='))

    const savedMode = themeCookie
      ? themeCookie.split('=')[1] === 'true'
      : false

    setMode(savedMode)
    setThemeLoaded(true)
  }, [])

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!show) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setShow(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [show])

  useEffect(() => {
    // Wait for the saved theme, so moving between pages does not flash the default theme
    if (!themeLoaded) return

    if (mode) {
      document.body.classList.add('light')
      document.body.classList.remove('dark')
    } else {
      document.body.classList.add('dark')
      document.body.classList.remove('light')
    }

    localStorage.setItem('theme-mode', mode)
  }, [mode, themeLoaded])

  // Section links: scroll if the section is on this page, otherwise go to it on the home page
  const handleClick = (e, data) => {
    e.preventDefault()
    const section = document.getElementById(data)

    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
      setCurrentSection(data)
    } else {
      router.push(`/#${data}`)
    }

    setShow(false)
  }

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    // Page-level highlight: each page lights up its own nav item
    const baseSection =
      PAGE_SECTIONS[router.pathname] ||
      (router.pathname.startsWith('/projects/') ? 'work' : 'home')

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120

      // Last section (that exists on this page) the scroll position has passed
      let active = baseSection
      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id)
        if (el && scrollPosition >= el.offsetTop) active = id
      })
      setCurrentSection(active)

      setScrolled(window.scrollY >= 30)

      // Vibranium scroll-progress line (updated directly, no re-render)
      if (progressRef.current) {
        const max = document.documentElement.scrollHeight - window.innerHeight
        const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0
        progressRef.current.style.transform = `scaleX(${ratio})`
      }
    }

    handleScroll()
    window?.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [router.pathname])

  const roll = (label) => (
    <span className='rolling-text' aria-label={label}>
      <span className='roll-top' aria-hidden='true'>
        {label.split('').map((ch, i) => (
          <span className='char' key={i}>{ch === ' ' ? '\u00A0' : ch}</span>
        ))}
      </span>
      <span className='roll-bottom' aria-hidden='true'>
        {label.split('').map((ch, i) => (
          <span className='char' key={i}>{ch === ' ' ? '\u00A0' : ch}</span>
        ))}
      </span>
    </span>
  )

  useEffect(() => {
    const cleanups = []

    const ctx = gsap.context(() => {
      document.querySelectorAll('.nav-item').forEach((item) => {
        const top = item.querySelectorAll('.roll-top .char')
        const bottom = item.querySelectorAll('.roll-bottom .char')
        if (!top.length) return // skips the theme button item

        gsap.set(bottom, { yPercent: 100 })

        const tl = gsap
          .timeline({ paused: true })
          .to(top, { yPercent: -100, duration: 0.4, ease: 'power3.inOut', stagger: 0.02 }, 0)
          .to(bottom, { yPercent: 0, duration: 0.4, ease: 'power3.inOut', stagger: 0.02 }, 0)

        const play = () => tl.play()
        const reverse = () => tl.reverse()

        item.addEventListener('mouseenter', play)
        item.addEventListener('mouseleave', reverse)
        cleanups.push(() => {
          item.removeEventListener('mouseenter', play)
          item.removeEventListener('mouseleave', reverse)
        })
      })
    })

    return () => {
      cleanups.forEach((fn) => fn())
      ctx.revert()
    }
  }, [])
  return (
    <>
      {/* Vibranium scroll progress */}
      <div className='scroll-progress' aria-hidden='true'>
        <span ref={progressRef} />
      </div>

      <div className='mobile-nav-logo'>
        <Link href='/' className='logo-text'>
          <img src={logo} alt='Dhruv Parmar' loading='lazy' />
        </Link>
      </div>
      <button
        type='button'
        className='nav-toggle'
        id='nav-toggle'
        aria-label={show ? 'Close menu' : 'Open menu'}
        aria-expanded={show}
        aria-controls='header'
        onClick={() => setShow(!show)}
      >
        <FontAwesomeIcon icon={show ? faXmark : faBars} />
      </button>
      <header className={`header-content ${show ? 'show-header' : ''} ${scrolled ? 'scrolled' : ''}`} id='header'>
        <nav className='nav'>
          <div className='nav-logo'>
            <Link href='/' className='logo-text'>
              <img src={logo} alt='Dhruv Parmar' loading='lazy' />
            </Link>
          </div>

          <div className='nav-menu'>
            <div className='menu'>
              <ul className='nav-list'>
                {NAV_LINKS.map(({ id, label, href }) => {
                  const linkProps = {
                    className: `nav-link ${currentSection === id ? 'active' : ''}`,
                    'aria-current': currentSection === id ? 'true' : undefined
                  }

                  return (
                    <li className='nav-item' key={id}>
                      {href
                        ? (
                          <Link href={href} {...linkProps} onClick={() => setShow(false)}>
                            {roll(label)}
                          </Link>
                        )
                        : (
                          <a href={`/#${id}`} {...linkProps} onClick={(e) => handleClick(e, id)}>
                            {roll(label)}
                          </a>
                        )}
                    </li>
                  )
                })}
                <li className='nav-item'>
                  <div className='theme-mode-mobile'>
                    <Button type='button' variant='primary' className='modeBtn' onClick={handleModeClick} aria-label='Toggle theme'>
                      {mode ? <FontAwesomeIcon icon={faSun} /> : <FontAwesomeIcon icon={faMoon} />}
                    </Button>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className='theme-mode'>
            <Button type='button' variant='primary' className={`modeBtn ${mode ? 'light-mode' : 'dark-mode'}`} onClick={handleModeClick} aria-label='Toggle theme'>
              {/* {mode ? <FontAwesomeIcon icon={faSun} /> : <FontAwesomeIcon icon={faMoon} />} */}
              {mode ? <MdLightMode /> : <MdLightMode />}
            </Button>
          </div>
        </nav>
      </header>
    </>
  )
}

export default Header