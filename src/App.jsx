import { useState, useEffect } from 'react'
import './App.css'
import resumeData from './data/resume.json'
import MatrixRain from './components/MatrixRain'
import Hero from './components/Hero'
import Work from './components/Work'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section')
      const scrollPosition = window.scrollY + 200

      sections.forEach(section => {
        const sectionTop = section.offsetTop
        const sectionHeight = section.offsetHeight
        const sectionId = section.getAttribute('id')

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          setActiveSection(sectionId)
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="app">
      <MatrixRain />

      <nav className="nav-bar">
        <div className="nav-content">
          <div className="nav-logo">
            <span className="accent-text">&gt;_</span> {resumeData.basics.name.split(' ')[0]}
          </div>
          <div className="nav-links">
            {['home', 'work', 'projects', 'skills', 'education', 'contact'].map(section => (
              <button
                key={section}
                className={`nav-link ${activeSection === section ? 'active' : ''}`}
                onClick={() => scrollToSection(section)}
              >
                <span className="nav-link-prefix">&gt; </span>
                {section}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main>
        <Hero data={resumeData.basics} />
        <Work data={resumeData.work} />
        <Projects data={resumeData.projects} />
        <Skills data={resumeData.skills} />
        <Education education={resumeData.education} certificates={resumeData.certificates} />
        <Contact data={resumeData.basics} />
      </main>

      <footer className="footer">
        <div className="footer-content">
          <p>
            <span className="accent-text">&gt;</span> System.out.println("Built with React");
            <span className="blink">_</span>
          </p>
          <p className="footer-year">© 2025 {resumeData.basics.name}</p>
        </div>
      </footer>
    </div>
  )
}

export default App
