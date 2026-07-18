'use client'

import { useState } from 'react'
import { Check, ShoppingCart } from 'lucide-react'
import Banner from '@/components/Banner'

const serviceOptions = [
  {
    id: 'defense',
    name: 'Defense & Security Solutions',
    description: 'Military hardware, armored vehicles, and defense systems',
  },
  {
    id: 'industrial',
    name: 'Industrial Equipment',
    description: 'Heavy machinery, drilling rigs, and construction equipment',
  },
  {
    id: 'construction',
    name: 'Construction Services',
    description: 'Civil works, infrastructure, and engineering design',
  },
  {
    id: 'environmental',
    name: 'Environmental Solutions',
    description: 'Water treatment and ecological remediation services',
  },
  {
    id: 'agriculture',
    name: 'Agriculture Mechanization',
    description: 'Modern farming equipment and agricultural services',
  },
  {
    id: 'oilgas',
    name: 'Oil & Gas Services',
    description: 'Petroleum services and refinery equipment',
  },
  {
    id: 'aviation',
    name: 'Aviation & Navigation Systems',
    description: 'Air traffic control and navigation technologies',
  },
  {
    id: 'trade',
    name: 'Trade & Finance',
    description: 'Export financing and international trade opportunities',
  },
]

export default function Checkout() {
  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const [formData, setFormData] = useState({
    organizationName: '',
    contactPerson: '',
    email: '',
    phone: '',
    country: '',
    projectScope: '',
    timeline: '',
    budget: '',
    additionalInfo: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const toggleService = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId]
    )
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedServices.length === 0) {
      alert('Please select at least one service')
      return
    }
    setSubmitted(true)
    console.log('Order submitted:', { selectedServices, formData })
    setTimeout(() => {
      setSubmitted(false)
      setSelectedServices([])
      setFormData({
        organizationName: '',
        contactPerson: '',
        email: '',
        phone: '',
        country: '',
        projectScope: '',
        timeline: '',
        budget: '',
        additionalInfo: '',
      })
    }, 5000)
  }

  return (
    <main>
      {/* Hero Section */}
      <Banner heading={'Service Inquiry'}
                    paragraph='Select your desired services and provide your project details'
              img={'/images/industrial.png'} linkPage={'/contact'} linkText={'Contact'}
        learnMore={'Services'} learnMoreLink='/services' />
      

      {/* <section className="relative bg-gradient-to-br from-secondary to-secondary/80 text-secondary-foreground py-16 md:py-24">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 transform rotate-45 -translate-y-24 -translate-x-24"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Service Inquiry</h1>
          <p className="text-xl opacity-90 max-w-2xl">
            Select your desired services and provide your project details
          </p>
        </div>
      </section> */}

      {/* Main Checkout Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="space-y-12">
            {/* Step 1: Select Services */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-foreground flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">
                  1
                </span>
                Select Services
              </h2>

              <div className="bg-muted rounded-lg p-8 mb-8">
                <p className="text-foreground/70 mb-6">
                  Choose one or more services you&apos;re interested in:
                </p>

                <div className="grid md:grid-cols-2 gap-4">
                  {serviceOptions.map((service) => (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => toggleService(service.id)}
                      className={`p-4 rounded-lg border-2 transition-all text-left ${
                        selectedServices.includes(service.id)
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:border-primary/50 bg-background'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-5 h-5 rounded-md mt-0.5 flex items-center justify-center flex-shrink-0 ${
                            selectedServices.includes(service.id)
                              ? 'bg-primary text-primary-foreground'
                              : 'border-2 border-foreground/30'
                          }`}
                        >
                          {selectedServices.includes(service.id) && <Check size={16} />}
                        </div>
                        <div>
                          <h4 className="font-bold text-foreground mb-1">{service.name}</h4>
                          <p className="text-sm text-foreground/70">{service.description}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                {selectedServices.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-border">
                    <p className="text-sm font-semibold text-foreground mb-3">
                      Selected Services ({selectedServices.length}):
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedServices.map((serviceId) => {
                        const service = serviceOptions.find((s) => s.id === serviceId)
                        return (
                          <span key={serviceId} className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm">
                            {service?.name}
                          </span>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Step 2: Organization Details */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-foreground flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">
                  2
                </span>
                Organization Details
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="organizationName" className="block text-sm font-semibold text-foreground mb-2">
                    Organization Name *
                  </label>
                  <input
                    type="text"
                    id="organizationName"
                    name="organizationName"
                    value={formData.organizationName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                    placeholder="Your organization"
                  />
                </div>
                <div>
                  <label htmlFor="contactPerson" className="block text-sm font-semibold text-foreground mb-2">
                    Contact Person *
                  </label>
                  <input
                    type="text"
                    id="contactPerson"
                    name="contactPerson"
                    value={formData.contactPerson}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                    placeholder="Your name"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-6">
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
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label htmlFor="country" className="block text-sm font-semibold text-foreground mb-2">
                  Country *
                </label>
                <input
                  type="text"
                  id="country"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                  placeholder="Your country"
                />
              </div>
            </div>

            {/* Step 3: Project Details */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-foreground flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">
                  3
                </span>
                Project Details
              </h2>

              <div>
                <label htmlFor="projectScope" className="block text-sm font-semibold text-foreground mb-2">
                  Project Scope *
                </label>
                <textarea
                  id="projectScope"
                  name="projectScope"
                  value={formData.projectScope}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground resize-none"
                  placeholder="Describe your project requirements and objectives..."
                ></textarea>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mt-6">
                <div>
                  <label htmlFor="timeline" className="block text-sm font-semibold text-foreground mb-2">
                    Timeline *
                  </label>
                  <select
                    id="timeline"
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                  >
                    <option value="">Select timeline</option>
                    <option value="immediate">Immediate (0-3 months)</option>
                    <option value="short">Short-term (3-6 months)</option>
                    <option value="medium">Medium-term (6-12 months)</option>
                    <option value="long">Long-term (12+ months)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="budget" className="block text-sm font-semibold text-foreground mb-2">
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                  >
                    <option value="">Select budget range</option>
                    <option value="under100k">Under $100K</option>
                    <option value="100k-500k">$100K - $500K</option>
                    <option value="500k-1m">$500K - $1M</option>
                    <option value="1m-5m">$1M - $5M</option>
                    <option value="5m-plus">$5M+</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="additionalInfo" className="block text-sm font-semibold text-foreground mb-2">
                    Additional Information
                  </label>
                  <input
                    type="text"
                    id="additionalInfo"
                    name="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                    placeholder="Any other details..."
                  />
                </div>
              </div>
            </div>

            {/* Submit Section */}
            <div className="border-t-2 border-border pt-12">
              {submitted && (
                <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 font-semibold">
                    ✓ Thank you! Your service inquiry has been submitted successfully. Our team will contact you soon with a custom proposal.
                  </p>
                </div>
              )}

              <button
                type="submit"
                className="w-full md:w-auto flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-bold text-lg hover:opacity-90 transition-opacity"
              >
                <ShoppingCart size={24} />
                Submit Service Inquiry
              </button>

              <p className="text-sm text-foreground/70 mt-4">
                By submitting this form, you agree to have PROMINVEST contact you regarding your inquiry.
              </p>
            </div>
          </form>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center text-foreground">Next Steps</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-background p-8 rounded-lg border border-border text-center">
              <div className="text-4xl mb-4">📋</div>
              <h3 className="text-xl font-bold mb-2 text-foreground">1. Submission</h3>
              <p className="text-foreground/70">
                Complete the inquiry form with your project details
              </p>
            </div>

            <div className="bg-background p-8 rounded-lg border border-border text-center">
              <div className="text-4xl mb-4">📞</div>
              <h3 className="text-xl font-bold mb-2 text-foreground">2. Consultation</h3>
              <p className="text-foreground/70">
                Our team reviews your request and contacts you for discussion
              </p>
            </div>

            <div className="bg-background p-8 rounded-lg border border-border text-center">
              <div className="text-4xl mb-4">✅</div>
              <h3 className="text-xl font-bold mb-2 text-foreground">3. Proposal</h3>
              <p className="text-foreground/70">
                Receive a customized proposal tailored to your needs
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
