import React, { useEffect } from 'react'
import {
  Navigation,
  Hero,
  ProjectCard,
  StatsCounter,
  TechBadges,
  Timeline,
  AfricaMap,
  Footer
} from '../components/index'
import {
  ScrollRevealManager,
  HeroParticleManager,
  CounterAnimator,
  ThemeManager,
  LazyLoadManager,
  setupSmoothScroll
} from '../utils/animations'

function HomePage() {
  useEffect(() => {
    // Initialize animations and utilities
    ThemeManager.init()
    LazyLoadManager.init()
    setupSmoothScroll()

    const scrollReveal = new ScrollRevealManager()
    const particles = new HeroParticleManager()
    particles.init()

    setTimeout(() => CounterAnimator.observeCounters(), 500)

    return () => {
      scrollReveal.destroy()
      particles.destroy()
    }
  }, [])

  const projectsData = [
    {
      title: 'AI for Community Mental Health Network',
      description: 'Leveraging AI and machine learning to provide accessible mental health support across African communities.',
      icon: '🧠',
      tags: ['AI', 'Healthcare', 'Mental Health'],
      links: [
        { label: 'Live Demo', href: './aicmhn/', type: 'primary' },
        { label: 'View Details', href: '/projects/aicmhn', type: 'secondary' },
        { label: 'GitHub', href: 'https://github.com', type: 'secondary', external: true }
      ]
    },
    {
      title: 'African Agriculture Optimization System',
      description: 'Smart agricultural solutions using IoT and AI to increase crop yields and sustainability across the continent.',
      icon: '🌾',
      tags: ['Agriculture', 'IoT', 'Sustainability'],
      links: [
        { label: 'Live Demo', href: './aaos/', type: 'primary' },
        { label: 'View Details', href: '/projects/aaos', type: 'secondary' },
        { label: 'GitHub', href: 'https://github.com', type: 'secondary', external: true }
      ]
    },
    {
      title: 'AI Driver Training Network',
      description: 'Comprehensive AI-powered driver training and assessment platform for safer transportation in Africa.',
      icon: '🚗',
      tags: ['Transport', 'Education', 'AI'],
      links: [
        { label: 'Live Demo', href: './driver-training/', type: 'primary' },
        { label: 'View Details', href: '/projects/aidtn', type: 'secondary' },
        { label: 'GitHub', href: 'https://github.com', type: 'secondary', external: true }
      ]
    }
  ]

  const timelineData = [
    {
      title: 'Platform Foundation',
      description: 'Established core infrastructure and community engagement framework.',
      date: '2023 Q1-Q2'
    },
    {
      title: 'Health Initiative Launch',
      description: 'Deployed AI for Community Mental Health Network across pilot regions.',
      date: '2023 Q3'
    },
    {
      title: 'Agricultural Integration',
      description: 'Integrated African Agriculture Optimization System with partner farms.',
      date: '2023 Q4'
    },
    {
      title: 'Transport Expansion',
      description: 'Scaled AI Driver Training Network to multiple countries.',
      date: '2024 Q1-Q2'
    },
    {
      title: 'Continental Growth',
      description: 'Expanding all initiatives across the African continent.',
      date: '2024 Q3-Q4'
    }
  ]

  const technologies = [
    'React',
    'Python',
    'TensorFlow',
    'AWS',
    'PostgreSQL',
    'Docker',
    'Node.js',
    'Machine Learning',
    'IoT',
    'Mobile Development'
  ]

  return (
    <div className="app">
      <Navigation />
      <Hero />

      {/* Impact Statistics Section */}
      <section className="section" id="impact">
        <div className="container">
          <div className="section-header">
            <h2>Our Impact Across Africa</h2>
            <p>Transforming lives through innovation and technology</p>
          </div>

          <div className="stats-container">
            <StatsCounter number="50" label="Communities" />
            <StatsCounter number="100" label="Projects" />
            <StatsCounter number="10000" label="Lives Impacted" />
            <StatsCounter number="15" label="Countries" />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="section" id="projects">
        <div className="container">
          <div className="section-header">
            <h2>Featured Projects</h2>
            <p>Innovative solutions for healthcare, agriculture, and sustainable transport</p>
          </div>

          <div className="grid grid-cols-3">
            {projectsData.map((project, i) => (
              <ProjectCard key={i} {...project} />
            ))}
          </div>
        </div>
      </section>

      {/* Africa Map & Vision Section */}
      <section className="section" id="vision">
        <div className="container">
          <div className="section-header">
            <h2>Digital Connectivity Across Africa</h2>
            <p>Connecting communities and enabling technological progress</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }}>
            <div className="reveal">
              <AfricaMap />
            </div>
            <div className="reveal">
              <h3>Our Vision</h3>
              <p style={{ marginBottom: '1rem', lineHeight: 1.8 }}>
                We believe in the transformative power of technology to solve Africa's most pressing challenges. Through innovative AI solutions, sustainable practices, and community-driven initiatives, we're building a future where technology serves all Africans.
              </p>
              <p style={{ marginBottom: '1.5rem', lineHeight: 1.8 }}>
                Our projects span mental healthcare accessibility, agricultural optimization, and safe transportation – three pillars that strengthen communities from within.
              </p>
              <button className="btn btn-primary">Discover Our Mission</button>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Technologies Powering Our Platform</h2>
            <p>Built with cutting-edge tools and frameworks</p>
          </div>
          <TechBadges technologies={technologies} />
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Our Journey</h2>
            <p>Milestones in our mission to transform Africa</p>
          </div>
          <Timeline items={timelineData} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}>
        <div className="container text-center">
          <h2 style={{ marginBottom: '1rem' }}>Ready to Make an Impact?</h2>
          <p style={{ marginBottom: '2rem', fontSize: 'var(--font-size-lg)' }}>
            Join us in revolutionizing technology solutions for African innovation
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary">Get Involved</button>
            <button className="btn btn-secondary">Partner With Us</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default HomePage
