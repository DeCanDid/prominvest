'use client'

import { useState } from 'react'
import { Mail, MapPin, Phone, Clock } from 'lucide-react'
import Banner from '@/components/Banner'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <main>
      {/* Hero Section */}
      <Banner heading={'Contact Us'}
              paragraph='Get in touch with our team to discuss your industrial needs'
              img={'/images/power.png'} linkPage={'/checkout'} linkText={'Get Started'}
              learnMore={'Services'} learnMoreLink='/servces' />
      
      
      {/* <section className="relative bg-gradient-to-br from-secondary to-secondary/80 text-secondary-foreground py-16 md:py-24">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 transform rotate-45 -translate-y-24 -translate-x-24"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl opacity-90 max-w-2xl">
            Get in touch with our team to discuss your industrial needs
          </p>
        </div>
      </section> */}

      {/* Contact Information */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Address */}
            <div className="bg-muted p-8 rounded-lg border border-border hover:border-primary/50 transition-colors">
              <div className="flex items-start gap-4">
                <MapPin className="text-primary flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Address</h3>
                  <p className="text-foreground/70">
                    873, Lodigiani close,<br />
                    Gwarimpa district, FCT,<br />
                    Abuja, Nigeria
                  </p>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-muted p-8 rounded-lg border border-border hover:border-primary/50 transition-colors">
              <div className="flex items-start gap-4">
                <Mail className="text-primary flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Email</h3>
                  <a
                    href="mailto:md@prominvest.com"
                    className="text-primary hover:underline font-semibold"
                  >
                    md@prominvest.com
                  </a>
                  <p className="text-foreground/70 text-sm mt-2">
                    Response within 24 hours
                  </p>
                </div>
              </div>
            </div>

            {/* Website */}
            <div className="bg-muted p-8 rounded-lg border border-border hover:border-primary/50 transition-colors">
              <div className="flex items-start gap-4">
                <Phone className="text-primary flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Website</h3>
                  <a
                    href="https://www.prominvest.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline font-semibold"
                  >
                    www.prominvest.com
                  </a>
                  <p className="text-foreground/70 text-sm mt-2">
                    Available 24/7
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-background rounded-lg border border-border p-8 md:p-12">
            <h2 className="text-3xl font-bold mb-2 text-foreground">Send us a Message</h2>
            <p className="text-foreground/70 mb-8">
              Fill out the form below and we&apos;ll get back to you as soon as possible.
            </p>

            {submitted && (
              <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-green-800 font-semibold">
                  ✓ Thank you! Your message has been sent successfully. We&apos;ll contact you soon.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-foreground mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                    placeholder="How can we help?"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground resize-none"
                  placeholder="Tell us about your inquiry..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Business Hours */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-foreground">Business Hours</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <Clock className="text-primary flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-bold text-foreground mb-2">Monday - Friday</h3>
                    <p className="text-foreground/70">8:00 AM - 6:00 PM WAT</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Clock className="text-primary flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-bold text-foreground mb-2">Saturday</h3>
                    <p className="text-foreground/70">9:00 AM - 2:00 PM WAT</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Clock className="text-primary flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-bold text-foreground mb-2">Sunday</h3>
                    <p className="text-foreground/70">Closed</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-muted p-8 rounded-lg border border-primary/20">
              <h3 className="text-2xl font-bold text-primary mb-4">Emergency Support</h3>
              <p className="text-foreground/70 mb-6">
                For urgent matters regarding existing projects or equipment, please send an email with &quot;URGENT&quot; in the subject line. Our team will prioritize your request.
              </p>
              <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
                <p className="text-sm text-foreground/70">
                  <span className="font-semibold">Response Time:</span> Emergency requests are reviewed within 2 hours during business hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
