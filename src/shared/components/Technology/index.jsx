/* eslint-disable no-unused-vars */
import { useInView } from 'framer-motion'
import React, { useEffect, useLayoutEffect, useRef } from 'react'
const ReactLogo = '/assets/images/tech/react.png'
const ReactQueryLogo = '/assets/images/tech/react-query.png'
const GraphQLLogo = '/assets/images/tech/graphql.png'
const ReduxLogo = '/assets/images/tech/redux.png'
const BootstrapLogo = '/assets/images/tech/bootstrap-logo.png'
const SassLogo = '/assets/images/tech/Sass-Logo.png'
const TailwindLogo = '/assets/images/tech/Tailwind_CSS.png'
const FigmaLogo = '/assets/images/tech/figma-logo.png'
const NextJsLogo = '/assets/images/tech/nextjs-icon.png'
const SocketLogo = '/assets/images/tech/socket-io-icon.png'
const WebpackLogo = '/assets/images/tech/webpack.png'
const ReactRouterLogo = '/assets/images/tech/react-router.png'
const GitLogo = '/assets/images/tech/git_icon.png'
const GithubLogo = '/assets/images/tech/github.png'
const VueLogo = '/assets/images/tech/vue.png'
const JavaScriptLogo = '/assets/images/tech/javascript.png'
const ExpressLogo = '/assets/images/tech/Express.png'
const JenkinsLogo = '/assets/images/tech/jenkins.png'
const JiraLogo = '/assets/images/tech/jira.png'
const CursorLogo = '/assets/images/tech/cursor-ai-logo.png'
const ClaudeLogo = '/assets/images/tech/claude-code.png'
const AntigravityLogo = '/assets/images/tech/antigravity-logo.png'
const NodeLogo = '/assets/images/tech/node-logo.png'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Cursor spotlight inside a tile
const handleMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

const TechGroup = ({ title, items, className = '' }) => (
  <div className={`tech-category-group ${className}`}>
    <div className='tech-panel'>
      <div className='tech-panel-body'>
        <div className='tech-category-head'>
          <h3 className='tech-category-title'>{title}</h3>
          <span className='tech-count'>{items.length} {items.length === 1 ? 'tool' : 'tools'}</span>
        </div>
        <div className='inner-content'>
          {items.map((tech) => (
            <div className='tech-card' key={tech.name} onMouseMove={handleMove}>
              <div className='tech-icon'>
                <img src={tech.img} alt={`${tech.name} Logo`} className='img-fluid' />
              </div>
              <p className='tech-name'>{tech.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
)

const Technology = () => {
  const technologyCardsRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.tech-category-group', {
        scrollTrigger: {
          trigger: technologyCardsRef.current,
          start: 'top 80%'
        },
        opacity: 0,
        y: 40,
        duration: 1.5,
        stagger: 0.2,
        ease: 'power3.out'
      })
    }, technologyCardsRef)

    return () => ctx.revert()
  }, [])

  const frontendTech = [
    { name: 'ReactJs', img: ReactLogo },
    { name: 'NextJs', img: NextJsLogo },
    // { name: 'VueJs', img: VueLogo },
    { name: 'Tailwind CSS', img: TailwindLogo },
    // { name: 'Bootstrap', img: BootstrapLogo },
    { name: 'Sass', img: SassLogo },
    { name: 'Webpack', img: WebpackLogo },
    { name: 'JavaScript', img: JavaScriptLogo },
    { name: 'React Query', img: ReactQueryLogo },
    { name: 'GraphQL', img: GraphQLLogo },
    { name: 'React Router', img: ReactRouterLogo },
    { name: 'Redux', img: ReduxLogo },
  ]

  const backendTech = [
    { name: 'NodeJs', img: NodeLogo },
    { name: 'ExpressJs', img: ExpressLogo },
    { name: 'Socket IO', img: SocketLogo }
  ]

  const toolsDevOps = [
    { name: 'Git', img: GitLogo },
    { name: 'Github', img: GithubLogo },
    { name: 'Jenkins', img: JenkinsLogo },
    { name: 'Jira', img: JiraLogo }
    // { name: 'Figma', img: FigmaLogo },
    // { name: 'Canva', img: CanvaLogo }
  ]

  const aiTools = [
    { name: 'Cursor AI', img: CursorLogo },
    { name: 'Claude Code', img: ClaudeLogo },
    // { name: 'ChatGPT', img: FigmaLogo },
    { name: 'Antigravity', img: AntigravityLogo }
  ]

  return (<>
    <section className="technology section" id='technology' ref={technologyCardsRef}>
      <h2 className='section-title' data-heading='Technologies I Use'>Tech Stack</h2>

      <div className='technology-container container'>
        <TechGroup title='Frontend Engineering' items={frontendTech} className='frontend-group' />

        <div className='tech-bottom-grid'>
          <TechGroup title='Backend & Real Time' items={backendTech} />
          <TechGroup title='Tools & Workflow' items={toolsDevOps} />
          <TechGroup title='AI Power Tools' items={aiTools} />
        </div>
      </div>
    </section>
  </>)
}

export default Technology