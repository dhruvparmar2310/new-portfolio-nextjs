
/* eslint-disable react/prop-types */
import React, { useEffect } from 'react'
import { ReactLenis, useLenis } from 'lenis/react'
import { useRouter } from 'next/router'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const ScrollController = () => {
  const lenis = useLenis()
  const router = useRouter()

  useEffect(() => {
    if (!lenis) return

    const handleRouteChange = () => {
      // Stop any currently running scroll animation
      lenis.stop()

      // Immediately reset Lenis and browser scroll positions
      lenis.scrollTo(0, {
        immediate: true,
        force: true
      })

      window.scrollTo(0, 0)

      // Re-enable scrolling
      lenis.start()

      // Refresh GSAP after layout updates
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          ScrollTrigger.refresh()
        })
      })
    }

    router.events.on('routeChangeComplete', handleRouteChange)

    return () => {
      router.events.off('routeChangeComplete', handleRouteChange)
    }
  }, [lenis, router.events])

  return null
}

const SmoothScroll = ({ children }) => {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.8,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false
      }}
    >
      <ScrollController />
      {children}
    </ReactLenis>
  )
}

export default SmoothScroll
