import { useState, useEffect } from 'react'
import './Hero.css'

const Hero = ({ data }) => {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showScrollIndicator, setShowScrollIndicator] = useState(true)
  const fullText = `${data.label}`

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + fullText[currentIndex])
        setCurrentIndex(prev => prev + 1)
      }, 100)
      return () => clearTimeout(timeout)
    }
  }, [currentIndex, fullText])

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowScrollIndicator(false)
      } else {
        setShowScrollIndicator(true)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section id="home" className="hero fade-in">
      <div className="hero-content">
        <div className="terminal-window hero-terminal">
          <div className="terminal-header">system@portfolio:~$</div>
          <div className="hero-text">
            <h1 className="hero-name glitch" data-text={data.name}>
              <span className="glow-text">{data.name}</span>
            </h1>
            <div className="hero-title">
              <span className="type-cursor">&gt;</span> {displayText}
              <span className="blink">_</span>
            </div>
            <div className="hero-location">
              <span className="muted-text">📍 Location:</span> {data.location.city}
            </div>

            <div className="hero-stats">
              <div className="stat-item terminal-window">
                <div className="stat-label">Years in Field</div>
                <div className="stat-value">{Math.floor(data.yearsOfExperience / 365)}+</div>
              </div>
              <div className="stat-item terminal-window">
                <div className="stat-label">Status</div>
                <div className="stat-value">Available</div>
              </div>
              <div className="stat-item terminal-window">
                <div className="stat-label">Mode</div>
                <div className="stat-value">Active</div>
              </div>
            </div>

            <div className="hero-links">
              {data.profiles.map((profile, index) => (
                <a
                  key={index}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link terminal-window"
                >
                  <span className="link-prefix">&gt; </span>
                  {profile.network}
                </a>
              ))}
            </div>

            <div className="hero-cta">
              <button
                className="cta-button glow-border"
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              >
                <span>&gt; </span>Initialize Contact<span className="blink">_</span>
              </button>
              <a
                href={`mailto:${data.email}`}
                className="cta-button-secondary terminal-window"
              >
                <span>&gt; </span>Send Email
              </a>
            </div>
          </div>
        </div>

        <div className="hero-image-container">
          <div className="terminal-window image-terminal">
            <div className="terminal-header">img_viewer.exe</div>
            <div className="image-wrapper">
              <img src={data.image} alt={data.name} className="hero-image glow-border" />
              <div className="image-overlay">
                <div className="scan-line"></div>
              </div>
            </div>
            <div className="image-caption">
              <span className="accent-text">&gt;</span> Profile loaded successfully
            </div>
          </div>
        </div>
      </div>

      {showScrollIndicator && (
        <div className="scroll-indicator">
          <span className="accent-text">↓</span>
          <div className="scroll-text">scroll to explore</div>
        </div>
      )}
    </section>
  )
}

export default Hero
