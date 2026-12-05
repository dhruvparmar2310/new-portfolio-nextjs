import React, { useRef } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { MdOutlineMail } from 'react-icons/md'
import { MOTION, useIsoLayoutEffect } from '../GSAP'
import { PROFILE } from '@/shared/data/about-data'
import gsap from 'gsap'

const LINES = ['Have a product in mind?', 'Let’s build it well.']

const Contact = () => {
    const root = useRef(null)

    useIsoLayoutEffect(() => {
        const mm = gsap.matchMedia(root.current)

        mm.add({ motion: MOTION, hover: '(hover: hover) and (pointer: fine)' }, (ctx) => {
            if (!ctx.conditions.motion) return
            const el = root.current

            // One orchestrated moment: the headline rises out of its masks
            gsap.fromTo('.cn-cta-text', { yPercent: 110 }, {
                yPercent: 0,
                duration: 1.3,
                stagger: 0.14,
                ease: 'power4.out',
                scrollTrigger: { trigger: el, start: 'top 65%', once: true }
            })
            gsap.fromTo('.cn-cta-sub, .cn-cta-actions', { opacity: 0, y: 24 }, {
                opacity: 1,
                y: 0,
                duration: 1,
                stagger: 0.15,
                ease: 'power3.out',
                scrollTrigger: { trigger: el, start: 'top 55%', once: true }
            })

            // Magnetic buttons (pointer devices only): the button leans toward the cursor
            const cleanups = []
            if (ctx.conditions.hover) {
                gsap.utils.toArray('.cn-magnet', el).forEach((btn) => {
                    const xTo = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'power3' })
                    const yTo = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'power3' })
                    const move = (e) => {
                        const r = btn.getBoundingClientRect()
                        xTo((e.clientX - (r.left + r.width / 2)) * 0.25)
                        yTo((e.clientY - (r.top + r.height / 2)) * 0.35)
                    }
                    const reset = () => { xTo(0); yTo(0) }
                    btn.addEventListener('pointermove', move)
                    btn.addEventListener('pointerleave', reset)
                    cleanups.push(() => {
                        btn.removeEventListener('pointermove', move)
                        btn.removeEventListener('pointerleave', reset)
                    })
                })
            }
            return () => cleanups.forEach((fn) => fn())
        })

        return () => mm.revert()
    }, [])

    return (
        <section id='contact' className='cn-contact' ref={root} aria-labelledby='contact-title'>
            <div className='cn-wrap'>
                <h2 id='contact-title' className='cn-cta-title' aria-label={LINES.join(' ')}>
                    {LINES.map((l) => (
                        <span className='cn-cta-mask' key={l} aria-hidden='true'>
                            <span className='cn-cta-text'>{l}</span>
                        </span>
                    ))}
                </h2>

                <p className='cn-cta-sub'>
                    I’m always glad to talk about React.js and Next.js products, frontend architecture or performance.
                </p>

                <div className='cn-cta-actions'>
                    <a className='cn-btn cn-magnet' href={PROFILE.email}>
                        <MdOutlineMail aria-hidden='true' /> Send an email
                    </a>
                    <a className='cn-btn cn-btn-ghost cn-magnet' href={PROFILE.linkedin} target='_blank' rel='noreferrer noopener'>
                        <FaLinkedin aria-hidden='true' /> LinkedIn
                    </a>
                    <a className='cn-btn cn-btn-ghost cn-magnet' href={PROFILE.github} target='_blank' rel='noreferrer noopener'>
                        <FaGithub aria-hidden='true' /> GitHub
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Contact