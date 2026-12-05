import React, { useEffect, useLayoutEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faArrowRight, faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// useLayoutEffect in the browser (no first-paint flash), useEffect on the server (no warning)
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

// Splits text into masked words that can rise into view. Real spaces keep the text readable without JS.
const Words = ({ text, inner }) =>
    text.split(' ').map((word, i) => (
        <React.Fragment key={`${word}-${i}`}>
            <span className='pd-word'>
                <span className={inner}>{word}</span>
            </span>{' '}
        </React.Fragment>
    ))

const ProjectDetails = ({ project, details, next }) => {
    const rootRef = useRef(null)
    const progressRef = useRef(null)

    const gallery = details.gallery || []
    const features = details.features || []
    const stack = details.stack || project.tags || []
    const liveUrl = details.liveUrl || project.link
    const cover = gallery[0] || { src: project.img, alt: `${project.title} website preview` }
    const marqueeItems = stack.length
        ? Array.from({ length: Math.ceil(8 / stack.length) }).flatMap(() => stack)
        : []

    useIsoLayoutEffect(() => {
        const root = rootRef.current
        if (!root) return undefined

        const mm = gsap.matchMedia(root)

        mm.add(
            {
                motion: '(prefers-reduced-motion: no-preference)',
                wide: '(min-width: 768px)',
                fine: '(hover: hover) and (pointer: fine)'
            },
            (self) => {
                const { motion, wide, fine } = self.conditions
                // Reduced motion: keep the clean, static layout (everything is visible by default)
                if (!motion) return undefined

                /* ---------- 0. Reading progress ---------- */
                gsap.to(progressRef.current, {
                    scaleX: 1,
                    ease: 'none',
                    scrollTrigger: { start: 0, end: 'max', scrub: 0.3 }
                })

                /* ---------- 1. Hero: one orchestrated entrance + scroll parallax ---------- */
                gsap
                    .timeline({ defaults: { ease: 'expo.out' } })
                    .from('.pd-hero-glow', { autoAlpha: 0, scale: 0.6, duration: 2.2 }, 0)
                    .from('.pd-title-word', { yPercent: 118, duration: 1.5, stagger: 0.1 }, 0.15)
                    .from(
                        '.pd-back, .pd-hero-meta, .pd-subtitle, .pd-facts > *',
                        { autoAlpha: 0, y: 24, duration: 1.1, stagger: 0.08 },
                        0.65
                    )

                gsap.to('.pd-hero-inner', {
                    yPercent: -10,
                    autoAlpha: 0.2,
                    ease: 'none',
                    scrollTrigger: { trigger: '.pd-hero', start: 'top top', end: 'bottom top', scrub: true }
                })

                gsap.to('.pd-hero-glow', {
                    yPercent: 30,
                    scale: 1.3,
                    ease: 'none',
                    scrollTrigger: { trigger: '.pd-hero', start: 'top top', end: 'bottom top', scrub: true }
                })

                // Cursor-driven drift of the glow (fine pointers only)
                let onMove = null
                const hero = root.querySelector('.pd-hero')
                if (fine && hero) {
                    const orb = root.querySelector('.pd-hero-orb')
                    const ox = gsap.quickTo(orb, 'x', { duration: 1.6, ease: 'power3' })
                    const oy = gsap.quickTo(orb, 'y', { duration: 1.6, ease: 'power3' })
                    onMove = (e) => {
                        ox((e.clientX / window.innerWidth - 0.5) * 140)
                        oy((e.clientY / window.innerHeight - 0.5) * 100)
                    }
                    hero.addEventListener('pointermove', onMove)
                }

                /* ---------- 2. Cover: the screen tilts up from the floor and settles flat ---------- */
                gsap.fromTo(
                    '.pd-cover-frame',
                    { rotateX: 16, scale: 0.9, yPercent: 5, transformPerspective: 1400, transformOrigin: '50% 100%' },
                    {
                        rotateX: 0,
                        scale: 1,
                        yPercent: 0,
                        ease: 'none',
                        scrollTrigger: { trigger: '.pd-cover', start: 'top 95%', end: 'top 35%', scrub: true }
                    }
                )

                gsap.fromTo(
                    '.pd-cover-img',
                    { yPercent: -5, scale: 1.14 },
                    {
                        yPercent: 5,
                        ease: 'none',
                        scrollTrigger: { trigger: '.pd-cover', start: 'top bottom', end: 'bottom top', scrub: true }
                    }
                )

                /* ---------- 3. Overview: words light up as you read ---------- */
                gsap.fromTo(
                    '.pd-statement-word',
                    { opacity: 0.18 },
                    {
                        opacity: 1,
                        ease: 'none',
                        stagger: 0.1,
                        scrollTrigger: { trigger: '.pd-statement', start: 'top 80%', end: 'bottom 50%', scrub: true }
                    }
                )

                /* ---------- 4. Challenge and approach ---------- */
                gsap.utils.toArray('.pd-row').forEach((row) => {
                    const trigger = { trigger: row, start: 'top 80%', toggleActions: 'play none none none' }
                    gsap.fromTo(
                        row.querySelector('.pd-row-line'),
                        { scaleX: 0 },
                        { scaleX: 1, duration: 1.4, ease: 'power3.inOut', scrollTrigger: trigger }
                    )
                    gsap.fromTo(
                        row.querySelectorAll('.pd-row-head, .pd-row-text'),
                        { opacity: 0, y: 36 },
                        { opacity: 1, y: 0, duration: 1.1, stagger: 0.15, ease: 'power3.out', scrollTrigger: trigger }
                    )
                })

                /* ---------- 5. Features: cards stack and the earlier ones recede ---------- */
                const cards = gsap.utils.toArray('.pd-feature')
                cards.forEach((card, i) => {
                    gsap.fromTo(
                        card.querySelector('.pd-feature-inner'),
                        { y: 60, opacity: 0 },
                        {
                            y: 0,
                            opacity: 1,
                            duration: 1,
                            ease: 'power3.out',
                            scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' }
                        }
                    )

                    const following = cards[i + 1]
                    if (wide && following) {
                        gsap.to(card, {
                            scale: 0.92,
                            opacity: 0.45,
                            transformOrigin: '50% 0%',
                            ease: 'none',
                            scrollTrigger: { trigger: following, start: 'top 80%', end: 'top 20%', scrub: true }
                        })
                    }
                })

                /* ---------- 6. Technology strip: speeds up with scroll and follows its direction ---------- */
                const track = root.querySelector('.pd-marquee-track')
                if (track) {
                    const loop = gsap.to(track, { xPercent: -50, ease: 'none', duration: 40, repeat: -1 })
                    ScrollTrigger.create({
                        trigger: '.pd-stack',
                        start: 'top bottom',
                        end: 'bottom top',
                        onUpdate: (st) => {
                            const boost = 1 + Math.min(Math.abs(st.getVelocity()) / 300, 5)
                            loop.timeScale(st.direction * boost)
                            gsap.to(loop, { timeScale: st.direction, duration: 1, ease: 'power3.out', overwrite: true })
                        }
                    })
                }

                gsap.fromTo(
                    '.pd-stack-list li',
                    { opacity: 0, y: 20 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.9,
                        stagger: 0.08,
                        ease: 'power3.out',
                        scrollTrigger: { trigger: '.pd-stack-list', start: 'top 90%', toggleActions: 'play none none none' }
                    }
                )

                /* ---------- 7. Gallery ---------- */
                gsap.utils.toArray('.pd-shot').forEach((shot) => {
                    gsap.fromTo(
                        shot,
                        { clipPath: 'inset(14% 0% 0% 0%)', opacity: 0 },
                        {
                            clipPath: 'inset(0% 0% 0% 0%)',
                            opacity: 1,
                            duration: 1.4,
                            ease: 'power4.out',
                            scrollTrigger: { trigger: shot, start: 'top 85%', toggleActions: 'play none none none' }
                        }
                    )
                    gsap.fromTo(
                        shot.querySelector('.pd-shot-img'),
                        { yPercent: -6, scale: 1.12 },
                        {
                            yPercent: 6,
                            ease: 'none',
                            scrollTrigger: { trigger: shot, start: 'top bottom', end: 'bottom top', scrub: true }
                        }
                    )
                })

                /* ---------- 8. Closing call to action ---------- */
                gsap.fromTo(
                    '.pd-end-in > *',
                    { opacity: 0, y: 36 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 1.1,
                        stagger: 0.12,
                        ease: 'power3.out',
                        scrollTrigger: { trigger: '.pd-end', start: 'top 80%', toggleActions: 'play none none none' }
                    }
                )

                /* ---------- 9. Next project ---------- */
                if (next) {
                    gsap.fromTo(
                        '.pd-next-word',
                        { yPercent: 115 },
                        {
                            yPercent: 0,
                            duration: 1.3,
                            stagger: 0.08,
                            ease: 'expo.out',
                            scrollTrigger: { trigger: '.pd-next', start: 'top 70%', toggleActions: 'play none none none' }
                        }
                    )
                    gsap.fromTo(
                        '.pd-next-bg',
                        { yPercent: -12, scale: 1.2 },
                        {
                            yPercent: 12,
                            ease: 'none',
                            scrollTrigger: { trigger: '.pd-next', start: 'top bottom', end: 'bottom top', scrub: true }
                        }
                    )
                }

                // Images and fonts can change the layout after the first paint
                const refresh = () => ScrollTrigger.refresh()
                window.addEventListener('load', refresh)
                if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh)

                return () => {
                    window.removeEventListener('load', refresh)
                    if (onMove && hero) hero.removeEventListener('pointermove', onMove)
                }
            }
        )

        return () => mm.revert()
    }, [])

    return (
        <main className='pd' ref={rootRef}>
            <div className='page-progress' ref={progressRef} aria-hidden='true' />

            {/* ---------------------------------------------------------------
          HERO
      --------------------------------------------------------------- */}
            <section className='pd-hero' aria-labelledby='pd-title'>
                <div className='pd-hero-glow' aria-hidden='true'>
                    <div className='pd-hero-orb' />
                </div>

                <div className='pd-container pd-hero-wrap'>
                    <Link href='/my-works' className='pd-back'>
                        <FontAwesomeIcon icon={faArrowLeft} />
                        Back to selected work
                    </Link>

                    <div className='pd-hero-inner'>
                        <p className='pd-hero-meta'>
                            <span>{project.category}</span>
                            {details.year && <span>{details.year}</span>}
                        </p>

                        <h1 className={`pd-title${project.title.length > 24 ? ' is-long' : ''}`} id='pd-title'>
                            <Words text={project.title} inner='pd-word-in pd-title-word' />
                            <span className='pd-dot' aria-hidden='true'>.</span>
                        </h1>

                        <p className='pd-subtitle'>{details.subtitle || project.description}</p>

                        <div className='pd-facts'>
                            <div className='pd-fact'>
                                <span>My role</span>
                                <strong>{details.role || 'Frontend development'}</strong>
                            </div>
                            <div className='pd-fact'>
                                <span>Built with</span>
                                <strong>{stack.join(', ')}</strong>
                            </div>
                            <div className='pd-fact'>
                                <span>Status</span>
                                <strong>{details.status || 'Live'}</strong>
                            </div>
                            {details.audience && (
                                <div className='pd-fact'>
                                    <span>Made for</span>
                                    <strong>{details.audience}</strong>
                                </div>
                            )}
                            {liveUrl && (
                                <a className='button pd-live' href={liveUrl} target='_blank' rel='noopener noreferrer'>
                                    Visit live website
                                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* ---------------------------------------------------------------
          COVER: the main screen, framed like a browser
      --------------------------------------------------------------- */}
            <section className='pd-cover pd-container' aria-label={`${project.title} preview`}>
                <div className='pd-cover-stage'>
                    <div className='pd-cover-frame'>
                        <div className='pd-cover-edge'>
                            <div className='pd-cover-inner'>
                                <div className='pd-browser' aria-hidden='true'>
                                    <i /><i /><i />
                                    <span>{project.host || project.title}</span>
                                </div>
                                <div className='pd-cover-media'>
                                    <div className='pd-cover-img'>
                                        <Image
                                            src={cover.src || project.img}
                                            alt={cover.alt || `${project.title} website preview`}
                                            fill
                                            priority
                                            sizes='(max-width: 768px) 100vw, 1100px'
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <p className='pd-caption'>{cover.caption || 'Project overview'}</p>
            </section>

            {/* ---------------------------------------------------------------
          OVERVIEW
      --------------------------------------------------------------- */}
            <section className='pd-overview pd-container' aria-labelledby='pd-overview-title'>
                <p className='pd-label'>Overview</p>
                <h2 className='pd-statement' id='pd-overview-title'>
                    {(details.overview || project.description).split(' ').map((word, i) => (
                        <React.Fragment key={`${word}-${i}`}>
                            <span className='pd-statement-word'>{word}</span>{' '}
                        </React.Fragment>
                    ))}
                </h2>
            </section>

            {/* ---------------------------------------------------------------
          CHALLENGE + APPROACH
      --------------------------------------------------------------- */}
            <section className='pd-story pd-container' aria-label='Challenge and approach'>
                <article className='pd-row'>
                    <span className='pd-row-line' aria-hidden='true' />
                    <div className='pd-row-head'>
                        <p className='pd-label'>The challenge</p>
                        <h3>What needed to be solved</h3>
                    </div>
                    <p className='pd-row-text'>
                        {details.challenge || 'The details of this challenge will be shared here soon.'}
                    </p>
                </article>

                <article className='pd-row'>
                    <span className='pd-row-line' aria-hidden='true' />
                    <div className='pd-row-head'>
                        <p className='pd-label'>The approach</p>
                        <h3>How I went about it</h3>
                    </div>
                    <p className='pd-row-text'>
                        {details.solution || 'The approach for this project will be shared here soon.'}
                    </p>
                </article>
            </section>

            {/* ---------------------------------------------------------------
          FEATURES: stacked cards
      --------------------------------------------------------------- */}
            {features.length > 0 && (
                <section className='pd-features pd-container' aria-labelledby='pd-features-title'>
                    <div className='pd-features-head'>
                        <p className='pd-label'>Key features</p>
                        <h2 id='pd-features-title'>What makes it work</h2>
                    </div>

                    <ol className='pd-features-list'>
                        {features.map((feature, i) => (
                            <li className='pd-feature' key={feature.number || feature.title} style={{ '--i': i }}>
                                <article className='pd-feature-inner'>
                                    <span className='pd-feature-no' aria-hidden='true'>{feature.number}</span>
                                    <h3>{feature.title}</h3>
                                    <p>{feature.description}</p>
                                </article>
                            </li>
                        ))}
                    </ol>
                </section>
            )}

            {/* ---------------------------------------------------------------
          TECHNOLOGY
      --------------------------------------------------------------- */}
            {stack.length > 0 && (
                <section className='pd-stack' aria-labelledby='pd-stack-title'>
                    <div className='pd-container'>
                        <p className='pd-label'>Technology</p>
                        <h2 id='pd-stack-title'>Built with the right tools</h2>
                    </div>

                    <div className='pd-marquee' aria-hidden='true'>
                        <div className='pd-marquee-track'>
                            {[0, 1].map((group) => (
                                <div className='pd-marquee-group' key={group}>
                                    {marqueeItems.map((tech, i) => (
                                        <span className={`pd-marquee-item${i % 2 ? ' is-outline' : ''}`} key={`${tech}-${i}`}>
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className='pd-container'>
                        <ul className='pd-stack-list'>
                            {stack.map((tech) => (
                                <li key={tech}>{tech}</li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}

            {/* ---------------------------------------------------------------
          GALLERY (only when there is more than the cover)
      --------------------------------------------------------------- */}
            {gallery.length > 1 && (
                <section className='pd-gallery pd-container' aria-labelledby='pd-gallery-title'>
                    <p className='pd-label'>Gallery</p>
                    <h2 id='pd-gallery-title'>Inside the experience</h2>

                    <div className='pd-gallery-grid'>
                        {gallery.slice(1).map((item) => (
                            <figure className={`pd-shot${item.size === 'wide' ? ' pd-shot--wide' : ''}`} key={item.src}>
                                <div className='pd-shot-edge'>
                                    <div className='pd-shot-media'>
                                        <div className='pd-shot-img'>
                                            <Image src={item.src} alt={item.alt} fill sizes='(max-width: 768px) 100vw, 1100px' />
                                        </div>
                                    </div>
                                </div>
                                {item.caption && <figcaption>{item.caption}</figcaption>}
                            </figure>
                        ))}
                    </div>
                </section>
            )}

            {/* ---------------------------------------------------------------
          CALL TO ACTION
      --------------------------------------------------------------- */}
            <section className='pd-end pd-container' aria-labelledby='pd-end-title'>
                <div className='pd-end-in'>
                    <p className='pd-label'>Have a project in mind?</p>
                    <h2 id='pd-end-title'>Let’s create something you’ll be proud of.</h2>
                    <div className='pd-end-actions'>
                        <Link href='/connect-me' className='button'>
                            Start a conversation
                            <FontAwesomeIcon icon={faArrowRight} />
                        </Link>
                        <Link href='/my-works' className='button button-ghost'>
                            Explore all projects
                        </Link>
                    </div>
                </div>
            </section>

            {/* ---------------------------------------------------------------
          NEXT PROJECT
      --------------------------------------------------------------- */}
            {next && (
                <section className='pd-next' aria-label='Next project'>
                    <Link href={`/projects/${next.slug}`} className='pd-next-link'>
                        <div className='pd-next-bg' aria-hidden='true'>
                            <Image src={next.img} alt='' fill sizes='100vw' />
                        </div>
                        <div className='pd-container pd-next-inner'>
                            <span className='pd-next-label'>Next project</span>
                            <span className='pd-next-title'>
                                <Words text={next.title} inner='pd-word-in pd-next-word' />
                            </span>
                            <span className='pd-next-foot'>
                                <span>{next.category}</span>
                                <span className='pd-next-arrow' aria-hidden='true'>
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </span>
                            </span>
                        </div>
                    </Link>
                </section>
            )}
        </main>
    )
}

export default ProjectDetails