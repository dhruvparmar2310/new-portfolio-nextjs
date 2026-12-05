import React from 'react'
import Link from 'next/link'

const FOCUS_POINTS = [
    'Frontend architecture & UI engineering',
    'API-driven and real-time web applications',
    'Fast, accessible and SEO-friendly builds'
]

/*
 * Closing call-to-action of the home page. Leads to the dedicated /contact page.
 * `.fade-up` is animated by the home page's ScrollTrigger setup.
 * No client-side hooks are used, so this stays a server-compatible component.
 */
const HomeCta = () => {
    return (
        <section className='home-cta'>
            <div className='home-cta-inner fade-up'>
                <div className='home-cta-card'>
                    <div className='home-cta-body'>
                        <span className='home-cta-claw' aria-hidden='true' />

                        {/* Left: title */}
                        <div className='home-cta-head'>
                            <span className='home-cta-status'>
                                <span className='home-cta-status-dot' aria-hidden='true' />
                                Open to new projects
                            </span>
                            <h2 className='home-cta-title'>
                                Have a project <span className='gradient-text'>in mind?</span>
                            </h2>
                        </div>

                        {/* Right: content + button */}
                        <div className='home-cta-content'>
                            <p className='home-cta-text'>
                                I'm always open to interesting projects, meaningful collaborations, and opportunities to build something impactful.
                            </p>

                            <ul className='home-cta-points'>
                                {FOCUS_POINTS.map((point) => (
                                    <li key={point}>{point}</li>
                                ))}
                            </ul>

                            <div className='home-cta-actions'>
                                <Link href='/contact' className='button'>
                                    Let's Talk
                                </Link>
                                {/* <a href='mailto:dhanparmar23@gmail.com' className='button button-ghost'>
                                    dhanparmar23@gmail.com
                                </a> */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HomeCta