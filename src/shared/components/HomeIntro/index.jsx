import React, { useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ROUTES } from '@/shared/data/home-projects'

gsap.registerPlugin(ScrollTrigger)

const STATEMENT =
    'I build fast, maintainable web applications with React and Next.js, turning complex requirements into interfaces that feel simple to use.'

const SUPPORT =
    'With 3+ years of experience, I focus on frontend architecture, responsive interfaces and products that balance performance, usability and visual quality.'

const PRINCIPLES = [
    {
        title: 'Maintainable by design',
        text: 'Component-driven architecture that stays easy to extend as your product grows.'
    },
    {
        title: 'Fast on every device',
        text: 'Responsive layouts and performance work that keep pages quick and accessible.'
    },
    {
        title: 'Considered details',
        text: 'Motion and interaction that guide attention instead of getting in the way.'
    }
]

/*
 * Replaces the old inline About card.
 * The statement is an <h2> so the section has a real heading for SEO and screen readers.
 * Words are separated by real spaces, so the text reads naturally without JavaScript.
 */
const HomeIntro = ({ ready = false, portrait = '/assets/images/gallery/profile-3.jpeg' }) => {
    const rootRef = useRef(null)

    useEffect(() => {
        if (!ready || !rootRef.current) return
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

        const ctx = gsap.context(() => {
            // 1. The statement lights up word by word as you scroll through it
            gsap.fromTo(
                '.hi-word',
                { opacity: 0.16 },
                {
                    opacity: 1,
                    ease: 'none',
                    stagger: 0.12,
                    scrollTrigger: {
                        trigger: '.hi-statement',
                        start: 'top 82%',
                        end: 'bottom 48%',
                        scrub: true
                    }
                }
            )

            // 2. Supporting copy and buttons
            gsap.fromTo(
                ['.hi-support', '.hi-actions'],
                { opacity: 0, y: 28 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.1,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: '.hi-support', start: 'top 88%', toggleActions: 'play none none none' }
                }
            )

            // 3. Portrait: revealed upwards, then drifts slower than the page (parallax)
            gsap.fromTo(
                '.hi-figure-reveal',
                { clipPath: 'inset(100% 0% 0% 0%)' },
                {
                    clipPath: 'inset(0% 0% 0% 0%)',
                    duration: 1.6,
                    ease: 'power4.inOut',
                    scrollTrigger: { trigger: '.hi-figure', start: 'top 82%', toggleActions: 'play none none none' }
                }
            )

            gsap.fromTo(
                '.hi-figure-img',
                { yPercent: -7, scale: 1.2 },
                {
                    yPercent: 7,
                    ease: 'none',
                    scrollTrigger: { trigger: '.hi-figure', start: 'top bottom', end: 'bottom top', scrub: true }
                }
            )

            // 4. Ambient glow moves at a different speed to the content
            gsap.fromTo(
                '.hi-glow',
                { yPercent: -18 },
                {
                    yPercent: 18,
                    ease: 'none',
                    scrollTrigger: { trigger: rootRef.current, start: 'top bottom', end: 'bottom top', scrub: true }
                }
            )

            // 5. Principles: hairlines draw in, copy follows
            gsap.fromTo(
                '.hi-principle-line',
                { scaleX: 0 },
                {
                    scaleX: 1,
                    duration: 1.3,
                    stagger: 0.18,
                    ease: 'power3.inOut',
                    scrollTrigger: { trigger: '.hi-principles', start: 'top 85%', toggleActions: 'play none none none' }
                }
            )

            gsap.fromTo(
                '.hi-principle-body',
                { opacity: 0, y: 24 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    stagger: 0.18,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: '.hi-principles', start: 'top 82%', toggleActions: 'play none none none' }
                }
            )
        }, rootRef)

        return () => ctx.revert()
    }, [ready])

    return (
        <section className='hi' id='about' ref={rootRef} aria-labelledby='hi-statement'>
            <div className='hi-glow' aria-hidden='true' />

            <div className='hi-container'>
                <div className='hi-copy'>
                    <h2 className='hi-statement' id='hi-statement'>
                        {STATEMENT.split(' ').map((word, i) => (
                            <React.Fragment key={`${word}-${i}`}>
                                <span className='hi-word'>{word}</span>{' '}
                            </React.Fragment>
                        ))}
                    </h2>

                    <p className='hi-support'>{SUPPORT}</p>

                    <div className='hi-actions'>
                        <Link href={ROUTES.about} className='button'>
                            More about me
                        </Link>
                        <a href='#work' className='button button-ghost'>
                            See selected work
                        </a>
                    </div>
                </div>

                <figure className='hi-figure'>
                    <div className='hi-figure-reveal'>
                        <div className='hi-figure-edge'>
                            <div className='hi-figure-media'>
                                <img
                                    className='hi-figure-img'
                                    src={portrait}
                                    alt='Dhruv Parmar, software developer based in Ahmedabad, India'
                                    width={680}
                                    height={880}
                                    loading='lazy'
                                    decoding='async'
                                />
                            </div>
                        </div>
                    </div>
                    <figcaption>
                        <strong>Dhruv Parmar</strong>
                        <span>Software Developer in Ahmedabad</span>
                    </figcaption>
                </figure>

                <ul className='hi-principles'>
                    {PRINCIPLES.map((item) => (
                        <li className='hi-principle' key={item.title}>
                            <span className='hi-principle-line' aria-hidden='true' />
                            <div className='hi-principle-body'>
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default HomeIntro