import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/*
 * Wrapper for the content of an inner page. Header, footer and smooth scroll
 * live once in pages/_app.js, so this only handles what every page needs
 * when it opens: start at the top, then re-measure the scroll animations.
 */
const SiteLayout = ({ children }) => {
  useEffect(() => {
    window.scrollTo(0, 0)
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [])

  return <div className='page-content'>{children}</div>
}

export default SiteLayout