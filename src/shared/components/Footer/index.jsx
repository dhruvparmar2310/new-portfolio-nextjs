import { FaArrowUp } from 'react-icons/fa'
import { SOCIALS } from '../../constants/socials'

const scrollToTop = () => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
}

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className='footer'>
      <div className='footer-bg'>
        {/* Back to top, sits on the vibranium line */}
        <button type='button' className='footer-top' onClick={scrollToTop} aria-label='Back to top'>
          <FaArrowUp />
        </button>

        <div className='footer-container container'>
          <div className='footer-brand'>
            <span className='footer-name'>Dhruv Parmar</span>
            <p className='footer-copy'>Copyright &#169; {currentYear}. All rights reserved.</p>
          </div>

          <div className='footer-socials'>
            {SOCIALS.map(({ href, title, Icon }) => (
              <div className='social-wrap' key={href}>
                <a href={href} title={title} aria-label={title} target='_blank' className='social-link' rel='noreferrer'>
                  <Icon />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer