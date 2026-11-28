import React from 'react'
import { Form } from 'react-bootstrap'
import { Controller, useForm } from 'react-hook-form'
import { FaInstagram, FaPaperPlane, FaWhatsapp } from 'react-icons/fa'
import { IoMdMail } from 'react-icons/io'
const contact = '/assets/images/contact.jpeg'
const curveArrow = '/assets/images/curve-arrow.png'
const FIELDS = [
  { name: 'sName', label: 'Name', placeholder: 'Enter your name', message: 'Name is required.' },
  { name: 'sSubject', label: 'Subject', placeholder: 'Enter topic to discuss', message: 'Subject to discuss is required.' },
  { name: 'sMessage', label: 'Message', placeholder: 'Enter the message...', message: 'Message is required.', textarea: true }
]

const SOCIALS = [
  { href: 'mailto:dhanparmar23@gmail.com', label: 'Email', Icon: IoMdMail },
  { href: 'tel:9586627577', label: 'WhatsApp', Icon: FaWhatsapp },
  { href: 'https://www.instagram.com/dhan.parmar23/', label: 'Instagram', Icon: FaInstagram }
]

// Cursor spotlight inside the form panel
const handleMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

const ContactUs = () => {
  // const navigate = useNavigate()
  const {
    handleSubmit,
    formState: { errors },
    control
  } = useForm({ mode: 'all', defaultValues: { sName: '', sSubject: '', sMessage: '' } })

  function onSubmit (data) {
    // navigate(`https://wa.me/9586627577?text=Hello%20there,%20I'am%20${watch('sName')}%20and%2C%20I%20wanted%20to%20discuss%20about%20${watch('sSubject')}%20that,%20${watch('sMessage')}`)
    const name = data?.sName
    const subject = data?.sSubject
    const message = data?.sMessage

    // Construct the WhatsApp message with form data
    const whatsappMessage = `Hello there, I'm ${name}, and I wanted to discuss about ${subject}. Here is my message: ${message}`

    // Redirect to WhatsApp with the constructed message
    const whatsappUrl = `https://wa.me/9586627577?text=${encodeURIComponent(whatsappMessage)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <>
      <section className='contact section' id='contact'>
        <h2 data-heading='Get in Touch' className='section-title'>Let&apos;s discuss your Project</h2>

        <div className="contact-container container grid">
          {/* Portrait with social links */}
          <div className="contact-content">
            <div className='left-content'>
              <div className="img-content">
                <div className='img-frame'>
                  <div className='img-inner'>
                    <img src={contact} className='img-fluid' alt='Dhruv Parmar' />
                    <span className='img-claw' aria-hidden='true' />

                    <div className='social-links'>
                      {SOCIALS.map(({ href, label, Icon }) => (
                        <div className='social-link' key={label}>
                          <a href={href} target='_blank' rel="noreferrer" aria-label={label}>
                            <Icon className='card-icon' />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className='hover-section' aria-hidden='true'>
                <span className='hover-text'>Hover Me</span>
                <img src={curveArrow} className='img-fluid' alt='' />
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="contact-content">
            <div className='form-panel' onMouseMove={handleMove}>
              <div className='form-panel-body'>
                <Form className='step-one' autoComplete='off' onSubmit={handleSubmit(onSubmit)} noValidate>
                  {FIELDS.map(({ name, label, placeholder, message, textarea }) => (
                    <div className='input-container' key={name}>
                      <Form.Group controlId={`contact-${name}`}>
                        <Form.Label>{label}</Form.Label>
                        <Controller
                          name={name}
                          control={control}
                          rules={{ required: { value: true, message } }}
                          render={({ field: { onChange, onBlur, value, ref } }) => (
                            <Form.Control
                              ref={ref}
                              as={textarea ? 'textarea' : 'input'}
                              type={textarea ? undefined : 'text'}
                              rows={textarea ? 4 : undefined}
                              placeholder={placeholder}
                              value={value}
                              onChange={onChange}
                              onBlur={onBlur}
                              isInvalid={!!errors[name]}
                            />
                          )}
                        />
                        {errors[name] && (
                          <Form.Control.Feedback type='invalid'>{errors[name].message}</Form.Control.Feedback>
                        )}
                      </Form.Group>
                    </div>
                  ))}

                  <div className='form-actions'>
                    <button type='submit' className='button'>
                      <FaPaperPlane className='button-icon' /> Send Message
                    </button>
                    <span className='form-note'>Opens WhatsApp with your message ready to send.</span>
                  </div>
                </Form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default ContactUs