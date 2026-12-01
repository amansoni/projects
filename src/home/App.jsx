import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Projects</h1>
        <p className="subtitle">Software and product projects by Aman Soni</p>
      </header>

      <main className="app-main">
        <section className="projects-section">
          <h2>Welcome</h2>
          <p>
            This is a portfolio of my software and product projects. 
            Each project showcases different technologies and problem-solving approaches.
          </p>
          <p>
            Check back soon for detailed project showcases, demos, and descriptions!
          </p>
        </section>

        <section className="links-section">
          <h3>Connect</h3>
          <ul className="social-links">
            <li>
              <a href="https://github.com/amansoni" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href="https://linkedin.com/in/amansoni" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
          </ul>
        </section>
      </main>

      <footer className="app-footer">
        <p>&copy; 2024 Aman Soni. All rights reserved.</p>
        <p>Hosted on GitHub Pages</p>
      </footer>
    </div>
  )
}

export default App
