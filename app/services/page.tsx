'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import Banner from '@/components/Banner'

const services = [
  {
    category: 'Defense & Security',
    icon: '🛡️',
    description: 'Military hardware and defense solutions',
    items: [
      'Helicopters (Mi-35, Mi-17) - overhauled and brand new',
      'Armored tanks and troops carriers',
      'Navy ships and speed-boats',
      'UAVs (plain and helicopter types)',
      'Small arms and ammunition',
      'Special purpose optics and detectors',
      'Maintenance and repair services',
      'Training for Special Forces',
      'Security services for military and police',
    ],
  },
  {
    category: 'Industrial Equipment',
    icon: '⚙️',
    description: 'Heavy machinery and drilling solutions',
    items: [
      'Vertical drilling rigs (40-225 tons lifting capacity)',
      'Self-propelled drilling units for oil, gas, water supply',
      'Horizontal directional drilling equipment',
      'Wheel and tracked excavators',
      'Industrial loaders and backhoe loaders',
      'Motor graders and telescopic loaders',
      'Bulldozers (CHETRA series)',
      'Construction and mining equipment',
    ],
  },
  {
    category: 'Construction',
    icon: '🏗️',
    description: 'Infrastructure and construction services',
    items: [
      'Civil and industrial construction',
      'Engineering survey and design',
      'Full scope design with Chief Designer Service',
      'Engineering protection facility design',
      'Structural survey of buildings and facilities',
      'Environment impact assessment',
      'Construction design supervision',
      'Infrastructure project management',
    ],
  },
  {
    category: 'Environmental Solutions',
    icon: '🌍',
    description: 'Ecology and water treatment',
    items: [
      'Oil sludge and chemical spillage neutralization',
      'Water treatment and purification systems',
      'Oil and chemical product absorption',
      'Buffer area creation for seacoasts',
      'Ground oil spill treatment',
      'Industrial and natural water purification',
      'Portable drinking water plants',
      'Emergency response for chemical contamination',
    ],
  },
  {
    category: 'Agriculture',
    icon: '🌾',
    description: 'Agricultural mechanization and development',
    items: [
      'Modern agricultural machinery supply',
      'Farm workshops and maintenance centers',
      'Value-added agricultural projects',
      'Food security and job creation initiatives',
      'Equipment training for farmers',
      'Agricultural consulting services',
      'Harvest storage and processing support',
      'Cooperative farmer support programs',
    ],
  },
  {
    category: 'Oil & Gas',
    icon: '🛢️',
    description: 'Petroleum services and solutions',
    items: [
      'Modular mini-refinery equipment',
      'Oil processing technologies',
      'Petroleum product trading',
      'Export financing services',
      'Technical and financial participation in gas projects',
      'Bio-fuel technology solutions',
      'Oil waste preparation and purification',
      'Supply of crude oil processing equipment',
    ],
  },
  {
    category: 'Aviation & Navigation',
    icon: '✈️',
    description: 'Air traffic management and systems',
    items: [
      'Navigation systems',
      'Communication systems',
      'Surveillance systems',
      'Air traffic management systems',
      'Civil aviation equipment',
      'Radio communication technologies',
      'Data communication equipment',
    ],
  },
  {
    category: 'Trade & Finance',
    icon: '💼',
    description: 'International trade and financial services',
    items: [
      'Export financing services',
      'Financial instruments and opportunities',
      'International trade partnerships',
      'Supply of high-tech products',
      'Trade transaction facilitation',
      'Global market access',
      'Currency and financial support',
    ],
  },
]

export default function Services() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0)

  return (
    <main>
      {/* Hero Section */}

      <Banner heading={'Our Services'}
              paragraph='Comprehensive industrial solutions across multiple sectors'
        img={'/images/oil.png'} linkPage={'/contact'} linkText={'Contact'}
        learnMore={'About us'} learnMoreLink='/about' />
      
      {/* <section className="relative bg-gradient-to-br from-secondary to-secondary/80 text-secondary-foreground py-16 md:py-24">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 transform rotate-45 -translate-y-24 -translate-x-24"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl opacity-90 max-w-2xl">
            Comprehensive industrial solutions across multiple sectors
          </p>
        </div>
      </section> */}

      {/* Overview Stats */}
      <section className="bg-background py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">8+</div>
              <p className="text-foreground/70">Service Categories</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">50+</div>
              <p className="text-foreground/70">Specialized Services</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">Global</div>
              <p className="text-foreground/70">Reach</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">24/7</div>
              <p className="text-foreground/70">Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-background rounded-lg border border-border overflow-hidden transition-all duration-300 hover:border-primary/50"
              >
                <button
                  onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                  className="w-full px-6 md:px-8 py-6 flex items-center justify-between hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-4 text-left">
                    <span className="text-4xl">{service.icon}</span>
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-foreground mb-1">{service.category}</h3>
                      <p className="text-foreground/70">{service.description}</p>
                    </div>
                  </div>
                  <ChevronDown
                    size={24}
                    className={`flex-shrink-0 text-primary transition-transform duration-300 ${
                      expandedIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {expandedIndex === index && (
                  <div className="px-6 md:px-8 pb-6 border-t border-border">
                    <ul className="space-y-3">
                      {service.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex gap-3 text-foreground/80">
                          <span className="text-primary font-bold flex-shrink-0">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-foreground">Specialized Solutions</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-8 rounded-lg border border-primary/20">
              <h3 className="text-2xl font-bold text-primary mb-4">Technology Transfer</h3>
              <p className="text-foreground/70 mb-4">
                Transfer of cutting-edge technologies and intellectual property to develop Nigeria&apos;s military and industrial capabilities.
              </p>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li>✓ Advanced manufacturing techniques</li>
                <li>✓ Equipment modernization</li>
                <li>✓ Skills development programs</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-8 rounded-lg border border-primary/20">
              <h3 className="text-2xl font-bold text-primary mb-4">Infrastructure Projects</h3>
              <p className="text-foreground/70 mb-4">
                Comprehensive infrastructure development from planning through execution and commissioning.
              </p>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li>✓ Pre-design & Research</li>
                <li>✓ Design & Engineering</li>
                <li>✓ Civil works & Construction</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-8 rounded-lg border border-primary/20">
              <h3 className="text-2xl font-bold text-primary mb-4">Training & Development</h3>
              <p className="text-foreground/70 mb-4">
                Specialized training programs for military and security forces with international standards.
              </p>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li>✓ Military training</li>
                <li>✓ Security operations</li>
                <li>✓ Equipment operation & maintenance</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-8 rounded-lg border border-primary/20">
              <h3 className="text-2xl font-bold text-primary mb-4">Maintenance & Support</h3>
              <p className="text-foreground/70 mb-4">
                Complete lifecycle support for all equipment and systems with warranty and post-warranty services.
              </p>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li>✓ Preventive maintenance</li>
                <li>✓ Emergency repairs</li>
                <li>✓ Parts supply & logistics</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-16 md:py-24">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-foreground/10 transform -rotate-45 -translate-y-24 -translate-x-24"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Need a Specific Solution?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Contact our expert team to discuss your industrial needs and discover the perfect solution for your project.
          </p>
          <a
            href="/contact"
            className="inline-block bg-primary-foreground text-primary px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </main>
  )
}
