/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const LOADING_MESSAGES = [
  'THE SHADOW AWAKENS...',
  'THE LEGACY RISES...',
  'THE SPIRIT OF THE KING AWAKENS...',
  'THE POWER WITHIN RISES...',
  'THE KINGDOM AWAITS...',
  'THE TIME HAS COME...',
  'ENTER THE WORLD OF DHRUV PARMAR...'
]

// Total fake-load time. Was 15000 ms originally; 8400 ms gives each of the
// 7 messages about 1.2 s on screen, long enough to read.
const TOTAL_DURATION = 8400

// Mostly steady with a soft ease at both ends
const easeProgress = (t) => 0.7 * t + 0.3 * (t * t * (3 - 2 * t))

const Loader = ({ onLoaded }) => {
  const [progress, setProgress] = useState(0)
  const [messageIndex, setMessageIndex] = useState(0)
  const loaderRef = useRef(null)
  const contentRef = useRef(null)
  const onLoadedRef = useRef(onLoaded)

  // Keep the latest callback without restarting the loader when the parent re-renders
  useEffect(() => {
    onLoadedRef.current = onLoaded
  }, [onLoaded])

  useEffect(() => {
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = originalOverflow
    }
  }, [])

  useEffect(() => {
    let raf = 0
    let exitTimer = 0
    let tl = null
    const start = performance.now()

    const tick = (now) => {
      const t = Math.min((now - start) / TOTAL_DURATION, 1)
      const value = Math.floor(easeProgress(t) * 100)
      setProgress(value)
      // Message follows elapsed time (not progress) so each one stays up equally long
      setMessageIndex(Math.min(Math.floor(t * LOADING_MESSAGES.length), LOADING_MESSAGES.length - 1))

      if (t < 1) {
        raf = requestAnimationFrame(tick)
        return
      }

      setProgress(100)
      setMessageIndex(LOADING_MESSAGES.length - 1)

      exitTimer = window.setTimeout(() => {
        // Trigger system vibration if supported by the browser/device
        if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
          window.navigator.vibrate([100, 50, 100])
        }

        tl = gsap.timeline({
          onComplete: () => {
            if (onLoadedRef.current) onLoadedRef.current()
          }
        })

        tl.to(contentRef.current, {
          scale: 1.02,
          opacity: 0,
          duration: 0.5,
          ease: 'power2.in'
        }).to(
          loaderRef.current,
          {
            opacity: 0,
            duration: 0.8,
            ease: 'power2.inOut'
          },
          '-=0.2'
        )
      }, 300)
    }

    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(exitTimer)
      if (tl) tl.kill()
    }
  }, [])

  useEffect(() => {
    const tl = gsap.timeline()
    tl.fromTo(
      loaderRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.4 }
    ).fromTo(
      contentRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
      '-=0.2'
    )
    return () => tl.kill()
  }, [])

  const getDynamicStatus = () => {
    if (progress < 40) return 'GETTING READY'
    if (progress < 90) return 'ALMOST THERE'
    return 'DONE'
  }

  return (
    <div ref={loaderRef} className="loader-overlay">
      <div className="loader-ambient-glow" />
      <div className="loader-grid-overlay" />

      <div className="loader-content" ref={contentRef}>
        <div className="loader-top-bar">
          <span className="loader-badge">SECURE ACCESS</span>
          <span className="loader-top-meta">WAKANDA PROTOCOL</span>
        </div>

        <div className="loader-center-stage">
          <div className="loader-main">
            <div className="loader-title-group">
              <h1 className="loader-heading">DHRUV PARMAR</h1>
              <p className="loader-subheading">INTERACTIVE PORTFOLIO EXPERIENCE</p>
            </div>

            <div className="loader-status-container">
              <span className="loader-status-text" key={messageIndex}>{LOADING_MESSAGES[messageIndex]}</span>
            </div>
          </div>

          {/* Vibranium hex emblem: its outline fills as progress rises */}
          <div className="loader-emblem" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label="Loading">
            <svg viewBox="0 0 200 220" className="emblem-svg" aria-hidden="true">
              <polygon className="emblem-ring" points="100,10 182,57 182,163 100,210 18,163 18,57" />
              <polygon className="emblem-track" points="100,24 170,64 170,156 100,196 30,156 30,64" />
              <polygon
                className="emblem-fill"
                points="100,10 182,57 182,163 100,210 18,163 18,57"
                pathLength="100"
                style={{ strokeDashoffset: 100 - progress }}
              />
            </svg>
            <div className="emblem-readout">
              <span className="loader-counter">{progress}</span>
              <span className="emblem-unit">%</span>
            </div>
          </div>
        </div>

        <div className="loader-bottom-bar">
          <div className="loader-progress-track">
            <div className="loader-progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="loader-footer-meta">
            <span>LOADING...</span>
            <span className="loader-dynamic-status">{getDynamicStatus()}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Loader