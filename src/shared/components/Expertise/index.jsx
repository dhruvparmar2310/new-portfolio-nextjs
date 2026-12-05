import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBrain, faCode, faLayerGroup, faNetworkWired, faPlug, faServer } from '@fortawesome/free-solid-svg-icons'

const EXPERTISE = [
  {
    id: '01',
    icon: faCode,
    title: 'Frontend Architecture',
    description:
      'Engineering scalable, maintainable and high-performance web applications with modern frontend architecture and component-driven development.',
    technologies: ['React.js', 'Next.js', 'JavaScript', 'Design Patterns', 'Component Architecture']
  },
  {
    id: '02',
    icon: faLayerGroup,
    title: 'UI & Experience Engineering',
    description:
      'Turning complex designs into polished, responsive interfaces with attention to accessibility, interaction design and seamless user experiences.',
    technologies: ['SCSS', 'GSAP', 'Responsive Design', 'UI/UX', 'Micro-interactions']
  },
  {
    id: '03',
    icon: faNetworkWired,
    title: 'Data & Application Engineering',
    description:
      'Building data-driven applications with efficient state management, seamless API integration and real-time communication between systems.',
    technologies: ['Redux Toolkit', 'TanStack Query', 'GraphQL', 'REST APIs', 'Socket.IO']
  },
  {
    id: '04',
    icon: faBrain,
    title: 'AI-Powered Development',
    description:
      'Leveraging AI tools, intelligent APIs and modern development workflows to build smarter applications and accelerate engineering productivity.',
    technologies: ['Claude Code', 'AI-Assisted Coding', 'Prompt Engineering']
  }
]

const CORE_STACK = [
  'React.js',
  'Next.js',
  'JavaScript',
  'Redux Toolkit',
  'React Query',
  'GraphQL',
  'SCSS',
  'Node.js'
]

// Cursor spotlight inside a card
const handleMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

const Expertise = () => {
  return (
    <section className='expertise section' id='expertise'>
      <div className='expertise-grid-bg' aria-hidden='true' />
      <div className='expertise-glow' aria-hidden='true' />

      <div className='expertise-container container'>
        {/* Section heading: same treatment as the About section */}
        <div className='expertise-header fade-up'>
          <h2 className='expertise-heading gradient-text'>
            <span className='expertise-heading-line'>What I</span>{' '}
            <span className='expertise-heading-line'>build</span>
          </h2>
          <div className='expertise-rule' aria-hidden='true' />
        </div>

        {/* Expertise cards */}
        <div className='expertise-list'>
          {EXPERTISE.map((item, index) => (
            <article
              className='expertise-card fade-up'
              key={item.id}
              style={{ '--card-index': index }}
              onMouseMove={handleMove}
            >
              <div className='expertise-card-body'>
                <span className='expertise-claw' aria-hidden='true' />

                <div className='expertise-card-top'>
                  <span className='expertise-number'>{item.id}</span>

                  <span className='expertise-icon' aria-hidden='true'>
                    <FontAwesomeIcon icon={item.icon} />
                  </span>
                </div>

                <div className='expertise-card-content'>
                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </div>

                <div className='expertise-technologies'>
                  {item.technologies.map((technology) => (
                    <span className='expertise-tech' key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <span className='expertise-card-line' aria-hidden='true' />
              </div>
            </article>
          ))}
        </div>

        {/* Core stack */}
        <div className='expertise-stack fade-up'>
          <div className='expertise-stack-body'>
            <div className='stack-heading'>
              <span className='stack-pulse' />
              <span>CORE TECHNOLOGY STACK</span>
            </div>

            <div className='stack-track'>
              {CORE_STACK.map((technology) => (
                <span className='stack-item' key={technology}>
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Expertise