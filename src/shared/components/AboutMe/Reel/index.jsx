import React, { useEffect, useRef, useState } from 'react'
import { gsap, useIsoLayoutEffect, MOTION } from '../GSAP'
import { FRAMES } from '@/shared/data/about-data'

const pad = (n) => String(n).padStart(2, '0')

/* ---------- the "wall": every frame has a fixed place in world units ---------- */
const WORLD_H = 1000
const MULS = [1, 0.86, 1.12, 0.92, 1.04, 0.9]
const ROTS = [-1.4, 1.1, -0.8, 1.5, -1.1, 0.9]
const STEP = 360

const layout = (i) => {
    const w = Math.round(320 * MULS[i % 6])
    return {
        w,
        h: Math.round(w * 1.25),
        cx: 260 + i * STEP + (i % 2 ? 18 : -18),
        cy: i % 2 ? (i % 4 === 1 ? 630 : 670) : (i % 4 === 0 ? 300 : 335),
        r: ROTS[i % 6]
    }
}
const worldW = (n) => 520 + (n - 1) * STEP

/* ---------- hotspot quotes ----------
 * One original line per photo, matched by label. To change one, either edit it here or add a
 * `quote` string to the item in FRAMES (FRAMES wins). To move the dot onto the part of the photo
 * that matters, add `spot: { x: 55, y: 62 }` to the item (percent from the left / top).
 */
const QUOTES = {
    'Ride Legacy': 'The road never asks who you were. It only asks how far you are willing to go.',
    'Quiet Luxury': 'True luxury is never loud. It is the calm of someone with nothing left to prove.',
    "Nature's Golden Embrace": 'At golden hour the world forgives everything, and for a moment, so do we.',
    'Wedding Day Charm': 'Some days do not pass. They settle into you and become how you remember love.',
    'Professional Charm': 'Confidence is not a performance. It is what is left when you stop trying to be seen.',
    'Traveling Vibe': 'I did not go looking for destinations. I went looking for who I become on the way.'
}
const FALLBACK_QUOTE = 'Some moments are not meant to be scrolled past. They are meant to be framed.'

// optional per-photo override: { x, y } in percent. Without it the dot sits in the bottom-right corner.
const spotOf = (f) => f.spot || null
const quoteOf = (f) => f.quote || QUOTES[f.label] || FALLBACK_QUOTE

/*
 * Gallery as a museum wall. All frames hang at once in a salon layout, dimmed. As you scroll
 * the section pins and the "camera" travels the wall: it settles on one photo at a time, the
 * picture light switches on (with a short flicker), a placard names it, then it moves to the next.
 * The last move pulls back and lights the whole wall.
 * The page never scrolls by itself: after every move there is a stretch of scroll where the camera
 * stays still on the photo (a "dwell"), so you can read it and hover the dot without anything moving.
 *
 * Every photo has a glowing dot. Hover it (or tap it, or focus it with the keyboard) to read a
 * short quote about that photo. The dot and the quote card keep a constant on-screen size
 * whatever the camera zoom, so they stay readable on every screen.
 *
 * Without motion it becomes a simple, readable list of framed photos (dots still work).
 */
