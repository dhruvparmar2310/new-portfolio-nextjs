import React, { useRef } from 'react'
import { gsap, useIsoLayoutEffect, MOTION, DESKTOP } from '../GSAP'
import { PROFILE } from '@/shared/data/about-data'

const Chars = ({ text }) =>
    text.split('').map((c, i) => (
        <span className='cn-char' key={i} aria-hidden='true'>{c}</span>
    ))

/*
 * Title sequence: letterbox bars open, the name rises out of masks, the portrait fades in
 * as a framed "screen". On scroll the section pins, the portrait expands to full bleed,
 * the name splits apart and the tagline arrives.
 */
const Hero = () => {
    const root = useRef(null)

    useIsoLayoutEffect(() => {
        const mm = gsap.matchMedia(root.current)

        mm.add({ motion: MOTION, desktop: DESKTOP }, (ctx) => {
            if (!ctx.conditions.motion) return
            const pin = root.current.querySelector('.cn-pin')
            // frame size must match the CSS in _cinematic.scss (.cn-hero-media)
            const frame = ctx.conditions.desktop ? { w: 0.32, h: 0.68 } : { w: 0.76, h: 0.56 }

            // 1. Intro, time based
            gsap.timeline({ defaults: { ease: 'power4.out' } })
                .fromTo('.cn-bar-top', { scaleY: 8.4 }, { scaleY: 1, duration: 1.6, ease: 'expo.inOut' }, 0)
                .fromTo('.cn-bar-bot', { scaleY: 8.4 }, { scaleY: 1, duration: 1.6, ease: 'expo.inOut' }, 0)
                .fromTo('.cn-hero-img',
                    { opacity: 0, yPercent: 6, filter: 'blur(14px)' },
                    { opacity: 1, yPercent: 0, filter: 'blur(0px)', duration: 1.8 }, 0.5)
                .fromTo('.cn-char', { yPercent: 115 }, { yPercent: 0, duration: 1.3, stagger: 0.05 }, 0.7)
                .fromTo('.cn-meta-item', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1, stagger: 0.12 }, 1.5)

            // 2. Scroll, pinned and scrubbed
            gsap.timeline({
                defaults: { ease: 'none' },
                scrollTrigger: { trigger: pin, start: 'top top', end: '+=170%', pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true }
            })
                .fromTo('.cn-hero-media',
                    { width: () => window.innerWidth * frame.w, height: () => window.innerHeight * frame.h, borderRadius: 6 },
                    { width: () => pin.clientWidth, height: () => pin.clientHeight, borderRadius: 0, ease: 'power2.inOut', duration: 0.7 }, 0)
                .fromTo('.cn-hero-zoom', { scale: 1.18 }, { scale: 1, duration: 1 }, 0)
                .to('.cn-bar-top', { yPercent: -100, duration: 0.5 }, 0)
                .to('.cn-bar-bot', { yPercent: 100, duration: 0.5 }, 0)
                .to('.cn-hero-meta', { opacity: 0, duration: 0.2 }, 0)
                .to('.cn-line.l1', { xPercent: -35, duration: 0.8 }, 0.1)
                .to('.cn-line.l2', { xPercent: 35, duration: 0.8 }, 0.1)
                .to('.cn-hero-name', { opacity: 0, duration: 0.25 }, 0.6)
                .fromTo('.cn-hero-tagline', { opacity: 0, y: 60 },
                    { opacity: 1, y: 0, duration: 0.3, ease: 'power3.out' }, 0.7)
        })

        return () => mm.revert()
    }, [])

    return (
        <section id='top' className='cn-hero' ref={root} aria-label='Introduction'>
            <div className='cn-pin'>
                <div className='cn-hero-bg' aria-hidden='true' />

                <div className='cn-hero-media'>
                    <div className='cn-hero-zoom'>
                        <img
                            className='cn-hero-img'
                            src={PROFILE.image}
                            alt='Portrait of Dhruv Parmar, Senior Software Engineer'
                            fetchpriority='high'
                            decoding='async'
                        />
                    </div>
                    <div className='cn-hero-shade' aria-hidden='true' />
                </div>

                <h1 className='cn-hero-name' aria-label={PROFILE.name}>
                    <span className='cn-line l1'><Chars text='Dhruv' /></span>
                    <span className='cn-line l2'><Chars text='Parmar' /></span>
                </h1>

                <p className='cn-hero-tagline' aria-hidden='true'>
                    Growth takes time, just like great code.
                </p>

                <div className='cn-hero-meta'>
                    <div className='cn-hero-foot'>
                        <p className='cn-meta-item cn-hero-role'>
                            {PROFILE.role} | Take a glance of my Vision.
                        </p>
                        <a className='cn-meta-item cn-cue' href='#about'>
                            <span className='cn-cue-line' aria-hidden='true' />
                            Scroll to explore
                        </a>
                    </div>
                </div>

                <span className='cn-bar cn-bar-top' aria-hidden='true' />
                <span className='cn-bar cn-bar-bot' aria-hidden='true' />
            </div>
        </section>
    )
}

export default Hero