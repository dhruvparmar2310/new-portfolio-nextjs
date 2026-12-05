import React from 'react'
import { STACK, STACK_COUNT } from '@/shared/data/about-data'

/*
 * Tech stack as a static "spec sheet": one row per area, every tool visible at once.
 * No pinning, no 3D, no parallax. The only motion is a hover spotlight on pointer devices.
 * Keys in NOTES must match the `title` values in STACK; a group without a note simply shows none.
 */
const NOTES = {
    Frontend: 'Interfaces, state and data fetching',
    Backend: 'APIs and real-time communication',
    Workflow: 'Version control, delivery and planning',
    'AI tools': 'AI-assisted coding and prompting'
}

// Cursor spotlight inside a tool cell (writes CSS variables, no re-render)
const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

const TechWall = () => (
    <section id='stack' className='cn-stack' aria-labelledby='stack-title'>
        <div className='cn-wrap'>
            <div className='cn-stack-head'>
                <div className='cn-sechead'>
                    <span className='cn-kicker'>Technologies I use</span>
                    <h2 id='stack-title' className='cn-title'>Tech stack</h2>
                </div>
                <p className='cn-stack-sum'>
                    <strong>{STACK_COUNT}</strong>
                    tools I use to design, build, ship and speed up delivery.
                </p>
            </div>

            <div className='cn-stack-list'>
                {STACK.map((g) => (
                    <div className='cn-group' key={g.title}>
                        <div className='cn-group-head'>
                            <h3>{g.title}</h3>
                            <p className='cn-group-meta'>{g.items.length} {g.items.length === 1 ? 'tool' : 'tools'}</p>
                            {NOTES[g.title] && <p className='cn-group-note'>{NOTES[g.title]}</p>}
                        </div>

                        <ul className='cn-tools'>
                            {g.items.map((t) => (
                                <li className='cn-tool' key={t.name} onMouseMove={handleMove}>
                                    <span className='cn-plate'>
                                        <img src={t.img} alt={`${t.name} logo`} loading='lazy' decoding='async' />
                                    </span>
                                    <span className='cn-tool-name'>{t.name}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    </section>
)

export default TechWall