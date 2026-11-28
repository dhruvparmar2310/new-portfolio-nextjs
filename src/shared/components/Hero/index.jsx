/* eslint-disable react/prop-types */
import React from 'react'
import { FaUser, FaWhatsapp } from 'react-icons/fa'
import { IoMdMail } from 'react-icons/io'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser } from '@fortawesome/free-solid-svg-icons'
import FlipWords from '../FlipWords'

const MARQUEE_ITEMS = [
  'React.js', 'Next.js', 'Frontend Architecture', 'Performance',
  'AI Workflows', 'Prompt Engineering', 'Cyber-security'
]

const Star = () => (
  <svg className='marquee-star' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
    <path d='M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z' />
  </svg>
)

const MarqueeGroup = ({ hidden }) => (
  <div className='marquee-group' aria-hidden={hidden ? 'true' : undefined}>
    {MARQUEE_ITEMS.map((item, i) => (
      <React.Fragment key={item}>
        <span className={`marquee-item${i % 2 ? ' is-outline' : ''}`}>{item}</span>
        <Star />
      </React.Fragment>
    ))}
  </div>
)

const Hero = ({ heroRef, titleRef, subtitleRef, descRef, btnRef, text, portrait }) => (
            <section className='home' id='home' ref={heroRef}>
              {/* <FluidCursor /> */}

              {/* Decorative layers */}
              <div className='hero-grid' aria-hidden='true' />
              <div className='hero-spotlight' aria-hidden='true' />
              <div className='hero-grain' aria-hidden='true' />

              <div className='home-container container grid'>
                {/* ---------- Left: copy ---------- */}
                <div className='data'>
                  <div className='hero-badge'>
                    <span className='badge-dot' />
                    Available for new projects
                  </div>

                  <h1 className='title gradient-text' ref={titleRef}>
                    {text}
                    <span className='custom-cursor' />
                  </h1>

                  <h3 className='subtitle' ref={subtitleRef}>
                    {/* React.js Developer |{' '} */}
                    <span className='relative inline-block'>
                      <FlipWords
                        words={[
                          'React.js Specialist',
                          'Next.js Developer',
                          'Frontend Architect',
                          'AI & Prompt Engineer',
                          'Cyber-security Learner',
                          'Performance Engineering'
                        ]}
                        duration={3000}
                      />
                    </span>
                  </h3>

                  <p className='description' ref={descRef}>
                    Crafting fast, scalable web experiences with modern technologies and AI-driven workflows.
                  </p>

                  <div className='cta-row' ref={btnRef}>
                    <a href='#about' className='button'>
                      <FaUser className='button-icon' />
                      More About Me
                    </a>

                    <a href='mailto:dhanparmar23@gmail.com' className='button button-ghost'>
                      Get in touch
                    </a>
                  </div>
                </div>

                {/* ---------- Right: visual composition ---------- */}
                <div className='hero-visual'>
                  <div className='hero-glow' aria-hidden='true' />
                  <div className='arch-outline' aria-hidden='true' />

                  <div className='portrait-arch'>
                    <img src={portrait} alt='Portrait of Dhruv Parmar' className='home-img' />
                  </div>

                  {/* Rotating text badge, links to About */}
                  <a href='#about' className='hero-ring' aria-label='Scroll to About section'>
                    <svg className='ring-text' viewBox='0 0 120 120' aria-hidden='true'>
                      <defs>
                        <path id='ringPath' d='M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0' />
                      </defs>
                      <text>
                        <textPath href='#ringPath' textLength='284' lengthAdjust='spacing'>
                          React.js • Next.js • Frontend • AI Workflows •{' '}
                        </textPath>
                      </text>
                    </svg>
                    <svg
                      className='ring-arrow'
                      viewBox='0 0 24 24'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      aria-hidden='true'
                    >
                      <path d='M7 17 17 7M8 7h9v9' />
                    </svg>
                  </a>

                  {/* Floating chips */}
                  <span className='hero-chip chip-1'>React.js</span>
                  <span className='hero-chip chip-2'>Next.js</span>
                  <span className='hero-chip chip-3'>GSAP motion</span>
                </div>

                {/* =================================================
                    CONTACT INFO
                ================================================= */}
                <div className='my-info'>
                  {/* WhatsApp */}
                  <div className='info-item'>
                    <FaWhatsapp className='info-icon' />
                    <div>
                      <h3 className='info-title'> Whatsapp </h3>

                      <span className='info-subtitle' onClick={() => window.open('https://wa.me/9586627577', '_blank')}>
                        958-662-7577
                      </span>
                    </div>
                  </div>

                  {/* Email */}
                  <div className='info-item'>
                    <IoMdMail className='info-icon' />
                    <div>
                      <h3 className='info-title'> Email </h3>

                      <span
                        className='info-subtitle'
                        onClick={() => {
                          window.location.href = 'mailto:dhanparmar23@gmail.com'
                        }}
                      >
                        dhanparmar23@gmail.com
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* ---------- Skills marquee ---------- */}
              <div className='hero-marquee'>
                <div className='marquee-track'>
                  <MarqueeGroup />
                  <MarqueeGroup hidden />
                </div>
              </div>
            </section>


)

export default Hero
