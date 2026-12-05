import React, { useRef } from 'react'
import { gsap, useIsoLayoutEffect, MOTION } from '../GSAP'
import { MANIFESTO, STATS } from '@/shared/data/about-data'

/*
 * The section stays pinned while the words light up in reading order.
 * The numbers count up once the last words are lit.
 */
const Manifesto = () => {
    const root = useRef(null)

    useIsoLayoutEffect(() => {
        const mm = gsap.matchMedia(root.current)

        mm.add(MOTION, () => {
            const el = root.current
            const words = gsap.utils.toArray('.cn-word', el)
            const nums = gsap.utils.toArray('.cn-stat-num', el)
            const DIM = 0.14
            const SOFT = 12 // how many words fade at the "reveal edge"

            const paint = (progress) => {
                const pos = progress * (words.length + SOFT)
                words.forEach((w, i) => {
                    const t = gsap.utils.clamp(0, 1, (pos - i) / SOFT)
                    w.style.opacity = DIM + (1 - DIM) * t
                })
            }
            paint(0)
            nums.forEach((n) => { n.textContent = `0${n.dataset.suffix || ''}` })

            const proxy = { p: 0 }
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: el.querySelector('.cn-pin'),
                    start: 'top top',
                    end: '+=170%',
                    pin: true,
                    scrub: 0.5,
                    anticipatePin: 1
                }
            })

            tl.to(proxy, { p: 1, duration: 1, ease: 'none', onUpdate: () => paint(proxy.p) }, 0)
                .fromTo('.cn-orb', { yPercent: 25, scale: 0.9 }, { yPercent: -25, scale: 1.1, duration: 1.1, ease: 'none' }, 0)
                .fromTo('.cn-stats', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' }, 0.78)

            nums.forEach((n) => {
                const o = { v: 0 }
                tl.to(o, {
                    v: Number(n.dataset.to),
                    duration: 0.28,
                    ease: 'none',
                    onUpdate: () => { n.textContent = `${Math.round(o.v)}${n.dataset.suffix || ''}` }
                }, 0.78)
            })
        })

        return () => mm.revert()
    }, [])

    return (
        <section id='about' className='cn-manifesto' ref={root} aria-labelledby='about-title'>
            <div className='cn-pin'>
                <div className='cn-orb' aria-hidden='true' />
                <div className='cn-wrap cn-manifesto-grid'>
                    <div className='cn-sechead'>
                        <span className='cn-kicker'>Who I am</span>
                        <h2 id='about-title' className='cn-title'>About me</h2>
                    </div>

                    <div className='cn-manifesto-body'>
                        {MANIFESTO.map((text) => (
                            <p className='cn-statement' key={text.slice(0, 18)}>
                                {text.split(' ').map((word, i) => (
                                    <React.Fragment key={`${word}-${i}`}>
                                        <span className='cn-word'>{word}</span>{' '}
                                    </React.Fragment>
                                ))}
                            </p>
                        ))}
                    </div>

                    <dl className='cn-stats'>
                        {STATS.map((s) => (
                            <div className='cn-stat' key={s.label}>
                                <dt>{s.label}</dt>
                                <dd className='cn-stat-num' data-to={s.value} data-suffix={s.suffix}>
                                    {s.value}{s.suffix}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    )
}

export default Manifesto