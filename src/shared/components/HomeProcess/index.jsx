import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
    {
        title: 'Understand',
        text: 'Clarify goals, users and constraints before writing a single line of code.'
    },
    {
        title: 'Architect',
        text: 'Plan component structure, data flow and performance targets that scale with the product.'
    },
    {
        title: 'Build',
        text: 'Ship clean, accessible interfaces in small, reviewable steps with regular check-ins.'
    },
    {
        title: 'Refine',
        text: 'Measure real performance, polish the details and keep improving after launch.'
    }
]

/* A real sequence, so numbering is meaningful here. */
const HomeProcess = ({ ready = false }) => {
    const rootRef = useRef(null)

    useEffect(() => {
        if (!ready || !rootRef.current) return

        const root = rootRef.current
        const steps = root.querySelectorAll('.hp-step')

        // Reduced motion: show every step as active, no scroll animation
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            steps.forEach((step) => step.classList.add('is-active'))
            root.style.setProperty('--p', 1)
            return
        }

        const ctx = gsap.context(() => {
            // Rail fills as you scroll through the list (CSS reads --p)
            gsap.fromTo(
                '.hp-list',
                { '--p': 0 },
                {
                    '--p': 1,
                    ease: 'none',
                    scrollTrigger: { trigger: '.hp-list', start: 'top 70%', end: 'bottom 60%', scrub: true }
                }
            )

            // Each step lights up when the rail reaches it, and dims again when scrolling back
            steps.forEach((step) => {
                ScrollTrigger.create({
                    trigger: step,
                    start: 'top 72%',
                    toggleClass: { targets: step, className: 'is-active' }
                })
            })

            gsap.fromTo(
                '.hp-head',
                { opacity: 0, y: 36 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.1,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: '.hp-head', start: 'top 85%', toggleActions: 'play none none none' }
                }
            )
        }, rootRef)

        return () => ctx.revert()
    }, [ready])

    return (
        <section className='hp' id='process' ref={rootRef} aria-labelledby='hp-title'>
            <div className='hp-container'>
                <div className='hp-head'>
                    <h2 className='hp-title gradient-text' id='hp-title'>
                        How I work
                    </h2>
                    <p className='hp-lede'>
                        A simple, transparent process that keeps projects on track and the result easy to
                        maintain.
                    </p>
                </div>

                <div className='hp-list'>
                    <span className='hp-rail' aria-hidden='true'>
                        <span className='hp-rail-fill' />
                    </span>
                    <ol className='hp-steps'>
                        {STEPS.map((step, i) => (
                            <li className='hp-step' key={step.title}>
                                <span className='hp-step-no'>{String(i + 1).padStart(2, '0')}</span>
                                <h3>{step.title}</h3>
                                <p>{step.text}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    )
}

export default HomeProcess