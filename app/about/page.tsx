import Banner from '@/components/Banner'
import { CheckCircle2, Users, Target, Globe } from 'lucide-react'

const boardMembers = [
  {
    name: 'Santuraki Abba MT Usman',
    title: 'Executive Chairman',
    divisions: 'PROMINVEST-InterServices Ltd & PROMINVEST-Agro Development Ltd',
  },
  {
    name: 'Sundyaev Evgeny Pavlovich',
    title: 'Managing Director',
    divisions: 'PROMINVEST-InterServices Ltd & PROMINVEST-Agro Development Ltd',
  },
  {
    name: 'Sundyaev Evgeny Pavlovich',
    title: 'Executive Chairman',
    divisions: 'PROMINVEST-Oil International Ltd',
  },
  {
    name: 'Shetakov Michael Vitalievich',
    title: 'Director',
    divisions: 'PROMINVEST-New Technologies Ltd (Russia)',
  },
]

const futurePlans = [
  {
    title: 'Agriculture',
    description:
      'Establish assembly plants for agricultural tractors and equipment with STYER Nigeria Ltd and Minsk Tractors Work. Provide complete packages for Nigerian farmers with training and technical support.',
  },
  {
    title: 'Transport',
    description:
      'Establish assembly plants for buses and trucks in cooperation with Minsk Automobile Plant (MAZ) and STYER Nigeria Ltd. Develop transportation systems for urban and intercity mass-transport in Nigeria.',
  },
  {
    title: 'Oil & Gas',
    description:
      'Manufacture equipment for 3 private modular mini-refineries. Provide technologies for oil sludge treatment. Introduce modern technologies for crude oil preparation and purification.',
  },
  {
    title: 'Construction',
    description:
      'Supply innovative polymer modified bitumen asphalt to Nigerian construction companies. Provide resistance to deformation and extended road lifecycle compared to conventional materials.',
  },
]

export default function About() {
  return (
    <main>
      {/* Hero Section */}

      <Banner heading={'About PROMINVEST'}
        paragraph='Leading the charge in industrial innovation across Africa since 2004'
        img={ '/images/agriculture.png'} linkPage={'/services'} linkText={'Services'} learnMore={'Home'} learnMoreLink='/home' />
      
      {/* <section className="relative bg-gradient-to-br from-secondary to-secondary/80 text-secondary-foreground py-16 md:py-24">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 transform rotate-45 -translate-y-24 -translate-x-24"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About PROMINVEST</h1>
          <p className="text-xl opacity-90 max-w-2xl">
            Leading the charge in industrial innovation across Africa since 2004
          </p>
        </div>
      </section> */}

      {/* Company Overview */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Our Story</h2>
              <p className="text-lg text-foreground/70 mb-4 leading-relaxed">
                PROMINVEST was established on January 13, 2004 (Reg. RC.502,467) as a diversified industrial enterprise combining multiple business interests under a unified umbrella.
              </p>
              <p className="text-lg text-foreground/70 mb-4 leading-relaxed">
                Since our founding, we have been recognized as one of Nigeria&apos;s most advanced and prestigious facilities. Our strength lies in traditional construction methods combined with cutting-edge technologies and creative delivery systems.
              </p>
              <p className="text-lg text-foreground/70 leading-relaxed">
                Our expertise spans the entire construction industry spectrum—from smaller renovations to multimillion-dollar projects, industrial facilities, commercial institutions, educational buildings, and critical infrastructure including water and waste treatment plants.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-primary/10 p-6 rounded-lg border border-primary/20">
                <Target className="text-primary mb-3" size={32} />
                <h3 className="font-bold mb-2">Mission</h3>
                <p className="text-sm text-foreground/70">
                  Deliver innovative industrial solutions that advance African development
                </p>
              </div>
              <div className="bg-primary/10 p-6 rounded-lg border border-primary/20">
                <Globe className="text-primary mb-3" size={32} />
                <h3 className="font-bold mb-2">Vision</h3>
                <p className="text-sm text-foreground/70">
                  Be the leading industrial conglomerate serving Africa and beyond
                </p>
              </div>
              <div className="bg-primary/10 p-6 rounded-lg border border-primary/20">
                <Users className="text-primary mb-3" size={32} />
                <h3 className="font-bold mb-2">Values</h3>
                <p className="text-sm text-foreground/70">
                  Integrity, innovation, and commitment to excellence
                </p>
              </div>
              <div className="bg-primary/10 p-6 rounded-lg border border-primary/20">
                <CheckCircle2 className="text-primary mb-3" size={32} />
                <h3 className="font-bold mb-2">Quality</h3>
                <p className="text-sm text-foreground/70">
                  International standards in all operations
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Achievements */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-foreground">Why Choose PROMINVEST</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🏆',
                title: '20+ Years Experience',
                description: 'Two decades of proven excellence in industrial solutions',
              },
              {
                icon: '🌍',
                title: 'Global Partnerships',
                description: 'Strategic alliances with international industry leaders',
              },
              {
                icon: '⚙️',
                title: 'Advanced Technology',
                description: 'Cutting-edge equipment and innovative methodologies',
              },
              {
                icon: '👥',
                title: 'Expert Team',
                description: 'Highly qualified specialists in all operational areas',
              },
              {
                icon: '✅',
                title: 'Quality Assurance',
                description: 'Rigorous quality control and international standards',
              },
              {
                icon: '🚀',
                title: 'Continuous Innovation',
                description: 'Investment in R&D and technological advancement',
              },
            ].map((item, index) => (
              <div key={index} className="bg-background p-8 rounded-lg border border-border hover:border-primary/50 transition-colors">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{item.title}</h3>
                <p className="text-foreground/70">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Board of Directors */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-foreground">Board of Directors</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {boardMembers.map((member, index) => (
              <div key={index} className="bg-muted p-8 rounded-lg border border-border">
                <h3 className="text-xl font-bold text-foreground mb-2">{member.name}</h3>
                <p className="text-primary font-semibold mb-3">{member.title}</p>
                <p className="text-sm text-foreground/70">{member.divisions}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Plans */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center text-foreground">Our Plans for Future</h2>
          <p className="text-center text-foreground/70 mb-12 max-w-2xl mx-auto">
            Our company&apos;s plan to fully integrate the Nigerian economy and participate in industrial and agricultural development. We are open for collaboration with government organizations and private sector partners.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {futurePlans.map((plan, index) => (
              <div key={index} className="bg-background p-8 rounded-lg border-l-4 border-primary">
                <h3 className="text-2xl font-bold text-primary mb-4">{plan.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{plan.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-16 md:py-24 bg-secondary text-secondary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-xl font-bold mb-4">Established</h3>
              <p className="text-lg font-semibold">January 13, 2004</p>
              <p className="text-sm opacity-75">Registration: RC.502,467</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Headquarters</h3>
              <p className="text-lg">Abuja, Nigeria</p>
              <p className="text-sm opacity-75">873, Lodigiani close, Gwarimpa district, FCT</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Global Reach</h3>
              <p className="text-lg">International Operations</p>
              <p className="text-sm opacity-75">Partnerships across Africa and beyond</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