const Reel = () => {
    const root = useRef(null)
    const [active, setActive] = useState(-1) // -1 = overview of the whole wall
    const [open, setOpen] = useState(null) // index of the frame whose quote is pinned open by a tap
    const activeRef = useRef(-1)
    const n = FRAMES.length

    useIsoLayoutEffect(() => {
        const mm = gsap.matchMedia(root.current)

        mm.add({ motion: MOTION, small: '(max-width: 767px)' }, (ctx) => {
            if (!ctx.conditions.motion || n < 2) return undefined
            const el = root.current
            const small = ctx.conditions.small
            const stage = el.querySelector('.cn-gal-stage')
            const tilt = el.querySelector('.cn-gal-tilt')
            const wall = el.querySelector('.cn-gal-wall')
            const frames = gsap.utils.toArray('.cn-gal-frame', el)
            const dims = frames.map((f) => f.querySelector('.cn-gal-dim'))
            const lights = frames.map((f) => f.querySelector('.cn-gal-light'))
            const W = worldW(n)
            const DIM = 0.78
            el.classList.add('is-live')

            /* camera positions: where the wall sits on screen for the overview and for each photo */
            const overview = () => {
                const vw = stage.clientWidth
                const vh = stage.clientHeight
                const fit = Math.min((vw * 0.92) / W, (vh * 0.8) / WORLD_H)
                const s = small ? Math.max(fit, (vh * 0.5) / WORLD_H) : fit
                return { x: (vw - W * s) / 2, y: (vh - WORLD_H * s) / 2 + vh * 0.03, scale: s }
            }
            const focus = (k) => () => {
                const vw = stage.clientWidth
                const vh = stage.clientHeight
                const L = layout(k)
                const s = Math.min((vw * (small ? 0.78 : 0.42)) / (L.w + 40), (vh * (small ? 0.5 : 0.66)) / (L.h + 40))
                const tx = vw * (small ? 0.5 : 0.62)
                const ty = vh * (small ? 0.42 : 0.52)
                return { x: tx - L.cx * s, y: ty - L.cy * s, scale: s }
            }
            const cams = [overview, ...frames.map((_, k) => focus(k)), overview]
            const tilts = [
                { rotateX: small ? 6 : 10, rotateY: small ? -8 : -16 },
                ...frames.map(() => ({ rotateX: 0, rotateY: 0 })),
                { rotateX: small ? 4 : 6, rotateY: small ? 6 : 12 }
            ]

            gsap.set(dims, { opacity: DIM })
            gsap.set(lights, { opacity: 0 })
            gsap.set(tilt, tilts[0])

            // The camera scale is published as a CSS variable so dots and quote cards can cancel it out
            const publishScale = () => {
                wall.style.setProperty('--s', Number(gsap.getProperty(wall, 'scale')).toFixed(3))
            }

            // Scroll-driven dwell: after each move the camera rests for HOLD units of scroll.
            // Nothing here scrolls the page; the user is always in control.
            const HOLD = 1
            const STRIDE = 1 + HOLD
            const total = n * STRIDE + 1

            const tl = gsap.timeline({
                defaults: { ease: 'none' },
                onUpdate: publishScale,
                scrollTrigger: {
                    trigger: el.querySelector('.cn-gal-pin'),
                    start: 'top top',
                    end: `+=${total * 62}%`,
                    pin: true,
                    scrub: 0.8,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                    // no `snap` on purpose: it makes the page scroll by itself to the nearest photo
                    onUpdate: (self) => {
                        const t = self.progress * total
                        const p = t < 0.5 ? -1 : Math.floor((t - 0.5) / STRIDE)
                        const k = p >= n ? -1 : p
                        if (k !== activeRef.current) {
                            activeRef.current = k
                            setActive(k)
                        }
                    }
                }
            })

            // leg 0: overview -> photo 1, leg j: photo j -> photo j+1, last leg: back out to the whole wall.
            // `at` is where each leg starts on the timeline (a move takes 1 unit, then the camera dwells)
            for (let leg = 0; leg <= n; leg++) {
                const to = leg + 1
                const at = leg * STRIDE
                const lit = to >= 1 && to <= n ? to - 1 : -1 // index of the photo that ends up lit (-1: none)
                const finale = to === n + 1

                if (leg === 0) {
                    tl.fromTo(wall,
                        { x: () => cams[0]().x, y: () => cams[0]().y, scale: () => cams[0]().scale },
                        { x: () => cams[1]().x, y: () => cams[1]().y, scale: () => cams[1]().scale, ease: 'power2.inOut', duration: 1 }, at)
                } else {
                    tl.to(wall,
                        { x: () => cams[to]().x, y: () => cams[to]().y, scale: () => cams[to]().scale, ease: 'power2.inOut', duration: 1 }, at)
                }

                tl.to(tilt, { ...tilts[to], ease: 'power2.inOut', duration: 1 }, at)
                    .to(dims, { opacity: (i) => (finale || i === lit ? 0 : DIM), duration: 0.7 }, at + 0.15)
                    .to(lights, { opacity: (i) => (i === lit ? 1 : 0), duration: 0.5 }, at + 0.4)
            }

            tl.fromTo('.cn-gal-fill', { scaleX: 0 }, { scaleX: 1, duration: total }, 0)
            publishScale()

            return () => {
                el.classList.remove('is-live')
                    ;[wall, tilt, ...dims, ...lights].forEach((node) => gsap.set(node, { clearProps: 'all' }))
            }
        })

        return () => mm.revert()
    }, [n])

    // A pinned-open quote closes when the camera moves on to another photo
    useEffect(() => { setOpen(null) }, [active])

    // ...or when you tap anywhere else / press Escape
    useEffect(() => {
        if (open === null) return undefined
        const onDown = (e) => { if (!e.target.closest('.cn-gal-spot')) setOpen(null) }
        const onKey = (e) => { if (e.key === 'Escape') setOpen(null) }
        document.addEventListener('pointerdown', onDown)
        document.addEventListener('keydown', onKey)
        return () => {
            document.removeEventListener('pointerdown', onDown)
            document.removeEventListener('keydown', onKey)
        }
    }, [open])

    const current = active >= 0 ? FRAMES[active] : null

    return (
        <section id='gallery' className='cn-gal' ref={root} aria-labelledby='gallery-title'>
            <div className='cn-gal-pin'>
                <div className='cn-gal-head'>
                    <div className='cn-sechead'>
                        <span className='cn-kicker'>Gallery</span>
                        <h2 id='gallery-title' className='cn-title'>Behind the code</h2>
                    </div>
                    <p>A few frames from the life outside the editor. Step in, then look for the purple dot on each photo.</p>
                </div>

                <div className='cn-gal-stage'>
                    <div className='cn-gal-tilt'>
                        <div className='cn-gal-wall' style={{ '--ww': worldW(n), '--wh': WORLD_H }}>
                            {FRAMES.map((f, i) => {
                                const L = layout(i)
                                const S = spotOf(f)
                                const isLit = active === i
                                const isOpen = open === i
                                return (
                                    <figure
                                        className={`cn-gal-frame${isLit ? ' is-lit' : ''}${isOpen ? ' is-open' : ''}`}
                                        key={f.label}
                                        style={{ '--cx': L.cx, '--cy': L.cy, '--w': L.w, '--h': L.h, '--r': L.r }}
                                    >
                                        {/* the brass picture light itself: always there, glowing only when it is on */}
                                        <span className='cn-gal-fixture' aria-hidden='true'><i /></span>

                                        {/* the light it throws: warm cone onto the photo + a wash on the wall */}
                                        <span className='cn-gal-light' aria-hidden='true'>
                                            <i className='cn-gal-up' />
                                            <i className='cn-gal-bulb' />
                                            <i className='cn-gal-beam' />
                                        </span>

                                        <div className='cn-gal-mat'>
                                            <div className='cn-gal-photo'>
                                                <img
                                                    src={f.src}
                                                    alt={`${f.label}, photograph from Dhruv Parmar’s gallery`}
                                                    loading={i < 3 ? 'eager' : 'lazy'}
                                                    decoding='async'
                                                />
                                            </div>
                                        </div>
                                        <span className='cn-gal-dim' aria-hidden='true' />

                                        {/* hotspot: hover, tap or focus to read the quote */}
                                        <div
                                            className={`cn-gal-spot${isOpen ? ' is-open' : ''}`}
                                            data-pos={S ? 'custom' : 'corner'}
                                            data-v={!S || S.y > 52 ? 'up' : 'down'}
                                            data-h={!S ? 'r' : S.x < 34 ? 'l' : S.x > 66 ? 'r' : 'c'}
                                            style={S ? { '--sx': S.x, '--sy': S.y } : undefined}
                                        >
                                            <button
                                                type='button'
                                                className='cn-gal-dot'
                                                aria-expanded={isOpen}
                                                aria-describedby={`gal-quote-${i}`}
                                                aria-label={`Read the thought behind ${f.label}`}
                                                onClick={() => setOpen((o) => (o === i ? null : i))}
                                            >
                                                <i className='cn-gal-ring' />
                                                <i className='cn-gal-core' />
                                            </button>
                                            <div className='cn-gal-quote' role='tooltip' id={`gal-quote-${i}`}>
                                                <span className='cn-gal-qmark' aria-hidden='true'>“</span>
                                                <p>{quoteOf(f)}</p>
                                                <span className='cn-gal-qcap'>{f.label}</span>
                                            </div>
                                        </div>

                                        <figcaption className='cn-gal-label'>
                                            <span>{pad(i + 1)}</span> {f.label}
                                        </figcaption>
                                    </figure>
                                )
                            })}
                        </div>
                    </div>
                </div>

                {/* Museum placard for the photo the camera is facing */}
                <div className='cn-gal-placard' aria-hidden='true'>
                    <div className='cn-gal-card' key={active}>
                        <span className='cn-gal-num'>
                            {current ? `${pad(active + 1)} / ${pad(n)}` : 'The wall'}
                        </span>
                        <p className='cn-gal-name'>{current ? current.label : `${n} frames`}</p>
                        <p className='cn-gal-note'>
                            {current
                                ? (current.note || 'A purple dot appears on the photo. Hover it to read a thought.')
                                : 'Scroll to step into the gallery.'}
                        </p>
                    </div>
                </div>

                <div className='cn-gal-progress' aria-hidden='true'>
                    <span className='cn-gal-fill' />
                </div>
            </div>
        </section>
    )
}

export default Reel