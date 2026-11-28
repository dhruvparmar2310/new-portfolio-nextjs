import { faAward, faGraduationCap, faBriefcase } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { MdOutlineFileDownload } from 'react-icons/md'
import React, { useState, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { Container, Button } from 'react-bootstrap'
// import DhruvResume from '../../../../public/assets/data/Dhruv_Parmar.pdf'

gsap.registerPlugin(ScrollTrigger)

const TABS = [
  { id: 'experience', label: 'Experience', icon: faBriefcase },
  { id: 'education', label: 'Education', icon: faGraduationCap }
]
const DhruvResume = '/assets/data/Dhruv_Parmar.pdf';

const DATA = {
  experience: [
    {
      start: '2026',
      end: 'Present',
      tag: 'Current Role',
      title: 'Universal Software',
      role: 'Sr. Software Developer',
      icon: faBriefcase,
      current: true
    },
    {
      start: '2022',
      end: '2026',
      tag: 'Previous',
      title: 'Yudiz Solutions Ltd., Ahmedabad',
      role: 'Sr. Software Developer',
      icon: faAward,
      path: { role: 'Internship Trainee', year: '2022' }
    }
  ],
  education: [
    {
      start: '2019',
      end: '2023',
      tag: 'Degree',
      title: 'Darshan University, Rajkot',
      role: 'Bachelor’s of Engineering (B.E.)',
      icon: faGraduationCap
    }
  ]
}

const Qualification = () => {
  const [activeTab, setActiveTab] = useState('experience')
  const sectionRef = useRef(null)
  const sectionTitleRef = useRef(null)
  const contentRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionTitleRef.current, {
        scrollTrigger: {
          trigger: sectionTitleRef.current,
          start: 'top 90%'
        },
        y: 40,
        opacity: 0,
        duration: 1.5,
        ease: 'power2.out'
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Cards slide in from the left, following the spine as it draws
  useLayoutEffect(() => {
    if (!contentRef.current) return
    const tween = gsap.fromTo(
      contentRef.current.children,
      { opacity: 0, x: -24 },
      { opacity: 1, x: 0, duration: 0.7, stagger: 0.18, ease: 'power3.out' }
    )
    return () => tween.kill()
  }, [activeTab])

  // Spotlight that follows the cursor inside a card
  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  const activeIndex = TABS.findIndex((t) => t.id === activeTab)

  return (
    <section id="qualification" className="qualification-section section" ref={sectionRef}>
      <Container>
        <span className="subheading text-center">My Journey</span>
        <h2 className="section-title text-center" ref={sectionTitleRef}>Qualification</h2>

        {/* Segmented tabs with sliding indicator */}
        <div className="qualification-tabs" role="tablist" data-active={activeIndex}>
          <span className="qual-indicator" aria-hidden="true" />
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`qual-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <FontAwesomeIcon icon={tab.icon} className="me-2" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Timeline */}
        <ol className="timeline" ref={contentRef} key={activeTab}>
          {DATA[activeTab].map((item) => (
            <li className={`tl-item ${item.current ? 'is-current' : ''}`} key={item.title}>
              <div className="tl-when">
                <span className="tl-year">{item.start}</span>
                <span className="tl-range">{item.current ? 'Present' : `to ${item.end}`}</span>
              </div>

              <div className="tl-rail" aria-hidden="true">
                <span className="tl-node" />
              </div>

              <div className="tl-main">
                <article className="tl-card" onMouseMove={handleMove}>
                  <div className="tl-card-body">
                    <span className="tl-claw" aria-hidden="true" />
                    <div className="tl-head">
                      <span className="tl-hex">
                        <FontAwesomeIcon icon={item.icon} />
                      </span>
                      <div className="tl-head-text">
                        <span className="badge-role">{item.tag}</span>
                        <h3 className="card-heading">{item.title}</h3>
                        <p className="card-text">{item.role}</p>
                      </div>
                    </div>

                    <div className="tl-foot">
                      <span className="card-date-badge">
                        {item.start} – {item.end}
                      </span>
                    </div>

                    {item.path && (
                      <div className="tl-path">
                        <span className="tl-path-dot" />
                        <p className="card-text">{item.path.role}</p>
                        <span className="card-date">{item.path.year}</span>
                      </div>
                    )}
                  </div>
                </article>
              </div>
            </li>
          ))}
        </ol>

        <div className="text-center mt-5">
          <a href={DhruvResume} download="Dhruv_Parmar" rel="noreferrer">
            <Button variant="primary" className="resume-btn button">
              <MdOutlineFileDownload className="me-2" />
              Download Resume
            </Button>
          </a>
        </div>
      </Container>
    </section>
  )
}

export default Qualification