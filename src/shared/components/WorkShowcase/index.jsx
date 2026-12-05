import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faArrowUpRightFromSquare, faPlus } from '@fortawesome/free-solid-svg-icons'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { PROJECTS, STATS, SERVICES, PROCESS, FAQS } from '@/shared/data/work-data'

gsap.registerPlugin(ScrollTrigger)

// useLayoutEffect on the client (no first-paint flash), useEffect on the server (no warning)
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

const pad = (n) => String(n).padStart(2, '0')

// Fallback for browsers that ignore <details name>: close every other open question
const closeOtherFaqs = (e) => {
  const current = e.currentTarget
  if (!current.open) return
  current.parentElement
    .querySelectorAll('details[open]')
    .forEach((d) => { if (d !== current) d.open = false })
}

/* =====================================================================
   Project index: crawlable list of every project with a cursor preview
   ===================================================================== */
function ProjectIndex () {
  const listRef = useRef(null)
  const peekRef = useRef(null)
  const [hovered, setHovered] = useState(null)

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!canHover || !listRef.current || !peekRef.current) return undefined

    const peek = peekRef.current
    gsap.set(peek, { xPercent: -50, yPercent: -50 })
    const xTo = gsap.quickTo(peek, 'x', { duration: 0.55, ease: 'power3' })
    const yTo = gsap.quickTo(peek, 'y', { duration: 0.55, ease: 'power3' })

    const move = (e) => {
      xTo(e.clientX + 190)
      yTo(e.clientY)
    }
    const list = listRef.current
    list.addEventListener('mousemove', move)
    return () => list.removeEventListener('mousemove', move)
  }, [])

  return (
    <>
      <ul className='ws-index-list' ref={listRef} onMouseLeave={() => setHovered(null)}>
        {PROJECTS.map((p, i) => (
          <li key={p.slug}>
            <Link
              className='ws-index-row'
              href={`/projects/${p.slug}`}
              aria-label={`View ${p.title} project case study`}
              onMouseEnter={() => setHovered(i)}
              onFocus={() => setHovered(null)}
            // aria-label={`${p.title}, ${p.category}. Opens the live site in a new tab`}
            >
              <span className='ws-index-num'>{pad(i + 1)}</span>
              <span className='ws-index-name'>{p.title}</span>
              <span className='ws-index-cat'>{p.category}</span>
              <span className='ws-index-stack'>{p.tags.join(', ')}</span>
              <span className='ws-index-go' aria-hidden='true'>
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} size='xs' />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div
        ref={peekRef}
        className={`ws-peek ${hovered !== null ? 'is-on' : ''}`}
        aria-hidden='true'
      >
        {hovered !== null && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={PROJECTS[hovered].img} alt='' />
        )}
      </div>
    </>
  )
}

/* =====================================================================
   Page
   ===================================================================== */
