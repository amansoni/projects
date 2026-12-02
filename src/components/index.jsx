import React, { useEffect, useState } from 'react'

export function Navigation() {
  return (
    <nav className="navbar">
      <div className="container flex flex-between">
        <a href="/" className="logo">
          <span className="text-primary" style={{ fontWeight: 800, fontSize: '1.5rem' }}>𝐀𝐟𝐫𝐢𝐤𝐢</span>
        </a>
        <div className="nav-links flex">
          <a href="#projects">Projects</a>
          <a href="#impact">Impact</a>
          <a href="#vision">Vision</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  )
}

export function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-pattern ndebele"></div>
        <div className="hero-pattern kente"></div>
        <div className="hero-gradient-mesh"></div>
        <div className="hero-particles" id="hero-particles"></div>
      </div>

      <div className="hero-content">
        <div className="hero-eyebrow">African Innovation Hub</div>
        <h1>
          Transforming Africa Through <span className="gradient-text">Technology & AI</span>
        </h1>
        <p className="subtitle">
          Showcasing innovative solutions for healthcare, agriculture, and sustainable transport across the African continent
        </p>
        <div className="hero-cta">
          <button className="btn btn-primary">
            Explore Projects
          </button>
          <button className="btn btn-secondary">
            Learn More
          </button>
        </div>
      </div>
    </section>
  )
}

export function ProjectCard({ title, description, icon, tags, links, pattern = 'adinkra' }) {
  return (
    <div className="project-card reveal">
      <div className="project-card-content">
        <div className="project-icon">{icon}</div>
        <h3>{title}</h3>
        <p>{description}</p>
        {tags && (
          <div className="project-tags">
            {tags.map((tag, i) => (
              <span key={i} className="project-tag">{tag}</span>
            ))}
          </div>
        )}
      </div>
      {links && (
        <div className="project-buttons">
          {links.map((link, i) => (
            <a
              key={i}
              href={link.href}
              className={`btn ${link.type === 'primary' ? 'btn-primary' : 'btn-secondary'}`}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

export function StatsCounter({ number, label }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && count === 0) {
        let current = 0
        const target = parseInt(number)
        const increment = target / 60
        const timer = setInterval(() => {
          current += increment
          if (current >= target) {
            setCount(target)
            clearInterval(timer)
          } else {
            setCount(Math.floor(current))
          }
        }, 30)
      }
    }, { threshold: 0.5 })

    const element = document.querySelector(`[data-stat="${label}"]`)
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [number, label, count])

  return (
    <div className="stat-card" data-stat={label}>
      <div className="stat-number">{count.toLocaleString()}+</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

export function TechBadges({ technologies }) {
  return (
    <div className="tech-badges">
      {technologies.map((tech, i) => (
        <span key={i} className="tech-badge">{tech}</span>
      ))}
    </div>
  )
}

export function TimelineItem({ title, description, date }) {
  return (
    <div className="timeline-item reveal">
      <div className="timeline-marker"></div>
      <div className="timeline-content">
        <h4>{title}</h4>
        <p className="text-secondary">{date}</p>
        <p>{description}</p>
      </div>
    </div>
  )
}

export function Timeline({ items }) {
  return (
    <div className="timeline">
      {items.map((item, i) => (
        <TimelineItem key={i} {...item} />
      ))}
    </div>
  )
}

export function AfricaMap() {
  return (
    <svg className="africa-map" viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg">
      {/* Simplified Africa outline */}
      <defs>
        <linearGradient id="africaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#00A86B', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#2D8F7F', stopOpacity: 1 }} />
        </linearGradient>
      </defs>

      {/* Continent outline - simplified path */}
      <path
        d="M 150 50 Q 200 30 220 60 L 240 70 Q 260 50 280 80 L 290 100 Q 310 80 300 130 L 310 160 Q 320 150 330 180 L 320 220 Q 330 240 310 260 L 290 270 Q 280 290 270 280 L 260 300 Q 240 310 230 290 L 220 310 Q 200 320 190 310 L 180 330 Q 170 340 160 330 L 150 350 Q 140 360 130 350 L 120 370 Q 100 375 90 360 L 80 340 Q 60 350 50 330 L 40 310 Q 30 300 50 280 L 60 260 Q 50 240 60 220 L 70 200 Q 60 180 70 160 L 80 140 Q 70 120 90 110 L 100 90 Q 110 70 130 80 L 140 60 Q 150 50 150 50 Z"
        fill="url(#africaGrad)"
        stroke="#00A86B"
        strokeWidth="2"
        opacity="0.8"
      />

      {/* Connection points for digital connectivity */}
      <circle cx="180" cy="150" r="6" fill="#FFD700" opacity="0.9" />
      <circle cx="220" cy="200" r="6" fill="#FFD700" opacity="0.9" />
      <circle cx="150" cy="280" r="6" fill="#FFD700" opacity="0.9" />
      <circle cx="100" cy="200" r="6" fill="#FFD700" opacity="0.9" />

      {/* Connection lines */}
      <line x1="180" y1="150" x2="220" y2="200" stroke="#00A86B" strokeWidth="1" opacity="0.4" strokeDasharray="5,5" />
      <line x1="220" y1="200" x2="150" y2="280" stroke="#00A86B" strokeWidth="1" opacity="0.4" strokeDasharray="5,5" />
      <line x1="150" y1="280" x2="100" y2="200" stroke="#00A86B" strokeWidth="1" opacity="0.4" strokeDasharray="5,5" />
      <line x1="100" y1="200" x2="180" y2="150" stroke="#00A86B" strokeWidth="1" opacity="0.4" strokeDasharray="5,5" />

      {/* Animated glow effect */}
      <circle cx="180" cy="150" r="12" fill="none" stroke="#00A86B" strokeWidth="1" opacity="0.3">
        <animate attributeName="r" values="12;20" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.3;0" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="220" cy="200" r="12" fill="none" stroke="#00A86B" strokeWidth="1" opacity="0.3">
        <animate attributeName="r" values="12;20" dur="2s" begin="0.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.3;0" dur="2s" begin="0.5s" repeatCount="indefinite" />
      </circle>
    </svg>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-grid">
          <div className="footer-column">
            <h3>Projects</h3>
            <ul>
              <li><a href="/projects/aicmhn">Mental Health</a></li>
              <li><a href="/projects/aaos">Agriculture</a></li>
              <li><a href="/projects/aidtn">Transport Training</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Navigation</h3>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#vision">Vision</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Connect</h3>
            <ul>
              <li><a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href="mailto:contact@afriki.dev">Email</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p>&copy; 2024 African AI Innovation Hub. All rights reserved.</p>
          <div className="footer-socials">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" title="GitHub">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" title="LinkedIn">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.044-8.789 0-9.701h3.554v1.393c.436-.671 1.228-1.635 2.982-1.635 2.177 0 3.808 1.422 3.808 4.479v5.464zM5.337 8.855c-1.144 0-1.915-.759-1.915-1.71 0-.955.771-1.71 1.958-1.71 1.187 0 1.914.75 1.939 1.71 0 .951-.752 1.71-1.982 1.71zm1.581 11.597H3.635V9.051h3.283v11.401zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
