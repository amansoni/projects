import React, { useEffect } from 'react'
import { Navigation, Footer } from '../components/index'
import { ScrollRevealManager, ThemeManager, LazyLoadManager } from '../utils/animations'

export function ProjectDetailPage({ projectId, title, description, fullDescription, icon, tags, image, sections }) {
  useEffect(() => {
    ThemeManager.init()
    LazyLoadManager.init()
    const scrollReveal = new ScrollRevealManager()
    return () => scrollReveal.destroy()
  }, [])

  return (
    <div className="app">
      <Navigation />

      {/* Hero Section */}
      <section className="hero" style={{ minHeight: '60vh' }}>
        <div className="hero-background">
          <div className="hero-pattern ndebele"></div>
          <div className="hero-gradient-mesh"></div>
        </div>

        <div className="hero-content">
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{icon}</div>
          <h1 style={{ marginBottom: '1rem' }}>{title}</h1>
          <p className="subtitle" style={{ marginBottom: '2rem' }}>{description}</p>
          <div className="project-tags" style={{ justifyContent: 'center' }}>
            {tags.map((tag, i) => (
              <span key={i} className="project-tag">{tag}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="section">
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="reveal">
            <h2 style={{ marginBottom: '1.5rem' }}>Project Overview</h2>
            <p style={{ lineHeight: 1.8, marginBottom: '2rem' }}>{fullDescription}</p>

            {image && (
              <div style={{ marginBottom: '2rem', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                <img
                  src={image}
                  alt={title}
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                  data-src={image}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Key Features/Sections */}
      {sections && sections.length > 0 && (
        <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
          <div className="container">
            <h2 style={{ marginBottom: '3rem', textAlign: 'center' }}>Key Features & Impact</h2>

            <div className="grid grid-cols-2">
              {sections.map((section, i) => (
                <div key={i} className="reveal glass-card">
                  <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{section.icon}</div>
                  <h3 style={{ marginBottom: '1rem' }}>{section.title}</h3>
                  <p>{section.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Call to Action */}
      <section className="section">
        <div className="container text-center">
          <h2 style={{ marginBottom: '1rem' }}>Experience This Project</h2>
          <p style={{ marginBottom: '2rem', fontSize: 'var(--font-size-lg)' }}>
            Explore the full platform and see the impact in action
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={`../${projectId}/`} className="btn btn-primary">
              Launch Live Demo
            </a>
            <button className="btn btn-secondary">Share Project</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export function AICMHN() {
  const sections = [
    {
      icon: '📱',
      title: 'Mobile Accessibility',
      description: 'Bring mental health support directly to users through an intuitive mobile platform.'
    },
    {
      icon: '🤖',
      title: 'AI-Powered Support',
      description: 'Intelligent chatbots and recommendation systems provide 24/7 support and guidance.'
    },
    {
      icon: '👥',
      title: 'Community Network',
      description: 'Connect users with counselors, support groups, and mental health professionals.'
    },
    {
      icon: '📊',
      title: 'Analytics & Insights',
      description: 'Track progress and mental health trends through personalized dashboards.'
    }
  ]

  return (
    <ProjectDetailPage
      projectId="aicmhn"
      title="AI for Community Mental Health Network"
      description="Revolutionizing mental healthcare accessibility across Africa"
      fullDescription="The AI for Community Mental Health Network (AICMHN) addresses the critical shortage of mental healthcare professionals in Africa by leveraging artificial intelligence to provide accessible, affordable, and culturally sensitive mental health support. Our platform combines machine learning, natural language processing, and community engagement to create a holistic mental healthcare ecosystem that serves millions of Africans."
      icon="🧠"
      tags={['AI', 'Healthcare', 'Mental Health', 'Community']}
      image="https://via.placeholder.com/800x400?text=AI+Mental+Health+Network"
      sections={sections}
    />
  )
}

export function AAOS() {
  const sections = [
    {
      icon: '🌱',
      title: 'Crop Optimization',
      description: 'AI-driven recommendations for planting, irrigation, and harvesting to maximize yields.'
    },
    {
      icon: '📡',
      title: 'IoT Monitoring',
      description: 'Real-time sensors track soil health, weather patterns, and crop growth metrics.'
    },
    {
      icon: '🌍',
      title: 'Sustainability',
      description: 'Reduce water usage and environmental impact while improving profitability.'
    },
    {
      icon: '📈',
      title: 'Market Intelligence',
      description: 'Connect farmers directly to markets with pricing data and trade opportunities.'
    }
  ]

  return (
    <ProjectDetailPage
      projectId="aaos"
      title="African Agriculture Optimization System"
      description="Empowering farmers with AI-driven agricultural solutions"
      fullDescription="The African Agriculture Optimization System (AAOS) transforms traditional farming practices through data-driven insights and AI technology. By combining IoT sensors, satellite imagery, and machine learning algorithms, AAOS helps African farmers increase crop yields, reduce resource wastage, and build sustainable agricultural practices for the future."
      icon="🌾"
      tags={['Agriculture', 'IoT', 'Sustainability', 'AI']}
      image="https://via.placeholder.com/800x400?text=Agriculture+Optimization"
      sections={sections}
    />
  )
}

export function AIDTN() {
  const sections = [
    {
      icon: '📚',
      title: 'Comprehensive Training',
      description: 'Interactive modules covering road safety, vehicle maintenance, and traffic regulations.'
    },
    {
      icon: '🧠',
      title: 'AI Assessment',
      description: 'Personalized learning paths and adaptive testing to ensure driver competency.'
    },
    {
      icon: '📱',
      title: 'Mobile Learning',
      description: 'Train on-the-go with offline support for regions with limited connectivity.'
    },
    {
      icon: '🏆',
      title: 'Certification',
      description: 'Earn recognized certifications and track your progress through the program.'
    }
  ]

  return (
    <ProjectDetailPage
      projectId="aidtn"
      title="AI Driver Training Network"
      description="Revolutionizing road safety and driver education across Africa"
      fullDescription="The AI Driver Training Network (AIDTN) leverages artificial intelligence to provide comprehensive, affordable, and accessible driver training across Africa. By combining interactive learning modules, AI-powered assessments, and real-world driving simulations, AIDTN ensures that African drivers are well-trained, certified, and committed to safe driving practices."
      icon="🚗"
      tags={['Transport', 'Education', 'AI', 'Safety']}
      image="https://via.placeholder.com/800x400?text=Driver+Training+Network"
      sections={sections}
    />
  )
}