export default function WorksShowcase () {
  const rootRef = useRef(null)
  const stageRef = useRef(null)
  const trackRef = useRef(null)
  const fillRef = useRef(null)
  const activeRef = useRef(0)
  const [active, setActive] = useState(0)

  useIsoLayoutEffect(() => {
    const root = rootRef.current
    const mm = gsap.matchMedia(root)

    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        wide: '(min-width: 768px)',
      },
      (self) => {
        const { motion, wide } = self.conditions
        // Reduced motion: keep the clean static stacked layout, no pinning, no tweens
        if (!motion) return undefined

        const cleanups = []

        /* ---------- 1. Hero: one orchestrated intro + scroll parallax ---------- */
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .from('.ws-hero-glow', { autoAlpha: 0, scale: 0.6, duration: 2.2 }, 0)
          .from('.ws-hero-line > span', { yPercent: 118, duration: 1.5, stagger: 0.14 }, 0.1)
          .from(
            '.ws-hero-lead, .ws-hero-stats > div, .ws-hero-cue',
            { autoAlpha: 0, y: 26, duration: 1.1, stagger: 0.09 },
            0.75
          )

        gsap.to('.ws-hero-inner', {
          yPercent: -14,
          autoAlpha: 0.15,
          ease: 'none',
          scrollTrigger: { trigger: '.ws-hero', start: 'top top', end: 'bottom top', scrub: true },
        })
        gsap.to('.ws-hero-glow', {
          yPercent: 35,
          scale: 1.35,
          ease: 'none',
          scrollTrigger: { trigger: '.ws-hero', start: 'top top', end: 'bottom top', scrub: true },
        })

        // Cursor-driven drift of the glow (fine pointers only)
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
          const orb = root.querySelector('.ws-hero-orb')
          const hero = root.querySelector('.ws-hero')
          const ox = gsap.quickTo(orb, 'x', { duration: 1.6, ease: 'power3' })
          const oy = gsap.quickTo(orb, 'y', { duration: 1.6, ease: 'power3' })
          const onMove = (e) => {
            ox((e.clientX / window.innerWidth - 0.5) * 140)
            oy((e.clientY / window.innerHeight - 0.5) * 90)
          }
          hero.addEventListener('mousemove', onMove)
          cleanups.push(() => hero.removeEventListener('mousemove', onMove))
        }

        /* ---------- 2. Gallery ---------- */
        const stage = stageRef.current
        const track = trackRef.current
        const fill = fillRef.current
        const panels = gsap.utils.toArray('.ws-panel', track)

        if (wide) {
          // ===== Pinned horizontal "wall": the section stays put, the track travels =====
          stage.classList.add('is-horizontal')
          const getDist = () => Math.max(0, track.scrollWidth - window.innerWidth)

          const scroller = gsap.to(track, {
            x: () => -getDist(),
            ease: 'none',
            scrollTrigger: {
              trigger: stage,
              pin: true,
              scrub: 0.8,
              start: 'top top',
              end: () => `+=${getDist()}`,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              // Add snap: { snapTo: 1 / (panels.length - 1), duration: { min: 0.2, max: 0.6 }, ease: 'power2.inOut' }
              // here if you prefer each project to lock into the centre.
              onUpdate: (st) => {
                gsap.set(fill, { scaleX: st.progress })
                const i = Math.round(st.progress * (panels.length - 1))
                if (i !== activeRef.current) {
                  activeRef.current = i
                  setActive(i)
                }
              },
            },
          })

          panels.forEach((panel) => {
            const frame = panel.querySelector('.ws-frame')
            const media = panel.querySelector('.ws-shot-media')
            const info = panel.querySelector('.ws-info')
            const ghost = panel.querySelector('.ws-ghost')

            // A fresh config per tween: GSAP writes defaults into the object it receives
            const trigger = () => ({
              trigger: panel,
              containerAnimation: scroller,
              start: 'left right',
              end: 'right left',
              scrub: true,
            })

            // The 3D wall: panels turn toward the centre, settle flat, then swing away
            gsap.set(frame, { transformPerspective: 1500 })
            gsap
              .timeline({ scrollTrigger: trigger(), defaults: { ease: 'none' } })
              .fromTo(frame, { rotateY: -24, z: -240, scale: 0.88 }, { rotateY: 0, z: 0, scale: 1, duration: 1 })
              .to(frame, { rotateY: 24, z: -240, scale: 0.88, duration: 1 })

            // Parallax layers moving at different speeds create depth
            gsap.fromTo(media, { xPercent: -7, scale: 1.2 }, { xPercent: 7, scale: 1.2, ease: 'none', scrollTrigger: trigger() })
            gsap.fromTo(info, { xPercent: 38 }, { xPercent: -38, ease: 'none', scrollTrigger: trigger() })
            gsap.fromTo(ghost, { xPercent: 22 }, { xPercent: -22, ease: 'none', scrollTrigger: trigger() })
            gsap
              .timeline({ scrollTrigger: trigger(), defaults: { ease: 'none' } })
              .fromTo(info, { autoAlpha: 0.15 }, { autoAlpha: 1, duration: 0.45 })
              .to(info, { autoAlpha: 1, duration: 0.1 })
              .to(info, { autoAlpha: 0.15, duration: 0.45 })
          })

          // Keyboard users: focusing a link in an off-screen panel scrolls the page to it
          const onFocusIn = (e) => {
            const idx = panels.findIndex((p) => p.contains(e.target))
            const st = scroller.scrollTrigger
            if (idx < 0 || !st) return
            const y = st.start + (st.end - st.start) * (idx / (panels.length - 1))
            window.scrollTo({ top: y, behavior: 'smooth' })
          }
          track.addEventListener('focusin', onFocusIn)

          cleanups.push(() => {
            track.removeEventListener('focusin', onFocusIn)
            stage.classList.remove('is-horizontal')
            gsap.set(fill, { clearProps: 'all' })
          })
        } else {
          // ===== Mobile: vertical stack, each frame tilts up into place with image parallax =====
          panels.forEach((panel) => {
            const frame = panel.querySelector('.ws-frame')
            const media = panel.querySelector('.ws-shot-media')
            const info = panel.querySelector('.ws-info')

            gsap.set(frame, { transformPerspective: 1000 })
            gsap.fromTo(
              frame,
              { rotateX: 16, y: 40, scale: 0.94 },
              {
                rotateX: 0,
                y: 0,
                scale: 1,
                ease: 'none',
                scrollTrigger: { trigger: panel, start: 'top 92%', end: 'top 45%', scrub: true },
              }
            )
            gsap.fromTo(
              media,
              { yPercent: -7, scale: 1.18 },
              {
                yPercent: 7,
                scale: 1.18,
                ease: 'none',
                scrollTrigger: { trigger: panel, start: 'top bottom', end: 'bottom top', scrub: true },
              }
            )
            gsap.from(info, {
              autoAlpha: 0,
              y: 28,
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: { trigger: info, start: 'top 90%', once: true },
            })
          })
        }

        /* ---------- 3. Process: the line draws as you scroll (it encodes the sequence) ---------- */
        gsap.fromTo(
          '.ws-process-list',
          { '--p': 0 },
          {
            '--p': 1,
            ease: 'none',
            scrollTrigger: { trigger: '.ws-process-list', start: 'top 78%', end: 'bottom 62%', scrub: true },
          }
        )

        /* ---------- 4. CTA: same line-mask reveal as the hero, glow drifts upward ---------- */
        gsap.from('.ws-cta-line > span', {
          yPercent: 115,
          duration: 1.3,
          stagger: 0.12,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.ws-cta', start: 'top 70%', once: true },
        })
        gsap.fromTo(
          '.ws-cta-glow',
          { yPercent: 18 },
          {
            yPercent: -18,
            ease: 'none',
            scrollTrigger: { trigger: '.ws-cta', start: 'top bottom', end: 'bottom top', scrub: true },
          }
        )

        return () => cleanups.forEach((fn) => fn())
      }
    )

    // Fonts change text metrics, so recalculate pin distances once they load
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh())
    }

    return () => mm.revert()
  }, [])

  return (
    <div className='ws' ref={rootRef}>
      {/* ============ HERO ============ */}
      <section className='ws-hero'>
        <div className='ws-hero-glow' aria-hidden='true'>
          <div className='ws-hero-orb' />
        </div>

        <div className='ws-hero-inner'>
          <h1 className='ws-hero-title'>
            <span className='ws-hero-line'><span>Selected</span></span>{' '}
            <span className='ws-hero-line ws-hero-line--2'><span>work</span></span>
          </h1>

          <div className='ws-hero-meta'>
            <p className='ws-hero-lead'>
              React and Next.js websites, web apps and publishing platforms by
              Dhruv Parmar. Every project below is live, so you can open it and
              try it yourself.
            </p>

            <dl className='ws-hero-stats'>
              {STATS.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{pad(s.value)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className='ws-hero-cue' aria-hidden='true'>
          <span>Scroll to see the work</span>
          <i />
        </div>
      </section>

      {/* ============ GALLERY (pinned, horizontal on tablet and desktop) ============ */}
      <section className='ws-gallery' aria-labelledby='ws-gallery-title'>
        <div className='ws-stage' ref={stageRef}>
          <div className='ws-stage-head'>
            <h2 id='ws-gallery-title' className='ws-stage-title'>Featured projects</h2>
            <p className='ws-stage-count' aria-hidden='true'>
              <strong>{pad(active + 1)}</strong> / {pad(PROJECTS.length)}
            </p>
          </div>

          <div className='ws-track' ref={trackRef}>
            {PROJECTS.map((p, i) => (
              <article
                className='ws-panel'
                key={p.slug}
                aria-labelledby={`ws-title-${p.slug}`}
              >
                <span className='ws-ghost' aria-hidden='true'>{pad(i + 1)}</span>

                <div className='ws-panel-inner'>
                  <Link
                    className='ws-frame'
                    href={`/projects/${p.slug}`}
                    aria-label={`View ${p.title} project details`}
                    tabIndex={-1}
                    aria-hidden='true'
                  >
                    <span className='ws-frame-clip'>
                      <span className='ws-frame-in'>
                        <span className='ws-frame-bar'>
                          <i /><i /><i />
                          <em>{p.host}</em>
                        </span>
                        <span className='ws-shot'>
                          <span className='ws-shot-media'>
                            <Image
                              src={p.img}
                              alt=''
                              fill
                              sizes='(max-width: 767px) 92vw, (max-width: 1280px) 62vw, 800px'
                              quality={82}
                              loading={i < 3 ? 'eager' : 'lazy'}
                            />
                          </span>
                        </span>
                      </span>
                    </span>
                  </Link>

                  <div className='ws-info'>
                    <p className='ws-category'>{p.category}</p>
                    <h3 className='ws-title' id={`ws-title-${p.slug}`}>{p.title}</h3>
                    <p className='ws-desc'>{p.description}</p>
                    <ul className='ws-tags' aria-label='Built with'>
                      {p.tags.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                    <a
                      className='ws-link'
                      href={p.link}
                      target='_blank'
                      rel='noopener noreferrer'
                      aria-label={`Open ${p.title} live site in a new tab`}
                    >
                      Open live site
                      <FontAwesomeIcon icon={faArrowUpRightFromSquare} size='xs' />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className='ws-stage-foot' aria-hidden='true'>
            <span className='ws-progress'><span ref={fillRef} /></span>
            <span className='ws-hint'>Keep scrolling to move sideways</span>
          </div>
        </div>
      </section>

      {/* ============ ALL PROJECTS INDEX ============ */}
      <section className='ws-section ws-index' aria-labelledby='ws-index-title'>
        <div className='ws-container'>
          <h2 id='ws-index-title' className='ws-section-title'>All projects</h2>
          <p className='ws-section-lead'>
            Everything above in one list. Open any row to visit the live site.
          </p>
          <ProjectIndex />
        </div>
      </section>

      {/* ============ WHAT I CAN BUILD ============ */}
      <section className='ws-section ws-services' aria-labelledby='ws-services-title'>
        <div className='ws-container'>
          <h2 id='ws-services-title' className='ws-section-title'>What I can build for you</h2>
          <p className='ws-section-lead'>
            Each project above falls into one of these four kinds of work.
          </p>
          <div className='ws-services-grid'>
            {SERVICES.map((s) => (
              <div className='ws-service' key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section className='ws-section ws-process' aria-labelledby='ws-process-title'>
        <div className='ws-container'>
          <h2 id='ws-process-title' className='ws-section-title'>How a project runs</h2>
          <p className='ws-section-lead'>
            Four steps, from the first conversation to a live site.
          </p>
          <ol className='ws-process-list'>
            {PROCESS.map((s, i) => (
              <li key={s.title}>
                <span className='ws-process-num'>{pad(i + 1)}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className='ws-section ws-faq' aria-labelledby='ws-faq-title'>
        <div className='ws-container'>
          <h2 id='ws-faq-title' className='ws-section-title'>Questions people ask</h2>
          <p className='ws-section-lead'>
            Quick answers about the work, the tools and how to get started.
          </p>

          {/* Native <details>: works without JS, answers stay in the markup for SEO.
              name='ws-faq' makes browsers keep only one open; onToggle covers older browsers. */}
          <div className='ws-faq-list'>
            {FAQS.map((f, i) => (
              <details
                key={f.q}
                className='ws-faq-item'
                name='ws-faq'
                open={i === 0}
                onToggle={closeOtherFaqs}
              >
                <summary>
                  <span>{f.q}</span>
                  <FontAwesomeIcon icon={faPlus} className='ws-faq-icon' />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className='ws-cta' aria-labelledby='ws-cta-title'>
        <div className='ws-cta-panel'>
          <div className='ws-cta-in'>
            <div className='ws-cta-glow' aria-hidden='true' />

            <div className='ws-cta-content'>
              <h2 className='ws-cta-title' id='ws-cta-title'>
                <span className='ws-cta-line'><span>Let's build</span></span>{' '}
                <span className='ws-cta-line'><span>something</span></span>{' '}
                <span className='ws-cta-line'><span>remarkable.</span></span>
              </h2>

              <p className='ws-cta-text'>
                Have an idea, an opportunity or a problem worth solving? Tell
                me what you want to build and I will reply with next steps.
              </p>

              <div className='ws-cta-actions'>
                <Link href='/connect-me' className='ws-btn ws-btn--solid'>
                  Let's talk
                  <FontAwesomeIcon icon={faArrowRight} />
                </Link>
                <a
                  href='/assets/files/Dhruv-Parmar-Resume.pdf'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='ws-btn ws-btn--ghost'
                >
                  Download resume
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} size='xs' />
                </a>
              </div>
            </div>

            <div className='ws-cta-foot'>
              <span>Dhruv Parmar, software engineer</span>
              <span>React, Next.js and GSAP</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}