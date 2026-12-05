import React, { useRef } from 'react'
import { gsap, useIsoLayoutEffect, MOTION, DESKTOP } from '../GSAP'
import { CHAPTERS } from '@/shared/data/about-data'

/*
 * Focus areas as four full-screen "scenes". On desktop the section pins and scrolls
 * sideways; the oversized ghost words move at their own speed for depth.
 * On mobile the scenes stack and the ghost words drift vertically.
 */
const Chapters = () => {
    const root = useRef(null)

    useIsoLayoutEffect(() => {
        const mm = gsap.matchMedia(root.current)

        mm.add({ motion: MOTION, desktop: DESKTOP }, (ctx) => {
            if (!ctx.conditions.motion) return
            const el = root.current
            const pin = el.querySelector('.cn-pin')
            const track = el.querySelector('.cn-track')
            const panels = gsap.utils.toArray('.cn-panel', el)

            if (!ctx.conditions.desktop) {
                panels.forEach((p) => {
                    gsap.fromTo(p.querySelector('.cn-ghost'), { yPercent: -25 }, {
                        yPercent: 25,
                        ease: 'none',
                        scrollTrigger: { trigger: p, start: 'top bottom', end: 'bottom top', scrub: true }
                    })
                })
                return
            }

            pin.classList.add('is-pinned')
            const dist = () => track.scrollWidth - window.innerWidth

            const slide = gsap.to(track, {
                x: () => -dist(),
                ease: 'none',
                scrollTrigger: {
                    trigger: pin,
                    start: 'top top',
                    end: () => `+=${dist()}`,
                    pin: true,
                    scrub: 0.8,
                    invalidateOnRefresh: true,
                    anticipatePin: 1
                }
            })

            gsap.fromTo('.cn-chap-bar', { scaleX: 0 }, {
                scaleX: 1,
                ease: 'none',
                scrollTrigger: { trigger: pin, start: 'top top', end: () => `+=${dist()}`, scrub: true, invalidateOnRefresh: true }
            })

            panels.forEach((p) => {
                const common = { trigger: p, containerAnimation: slide, scrub: true }
                gsap.fromTo(p.querySelector('.cn-ghost'), { xPercent: 14 }, {
                    xPercent: -22, ease: 'none', scrollTrigger: { ...common, start: 'left right', end: 'right left' }
                })
                gsap.fromTo(p.querySelector('.cn-panel-body'), { y: 90, opacity: 0.1 }, {
                    y: 0, opacity: 1, ease: 'none', scrollTrigger: { ...common, start: 'left 95%', end: 'left 45%' }
                })
            })

            return () => pin.classList.remove('is-pinned')
        })

        return () => mm.revert()
    }, [])

    return (
        <section id='focus' className='cn-chapters' ref={root} aria-labelledby='focus-title'>
            <div className='cn-pin'>
                <div className='cn-chap-head'>
                    <div className='cn-sechead'>
                        <span className='cn-kicker'>Focus areas</span>
                        <h2 id='focus-title' className='cn-title'>What I focus on</h2>
                    </div>
                </div>

                <div className='cn-track'>
                    {CHAPTERS.map((c) => (
                        <article className='cn-panel' key={c.id}>
                            <span className='cn-ghost' aria-hidden='true'>{c.ghost}</span>
                            <div className='cn-panel-body'>
                                <h3>{c.title}</h3>
                                <p>{c.text}</p>
                                <ul>
                                    {c.points.map((pt) => <li key={pt}>{pt}</li>)}
                                </ul>
                            </div>
                        </article>
                    ))}
                </div>

                <div className='cn-chap-progress' aria-hidden='true'>
                    <span className='cn-chap-bar' />
                </div>
            </div>
        </section>
    )
}

export default Chapters