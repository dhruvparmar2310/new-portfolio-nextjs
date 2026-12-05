import React, { useRef } from 'react'
import { gsap, ScrollTrigger, useIsoLayoutEffect, MOTION } from '../GSAP'
import { JOURNEY, PROFILE } from '@/shared/data/about-data'

/*
 * Experience and education as one timeline. The left column is sticky and its big year
 * rolls to match the entry you are reading; entries dim until they reach the reading line.
 */
const Journey = () => {
    const root = useRef(null)
    const yearRef = useRef(null)

    useIsoLayoutEffect(() => {
        const mm = gsap.matchMedia(root.current)

        mm.add(MOTION, () => {
            const el = root.current
            const yearEl = yearRef.current
            let current = JOURNEY[0].year
            el.classList.add('is-live')

            const setYear = (y) => {
                if (y === current) return
                current = y
                gsap.timeline()
                    .to(yearEl, { yPercent: -60, opacity: 0, duration: 0.2, ease: 'power2.in' })
                    .add(() => { yearEl.textContent = y })
                    .fromTo(yearEl, { yPercent: 60 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: 'power3.out' })
            }

            gsap.fromTo('.cn-spine-fill', { scaleY: 0 }, {
                scaleY: 1,
                ease: 'none',
                scrollTrigger: { trigger: '.cn-timeline', start: 'top 60%', end: 'bottom 60%', scrub: true }
            })

            gsap.utils.toArray('.cn-entry', el).forEach((entry) => {
                ScrollTrigger.create({
                    trigger: entry,
                    start: 'top 58%',
                    end: 'bottom 58%',
                    onToggle: (self) => entry.classList.toggle('is-active', self.isActive),
                    onEnter: () => setYear(entry.dataset.year),
                    onEnterBack: () => setYear(entry.dataset.year)
                })
                gsap.fromTo(entry.querySelector('.cn-entry-when'), { y: 36 }, {
                    y: -36,
                    ease: 'none',
                    scrollTrigger: { trigger: entry, start: 'top bottom', end: 'bottom top', scrub: true }
                })
            })

            return () => el.classList.remove('is-live')
        })

        return () => mm.revert()
    }, [])

    return (
        <section id='journey' className='cn-journey' ref={root} aria-labelledby='journey-title'>
            <div className='cn-wrap cn-journey-grid'>
                <div className='cn-journey-side'>
                    <div className='cn-sechead'>
                        <span className='cn-kicker'>My journey</span>
                        <h2 id='journey-title' className='cn-title'>Experience and Education</h2>
                    </div>
                    <div className='cn-yearmask' aria-hidden='true'>
                        <span className='cn-bigyear' ref={yearRef}>{JOURNEY[0].year}</span>
                    </div>
                    <p className='cn-side-note'>
                        From intern trainee to senior developer, with a degree in engineering along the way.
                    </p>
                    <a className='cn-btn' href={PROFILE.resume} download='Dhruv_Parmar' rel='noreferrer'>
                        Download resume
                    </a>
                </div>

                <div className='cn-timeline'>
                    <span className='cn-spine' aria-hidden='true'><span className='cn-spine-fill' /></span>
                    <ol className='cn-list'>
                        {JOURNEY.map((j) => (
                            <li className={`cn-entry ${j.current ? 'is-active' : ''}`} key={j.org} data-year={j.year}>
                                <span className='cn-entry-when'>{j.when}</span>
                                <span className='cn-entry-type'>{j.type}</span>
                                <h3>{j.org}</h3>
                                <p className='cn-entry-role'>{j.role}</p>
                                {j.path && <p className='cn-entry-path'>{j.path}</p>}
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    )
}

export default Journey