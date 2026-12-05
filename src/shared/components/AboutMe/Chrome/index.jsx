import { SECTIONS } from '@/shared/data/about-data'
import React, { useEffect, useRef, useState } from 'react'
import { MOTION, ScrollTrigger, useIsoLayoutEffect } from '../GSAP'
import gsap from 'gsap'

/* Page furniture: scroll progress line, section rail, film grain.
   Render this AFTER the sections so its triggers are created in page order. */
const Chrome = () => {
    const [active, setActive] = useState(SECTIONS[0].id)
    const bar = useRef(null)

    useIsoLayoutEffect(() => {
        const mm = gsap.matchMedia()
        mm.add(MOTION, () => {
            gsap.fromTo(bar.current, { scaleX: 0 }, {
                scaleX: 1,
                ease: 'none',
                scrollTrigger: { start: 0, end: 'max', scrub: 0.2 }
            })
        })
        return () => mm.revert()
    }, [])

    useEffect(() => {
        const triggers = SECTIONS.map(({ id }) =>
            ScrollTrigger.create({
                trigger: `#${id}`,
                start: 'top 50%',
                end: 'bottom 50%',
                onToggle: (self) => { if (self.isActive) setActive(id) }
            })
        )

        const refresh = () => ScrollTrigger.refresh()
        ScrollTrigger.refresh()
        window.addEventListener('load', refresh)
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh)

        return () => {
            window.removeEventListener('load', refresh)
            triggers.forEach((t) => t.kill())
        }
    }, [])

    return (
        <>
            <div className='cn-progress' ref={bar} aria-hidden='true' />
            <nav className='cn-rail' aria-label='On this page'>
                <ul>
                    {SECTIONS.map(({ id, label }) => (
                        <li key={id}>
                            <a
                                href={`#${id}`}
                                className={active === id ? 'is-active' : ''}
                                aria-current={active === id ? 'true' : undefined}
                            >
                                <span className='cn-rail-label'>{label}</span>
                                <span className='cn-rail-dot' aria-hidden='true' />
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className='cn-grain' aria-hidden='true' />
        </>
    )
}

export default Chrome