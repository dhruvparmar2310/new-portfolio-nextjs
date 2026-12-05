/* eslint-disable no-unused-vars */
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faExpand, faXmark, faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons'
const img6 = '/assets/images/gallery/img-18.jpeg'
const img8 = '/assets/images/gallery/img-20.jpeg'
const img9 = '/assets/images/gallery/img-16.png'
const img10 = '/assets/images/gallery/img-19.jpeg'
const img12 = '/assets/images/gallery/img-12.jpg'
const img13 = '/assets/images/gallery/profile-2.jpeg'
const img14 = '/assets/images/gallery/profile-3.jpeg'
// const img5 = '/assets/images/gallery/img-5.jpg'
const img15 = '/assets/images/gallery/img-15.jpg'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const images = [
  { src: img9, label: 'Ride Legacy' },
  { src: img14, label: 'Quiet Luxury' },
  { src: img6, label: "Nature's Golden Embrace" },
  { src: img13, label: 'Wedding Day Charm' },
  { src: img8, label: 'Professional Charm' },
  { src: img10, label: 'Traveling Vibe' }
]

/*
 * Props
 *  - isPage: true on the dedicated /gallery page (h1 heading + room for the header).
 */
const Gallery = ({ isPage = false }) => {
  const Title = isPage ? 'h1' : 'h2'
  const containerRef = useRef(null)
  const descriptionRef = useRef(null)
  const closeRef = useRef(null)
  const triggerRef = useRef(null)
  const [active, setActive] = useState(null) // index of the open image, or null

  useEffect(() => {
    const items = containerRef.current.querySelectorAll('.item')
    const description = descriptionRef.current

    gsap.fromTo(description,
      {
        opacity: 0,
        y: 40,
        filter: 'blur(10px)'
      },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: description,
          start: 'top 90%',
          toggleActions: 'play none none none'
        }
      }
    )

    items.forEach((item, index) => {
      gsap.fromTo(item,
        {
          opacity: 0,
          y: 80,
          filter: 'blur(20px)'
        },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 2,
          ease: 'slow(0.7, 0.7, false)',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      )
    })
  }, [])

  const open = (index, e) => {
    triggerRef.current = e.currentTarget
    setActive(index)
  }

  const close = useCallback(() => {
    setActive(null)
    if (triggerRef.current) triggerRef.current.focus()
  }, [])

  const step = useCallback((dir) => {
    setActive((i) => (i === null ? i : (i + dir + images.length) % images.length))
  }, [])

  // Lightbox: keyboard controls, scroll lock, initial focus
  useEffect(() => {
    if (active === null) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    if (closeRef.current) closeRef.current.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [active === null, close, step])

  const current = active !== null ? images[active] : null

  return (
    <section className='gallery-section section' id="clicks" style={isPage ? { paddingTop: '9rem' } : undefined}>
      <Title data-heading="Captured Moments" className="section-title">Gallery</Title>

      <div className='container' ref={containerRef}>
        <p className='gallery-tagline' ref={descriptionRef}>Frames that speak without words</p>
        <div className='gallery'>
          {images.map(({ src, label }, index) => (
            <div className='item' key={index}>
              <button
                type='button'
                className='item-btn'
                onClick={(e) => open(index, e)}
                aria-label={`View ${label} full size`}
              >
                <img src={src} alt={`Gallery ${index + 1}`} loading="lazy" />
                <span className='item-claw' aria-hidden='true' />
                <span className='item-zoom' aria-hidden='true'>
                  <FontAwesomeIcon icon={faExpand} />
                </span>
                <span className="hover-popup">{label}</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {current && createPortal(
        <div
          className='gallery-lightbox'
          role='dialog'
          aria-modal='true'
          aria-label={current.label}
          onClick={close}
        >
          <button type='button' className='lb-close' ref={closeRef} onClick={close} aria-label='Close'>
            <FontAwesomeIcon icon={faXmark} />
          </button>

          <button
            type='button'
            className='lb-nav lb-prev'
            onClick={(e) => { e.stopPropagation(); step(-1) }}
            aria-label='Previous image'
          >
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>

          <figure className='lb-stage' onClick={(e) => e.stopPropagation()}>
            <div className='lb-frame'>
              <img key={active} src={current.src} alt={current.label} className='lb-img' />
            </div>
            <figcaption className='lb-caption'>
              <span className='lb-title'>{current.label}</span>
              <span className='lb-count'>{active + 1} / {images.length}</span>
            </figcaption>
          </figure>

          <button
            type='button'
            className='lb-nav lb-next'
            onClick={(e) => { e.stopPropagation(); step(1) }}
            aria-label='Next image'
          >
            <FontAwesomeIcon icon={faChevronRight} />
          </button>
        </div>,
        document.body
      )}
    </section>
  )
}

export default Gallery