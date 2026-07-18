import Link from 'next/link'
import { ArrowRight, Shield, Hammer, Leaf, Zap, Droplets, TrendingUp } from 'lucide-react'
import Image from 'next/image'
import Banner from '@/components/Banner'

const divisions = [
  {
    icon: Shield,
    title: 'Defense & Security',
    description: 'Military hardware, armored vehicles, UAVs, and advanced defense systems',
    color: 'from-blue-600 to-blue-800',
    image: '/images/military_copter.jpg',
    alt: 'the military helicopter'
  },
  {
    icon: Hammer,
    title: 'Construction',
    description: 'Civil works, infrastructure projects, and building solutions',
    color: 'from-amber-600 to-amber-800',
    image: '/images/civil.png',
    alt: 'site construction work'

  },
  {
    icon: Leaf,
    title: 'Agriculture',
    description: 'Modern farming equipment and mechanization services',
    color: 'from-green-600 to-green-800',
    image: '/images/agriculture.png',
    alt: 'farming'
  },
  {
    icon: Zap,
    title: 'Industrial Equipment',
    description: 'Drilling rigs, excavators, bulldozers, and heavy machinery',
    color: 'from-orange-500 to-orange-700',
    image: '/images/industrial.png',
    alt: 'industrial equipments'
  },
  {
    icon: Droplets,
    title: 'Oil & Gas',
    description: 'Petroleum services and environmental solutions',
    color: 'from-yellow-600 to-yellow-800',
    image: '/images/oil.png',
    alt: 'oil and gas'
  },
  // {
  //   icon: TrendingUp,
  //   title: 'Trade & Finance',
  //   description: 'Export financing and international trade opportunities',
  //   color: 'from-purple-600 to-purple-800',
  //   image: '/images/industrial.png',
  //   alt: 'trade and finance'
  // },
]

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <Banner paragraph={'PROMINVEST is a diversified industrial conglomerate delivering innovative solutions across defense, construction, agriculture, and infrastructure development.'} img={'/images/military_copter.jpg'} heading={'Advanced Industrial Solutions for Africa'} linkPage={'/checkout'} linkText={'Get Started'} learnMore={'Learn More'} learnMoreLink={'/about'}/>
      {/* Stats Section */}
      <section className="bg-background py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">20+</div>
              <p className="text-foreground/70">Years of Excellence</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">6</div>
              <p className="text-foreground/70">Major Divisions</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">50+</div>
              <p className="text-foreground/70">Services & Products</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">Global</div>
              <p className="text-foreground/70">Operations</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Divisions */}
      <section className="py-20 md:py-32 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">Our Core Divisions</h2>
            <div className="w-24 h-1.5 bg-primary mx-auto mb-4"></div>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Comprehensive solutions across multiple industrial sectors
            </p>
          </div>

<div className="grid md:grid-cols-3 gap-8">
  {divisions.map((division, index) => {
    const Icon = division.icon
    return (
      <div
        key={index}
        className="group bg-background rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 border border-border hover:border-primary/50"
      >
        <div className="relative h-48 overflow-hidden">
          <Image
            src={division.image}
            alt={division.alt || division.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className={`absolute inset-0 bg-gradient-to-t opacity-60 group-hover:opacity-50 transition-opacity`} />
          <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm rounded-full p-2">
            <Icon size={28} className="text-white" />
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold mb-2 text-foreground">{division.title}</h3>
          <p className="text-foreground/70 mb-4">{division.description}</p>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all font-semibold"
          >
            Learn More <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    )
  })}
</div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-16 md:py-24 overflow-hidden">
        {/* Diagonal accent */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-foreground/10 transform -rotate-45 -translate-y-24 -translate-x-24"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Partner With Us?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Discover how PROMINVEST can deliver innovative solutions tailored to your industrial needs.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Contact Us Today <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </main>
  )
}
