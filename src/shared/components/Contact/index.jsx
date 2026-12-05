import React, { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { FaInstagram, FaPaperPlane, FaWhatsapp } from 'react-icons/fa'
import { IoMdMail } from 'react-icons/io'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const portrait = '/assets/images/profile-pic.jpeg'

const EMAIL = 'dhanparmar23@gmail.com'
// wa.me needs the country code and no "+" or spaces (91 = India)
const WHATSAPP_NUMBER = '919586627577'

const TITLE = 'Let’s build something worth remembering.'

const CHANNELS = [
  { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, Icon: IoMdMail },
  { label: 'WhatsApp', value: 'Chat on WhatsApp', href: `https://wa.me/${WHATSAPP_NUMBER}`, Icon: FaWhatsapp, external: true },
  { label: 'Instagram', value: '@dhan.parmar23', href: 'https://www.instagram.com/dhan.parmar23/', Icon: FaInstagram, external: true }
]

const PROJECT_TYPES = ['Website', 'Web app', 'Animation and UI', 'Something else']

// Cursor spotlight inside the form panel (writes CSS variables, no re-render)
const handleMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

const ArrowIcon = () => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
    <path d='M7 17 17 7M8 7h9v9' />
  </svg>
)

// Underline field with a floating label
const Field = ({ id, label, error, textarea = false, registration }) => {
  const Tag = textarea ? 'textarea' : 'input'
  return (
    <div className={`ct-field ct-reveal${error ? ' has-error' : ''}`}>
      <Tag
        id={id}
        className='ct-input'
        placeholder=' '
        autoComplete='off'
        rows={textarea ? 4 : undefined}
        type={textarea ? undefined : 'text'}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...registration}
      />
      <label htmlFor={id} className='ct-label'>{label}</label>
      <span className='ct-bar' aria-hidden='true' />
      {error && <p className='ct-error' id={`${id}-error`} role='alert'>{error.message}</p>}
    </div>
  )
}

/*
 * Props
 *  - isPage: true on the dedicated /contact page (h1 heading + room for the fixed header).
 */
