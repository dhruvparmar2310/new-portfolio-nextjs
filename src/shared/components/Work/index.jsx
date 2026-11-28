/* eslint-disable no-unused-vars */
import { faArrowRight, faArrowUpRightFromSquare, faTimes } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useRef } from 'react'
const img1 = '/assets/images/project/ijopt-preview.png'
const img2 = '/assets/images/project/physiozine-preview-2.png'
const img3 = '/assets/images/project/grid-master.png'
// const img4 = '/assets/images/project/gorummy-preview.png'
const img4 = '/assets/images/project/savarkundla-scale-preview.png'
const img5 = '/assets/images/project/bhagavadgita-preview.png'
const img6 = '/assets/images/project/maakrupa-preview.png'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// NOTE: category / description / tags are placeholder copy. Edit them to match each project.
const PROJECTS = [
  {
    img: img3,
    title: 'Grid Master Live',
    link: 'https://www.gridmaster.live/',
    category: 'Web App',
    description: 'A live, interactive grid experience built for fast updates and smooth interaction.',
    tags: ['ReactJs', 'Sass']
  },
  {
    img: img2,
    title: 'PhysioZine',
    link: 'https://physiozine.vercel.app/',
    category: 'Healthcare',
    description: 'A physiotherapy platform for reading, learning and discovering practice resources.',
    tags: ['ReactJs', 'Bootstrap']
  },
  // { img: img4, title: 'Saudi Game', link: 'https://saudi-fe.game.webdevprojects.cloud/' },
  {
    img: img4,
    title: 'Savarkundla Scales',
    link: 'https://savarkundla-scales.vercel.app/',
    category: 'Business Site',
    description: 'A clean product showcase for a weighing-scale business, easy to browse on any device.',
    tags: ['ReactJs', 'Sass']
  },
  {
    img: img1,
    title: 'Indian Journal of Physical Therapy',
    link: 'https://ijopt.co.in/',
    category: 'Publication',
    description: 'The official site of a peer-reviewed journal, with issues and articles organised for readers.',
    tags: ['ReactJs', 'Bootstrap']
  },
  {
    img: img5,
    title: 'BhagavadGita - As It Is',
    link: 'https://bhagavad-gita-zeta.vercel.app/',
    category: 'Reading App',
    description: 'A distraction-free reader for the Bhagavad Gita, chapter by chapter and verse by verse.',
    tags: ['ReactJs', 'Sass']
  },
  {
    img: img6,
    title: 'MaaKrupa',
    link: 'https://dhruvparmar2310.github.io/MaaKrupa/index.html',
    category: 'Static Site',
    description: 'A lightweight, responsive website built with a focus on clear layout and fast loading.',
    tags: ['HTML', 'CSS']
  }
  // { img: img3, title: 'Rummy Rani', link: 'https://rummyrani.co.in/' },
]

// Cursor spotlight inside a card
const handleMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

const Work = () => {
  const workContainerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.work-card', {
        scrollTrigger: {
          trigger: workContainerRef.current,
          start: 'top 80%'
        },
        opacity: 0,
        y: 50, // a little more distance for ghost effect
        duration: 2, // slower
        stagger: 0.4, // slower appearance one-by-one
        ease: 'power3.out' // smooth, ghost-like easing
      })
    }, workContainerRef)

    return () => ctx.revert()
  }, [])

  return (
    <>
      <section className='work section' id='work'>
        <h2 data-heading='Work Highlights' className='section-title'>Recent Works</h2>

        <div ref={workContainerRef} className='work-container container grid'>
          {PROJECTS.map((item) => (
            <div className='work-card' key={item.title} onMouseMove={handleMove}>
              <div className='work-card-inner'>
                <div className='work-card-header'>
                  <img src={item.img} alt={`${item.title} preview`} className='work-img img-fluid' />
                  <span className='work-claw' aria-hidden='true' />
                  <span className='work-category'>{item.category}</span>
                  <span className='work-hex' aria-hidden='true'>
                    <FontAwesomeIcon icon={faArrowRight} />
                  </span>
                </div>

                <div className='work-card-body'>
                  <h2 className='work-card-title'>{item.title}</h2>
                  <p className='work-desc'>{item.description}</p>

                  <ul className='work-tags'>
                    {item.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>

                  <a
                    href={item.link}
                    target='_blank'
                    className='button work-link'
                    rel='noreferrer'
                    aria-label={`Explore ${item.title}`}
                  >
                    Explore <FontAwesomeIcon icon={faArrowUpRightFromSquare} size='xs' />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section >
    </>
  )
}

export default Work