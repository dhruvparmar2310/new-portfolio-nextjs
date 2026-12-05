import { FAQ_QUESTIONS } from '@/shared/data/about-data'
import React from 'react'

/* Plain details/summary: accessible, crawlable, works without JavaScript.
   The same questions are exposed to search engines as FAQPage JSON-LD (see content.js). */
const FAQ = () => (
    <section id='faq' className='cn-faq' aria-labelledby='faq-title'>
        <div className='cn-wrap cn-faq-grid'>
            <div className='cn-faq-side'>
                <div className='cn-sechead'>
                    <span className='cn-kicker'>FAQ</span>
                    <h2 id='faq-title' className='cn-title'>Questions, answered</h2>
                </div>
                <p>A quick overview of who I am, what I use and how I work.</p>
            </div>

            <div className='cn-faq-list'>
                {FAQ_QUESTIONS.map((item, i) => (
                    <details className='cn-qa' key={item.q} open={i === 0 ? true : undefined}>
                        <summary>
                            <h3>{item.q}</h3>
                            <span className='cn-plus' aria-hidden='true' />
                        </summary>
                        <p>{item.a}</p>
                    </details>
                ))}
            </div>
        </div>
    </section>
)

export default FAQ