const ContactUs = ({ isPage = false }) => {
  const Title = isPage ? 'h1' : 'h2'
  const rootRef = useRef(null)
  const [time, setTime] = useState('')
  const [waUrl, setWaUrl] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    mode: 'onTouched',
    defaultValues: { sName: '', sSubject: '', sMessage: '', aTypes: [] }
  })

  // Live local time (client only, so server and browser HTML always match)
  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-IN', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata'
    })
    const tick = () => setTime(format.format(new Date()))
    tick()
    const id = setInterval(tick, 30000)
    return () => clearInterval(id)
  }, [])

  // One orchestrated entrance, then gentle parallax on the background layers
  useEffect(() => {
    if (!rootRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo('.ct-word-in', { yPercent: 115 }, { yPercent: 0, duration: 1.2, stagger: 0.08 })
        .fromTo(['.ct-lede', '.ct-badge'], { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, stagger: 0.12 }, '-=0.7')
        .fromTo('.ct-channel', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 }, '-=0.6')
        .fromTo('.ct-person', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9 }, '-=0.5')
        .fromTo(
          '.ct-panel-wrap',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'power4.inOut', clearProps: 'clipPath' },
          0.5
        )
        .fromTo('.ct-reveal', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.1 }, '-=0.8')

      gsap.to('.ct-bgtext', {
        xPercent: -12,
        ease: 'none',
        scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom top', scrub: true }
      })

      gsap.fromTo(
        '.ct-glow',
        { yPercent: -15 },
        {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom top', scrub: true }
        }
      )
    }, rootRef)

    return () => ctx.revert()
  }, [])

  function onSubmit (data) {
    const types = Array.isArray(data.aTypes) ? data.aTypes : []
    const text = [
      `Hello Dhruv, I’m ${data.sName.trim()}.`,
      `I’d like to talk about: ${data.sSubject.trim()}.`,
      types.length ? `I’m looking for: ${types.join(', ')}.` : '',
      data.sMessage.trim()
    ].filter(Boolean).join(' ')

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    setWaUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className='ct' id='contact' ref={rootRef} aria-labelledby='ct-title' style={isPage ? undefined : { paddingTop: '6rem' }}>
      <div className='ct-glow' aria-hidden='true' />
      <div className='ct-bgtext' aria-hidden='true'>Contact</div>

      <div className='ct-container'>
        {/* ---------- Headline ---------- */}
        <div className='ct-intro'>
          <Title className='ct-title' id='ct-title'>
            {TITLE.split(' ').map((word, i) => (
              <React.Fragment key={`${word}-${i}`}>
                <span className='ct-word'><span className='ct-word-in'>{word}</span></span>{' '}
              </React.Fragment>
            ))}
          </Title>
          <p className='ct-lede'>
            Tell me a little about what you’re building. The more context you share, the better I can help.
          </p>
        </div>

        <div className='ct-body'>
          {/* ---------- Left: ways to reach me ---------- */}
          <aside className='ct-side'>
            <p className='ct-badge'>
              <span className='ct-badge-dot' aria-hidden='true' />
              Available for new projects
            </p>

            <ul className='ct-channels' aria-label='Contact channels'>
              {CHANNELS.map(({ label, value, href, Icon, external }) => (
                <li className='ct-channel' key={label}>
                  <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    <span className='ct-channel-icon' aria-hidden='true'><Icon /></span>
                    <span className='ct-channel-text'>
                      <span className='ct-channel-label'>{label}</span>
                      <span className='ct-channel-value'>{value}</span>
                    </span>
                    <span className='ct-channel-arrow'><ArrowIcon /></span>
                  </a>
                </li>
              ))}
            </ul>

            <div className='ct-person'>
              <div className='ct-person-edge'>
                <div className='ct-person-media'>
                  <img src={portrait} alt='Dhruv Parmar' width={220} height={280} loading='lazy' decoding='async' />
                </div>
              </div>
              <div className='ct-person-text'>
                <strong>Dhruv Parmar</strong>
                <span>Software Developer</span>
                <span>Ahmedabad, India</span>
                {time && <span className='ct-time'>Local time {time} IST</span>}
              </div>
            </div>
          </aside>

          {/* ---------- Right: form ---------- */}
          <div className='ct-panel-wrap'>
            <div className='ct-panel'>
              <div className='ct-panel-body' onMouseMove={handleMove}>
                <span className='ct-claw' aria-hidden='true' />

                <h2 className='ct-panel-title ct-reveal'>Project details</h2>
                <p className='ct-panel-hint ct-reveal'>Takes about a minute. Name, subject and message are required.</p>

                <form className='ct-form' autoComplete='off' onSubmit={handleSubmit(onSubmit)} noValidate>
                  <Field
                    id='ct-name'
                    label='Your name'
                    error={errors.sName}
                    registration={register('sName', { validate: (v) => v.trim() !== '' || 'Name is required.' })}
                  />
                  <Field
                    id='ct-subject'
                    label='What would you like to discuss?'
                    error={errors.sSubject}
                    registration={register('sSubject', { validate: (v) => v.trim() !== '' || 'Please add a subject.' })}
                  />
                  <Field
                    id='ct-message'
                    label='Tell me about your project'
                    textarea
                    error={errors.sMessage}
                    registration={register('sMessage', { validate: (v) => v.trim() !== '' || 'Message is required.' })}
                  />

                  <fieldset className='ct-types ct-reveal'>
                    <legend>I’m looking for (optional)</legend>
                    <div className='ct-chips'>
                      {PROJECT_TYPES.map((type) => (
                        <label className='ct-chip' key={type}>
                          <input type='checkbox' className='sr-only' value={type} {...register('aTypes')} />
                          <span>{type}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className='ct-actions ct-reveal'>
                    <button type='submit' className='button'>
                      <FaPaperPlane className='button-icon' /> Send message
                    </button>
                    <span className='ct-note'>Opens WhatsApp with your message ready to send.</span>
                  </div>

                  <p className='ct-status' role='status' aria-live='polite'>
                    {waUrl && (
                      <>
                        Your message is ready. WhatsApp should open in a new tab. If it doesn’t,{' '}
                        <a href={waUrl} target='_blank' rel='noopener noreferrer'>open it here</a>.
                      </>
                    )}
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactUs