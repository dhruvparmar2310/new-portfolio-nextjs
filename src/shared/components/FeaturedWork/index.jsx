import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FEATURED_PROJECTS, ROUTES } from '@/shared/data/home-projects'

gsap.registerPlugin(ScrollTrigger)

// Distance between projects along the z axis (px). Bigger = a longer "tunnel".
const DEPTH = 1100
// Scroll length per project, in viewport heights
const SCROLL_PER_PROJECT = 0.9
// Settle on each project when scrolling stops
const SNAP_TO_PROJECTS = true

const clamp = gsap.utils.clamp

/*
 * Home-page work showcase (separate from the my-works page's WorkShowcase).
 *
 * Desktop: the section pins and the scroll drives a camera through a tunnel of project
 * frames in real 3D space (perspective + translateZ), with cursor-driven camera parallax.
 * Mobile / tablet / reduced-motion: a clean vertical list with image parallax.
 *
 * All projects are always in the HTML (a semantic <ol> of <article>s with headings,
 * links and alt text) so search engines and screen readers get the full content.
 */
const FeaturedWork = ({ ready = false, projects = FEATURED_PROJECTS }) => {
    const rootRef = useRef(null)
    const triggerRef = useRef(null)
    const activeRef = useRef(0)
    const [active, setActive] = useState(0)
    const count = projects.length
    const current = projects[active] || projects[0]

    useEffect(() => {
        if (!ready || !rootRef.current) return

        const root = rootRef.current
        const q = gsap.utils.selector(root)
        const mm = gsap.matchMedia()

        /* ------------------------------------------------------------------
         * DESKTOP: pinned 3D camera fly-through
         * ------------------------------------------------------------------ */
        mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
            root.classList.add('is-3d')

            const pin = root.querySelector('.fw-pin')
            const camera = root.querySelector('.fw-camera')
            const bgText = root.querySelector('.fw-bgtext')
            const fill = root.querySelector('.fw-progress-fill')
            const frames = q('.fw-frame')
            const veils = q('.fw-veil')
            const imgs = q('.fw-img')
            const n = frames.length
            const steps = Math.max(n - 1, 1)

            gsap.set(frames, { xPercent: -50, yPercent: -50 })
            gsap.set(imgs, { scale: 1.18 })

            // Places every frame in 3D space for a given scroll progress (0 to 1)
            const render = (p) => {
                const offsetX = Math.min(window.innerWidth * 0.3, 520)
                const offsetY = window.innerHeight * 0.06
                const cam = p * steps * DEPTH
                let nearest = 0
                let best = Infinity

                frames.forEach((frame, i) => {
                    const dz = i * DEPTH - cam // > 0: ahead of the camera, < 0: already passed
                    const dist = Math.abs(dz) / DEPTH // 0 when the frame is in focus
                    const ahead = dz >= 0
                    const side = i % 2 === 0 ? -1 : 1
                    const near = Math.min(dist, 1)
                    const spread = Math.min(dist, 1.5) * (ahead ? 1 : 1.5)

                    gsap.set(frame, {
                        x: side * offsetX * spread,
                        y: (i % 2 ? 1 : -1) * offsetY * near,
                        z: -dz,
                        rotationY: -side * 16 * near,
                        opacity: ahead ? clamp(0, 1, 1 - dist * 0.5) : clamp(0, 1, 1 - dist / 0.55),
                        pointerEvents: dist < 0.45 ? 'auto' : 'none'
                    })
                    gsap.set(veils[i], { opacity: clamp(0, 0.85, dist * 0.7) })
                    gsap.set(imgs[i], { xPercent: clamp(-1, 1, dz / DEPTH) * side * -5 })

                    if (dist < best) {
                        best = dist
                        nearest = i
                    }
                })

                gsap.set(bgText, { xPercent: 6 - 12 * p })
                gsap.set(fill, { scaleY: p })

                if (nearest !== activeRef.current) {
                    activeRef.current = nearest
                    setActive(nearest)
                }
            }

            const state = { p: 0 }
            render(0)

            const tween = gsap.to(state, {
                p: 1,
                ease: 'none',
                onUpdate: () => render(state.p),
                scrollTrigger: {
                    trigger: pin,
                    start: 'top top',
                    end: () => `+=${Math.round(window.innerHeight * steps * SCROLL_PER_PROJECT)}`,
                    pin: true,
                    scrub: 0.9,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                    refreshPriority: 1, // pinned sections refresh first so later triggers measure correctly
                    snap: SNAP_TO_PROJECTS && n > 1
                        ? { snapTo: 1 / steps, duration: { min: 0.25, max: 0.7 }, delay: 0.12, ease: 'power2.inOut' }
                        : false
                }
            })
            triggerRef.current = tween.scrollTrigger

            // Camera parallax that follows the cursor (fine pointers only)
            let onMove = null
            if (window.matchMedia('(hover: hover)').matches) {
                const rotY = gsap.quickTo(camera, 'rotationY', { duration: 1.2, ease: 'power3.out' })
                const rotX = gsap.quickTo(camera, 'rotationX', { duration: 1.2, ease: 'power3.out' })
                const moveX = gsap.quickTo(camera, 'x', { duration: 1.2, ease: 'power3.out' })
                onMove = (e) => {
                    const nx = (e.clientX / window.innerWidth) * 2 - 1
                    const ny = (e.clientY / window.innerHeight) * 2 - 1
                    rotY(nx * 3)
                    rotX(-ny * 2)
                    moveX(nx * -14)
                }
                pin.addEventListener('pointermove', onMove)
            }

            return () => {
                if (onMove) pin.removeEventListener('pointermove', onMove)
                triggerRef.current = null
                activeRef.current = 0
                setActive(0)
                root.classList.remove('is-3d')
                gsap.set([camera, bgText, fill, ...frames, ...veils, ...imgs], { clearProps: 'all' })
            }
        })

        /* ------------------------------------------------------------------
         * MOBILE / TABLET: vertical list, image parallax
         * ------------------------------------------------------------------ */
        mm.add('(max-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
            q('.fw-frame').forEach((frame) => {
                const img = frame.querySelector('.fw-img')

                gsap.fromTo(
                    frame,
                    { opacity: 0, y: 50 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 1.1,
                        ease: 'power3.out',
                        scrollTrigger: { trigger: frame, start: 'top 88%', toggleActions: 'play none none none' }
                    }
                )

                gsap.fromTo(
                    img,
                    { yPercent: -8, scale: 1.2 },
                    {
                        yPercent: 8,
                        ease: 'none',
                        scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true }
                    }
                )
            })
        })

        return () => mm.revert()
    }, [ready])

    // Keyboard users tabbing to a project that is off-screen in 3D: scroll to it
    const handleFocus = (index) => {
        const st = triggerRef.current
        if (!st) return
        const target = st.start + (index / Math.max(count - 1, 1)) * (st.end - st.start)
        window.scrollTo({ top: target })
    }

    return (
        <section className='fw' id='work' ref={rootRef} aria-labelledby='fw-title'>
            <div className='fw-pin'>
                <div className='fw-bgtext' aria-hidden='true'>
                    Selected work
                </div>

                <div className='fw-head'>
                    <div>
                        <h2 className='fw-title' id='fw-title'>
                            Selected work
                        </h2>
                        <p className='fw-lede'>
                            A look at recent products I have designed and built, from data-heavy dashboards to
                            motion-led websites.
                        </p>
                    </div>
                    <Link href={ROUTES.work} className='button button-ghost fw-all'>
                        View all projects
                    </Link>
                </div>

                <div className='fw-viewport'>
                    <div className='fw-camera'>
                        <ol className='fw-world'>
                            {projects.map((project, i) => (
                                <li className='fw-frame' key={project.slug} style={{ '--h': project.hue }}>
                                    <article className='fw-card'>
                                        <Link
                                            href={project.href}
                                            className='fw-edge'
                                            aria-label={`View project: ${project.title}`}
                                            onFocus={() => handleFocus(i)}
                                        >
                                            <span className='fw-media'>
                                                <img
                                                    className='fw-img'
                                                    src={project.image}
                                                    alt={project.imageAlt}
                                                    width={1600}
                                                    height={1000}
                                                    loading={i === 0 ? 'eager' : 'lazy'}
                                                    decoding='async'
                                                    onError={(e) => { e.currentTarget.style.visibility = 'hidden' }}
                                                />
                                                <span className='fw-veil' aria-hidden='true' />
                                            </span>
                                        </Link>

                                        <div className='fw-caption'>
                                            <h3>{project.title}</h3>
                                            <p className='fw-meta'>
                                                <span>{project.category}</span>
                                                {project.year && <span>{project.year}</span>}
                                            </p>
                                            <p className='fw-caption-text'>{project.summary}</p>
                                            <ul className='fw-tags'>
                                                {project.stack.map((tech) => (
                                                    <li key={tech}>{tech}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    </article>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>

                {/* Details of the project currently in focus (3D mode only, decorative duplicate) */}
                <div className='fw-info' aria-hidden='true'>
                    <div className='fw-info-inner' key={current.slug}>
                        <p className='fw-meta'>
                            <span>{current.category}</span>
                            {current.year && <span>{current.year}</span>}
                            {current.role && <span>{current.role}</span>}
                        </p>
                        <h3 className='fw-info-title'>{current.title}</h3>
                        <p className='fw-info-text'>{current.summary}</p>
                        <ul className='fw-tags'>
                            {current.stack.map((tech) => (
                                <li key={tech}>{tech}</li>
                            ))}
                        </ul>
                        <Link href={current.href} className='button' tabIndex={-1}>
                            View project
                        </Link>
                    </div>
                </div>

                <div className='fw-progress' aria-hidden='true'>
                    <span className='fw-count'>
                        {active + 1}/{count}
                    </span>
                    <span className='fw-progress-track'>
                        <span className='fw-progress-fill' />
                    </span>
                </div>
            </div>
        </section>
    )
}

export default FeaturedWork