import './Contact.css'

const Contact = ({ data }) => {
  return (
    <section id="contact" className="contact fade-in">
      <h2 className="section-title">Initialize Contact</h2>

      <div className="contact-content">
        <div className="contact-terminal terminal-window">
          <div className="terminal-header">contact_protocol.sh</div>

          <div className="contact-info">
            <div className="info-item">
              <span className="info-label accent-text">&gt; Email:</span>
              <a href={`mailto:${data.email}`} className="info-value">
                {data.email}
              </a>
            </div>

            <div className="info-item">
              <span className="info-label accent-text">&gt; Location:</span>
              <span className="info-value">{data.location.city}</span>
            </div>

            <div className="info-item">
              <span className="info-label accent-text">&gt; Status:</span>
              <span className="info-value status-active">
                <span className="status-dot"></span> Available for opportunities
              </span>
            </div>
          </div>

          <div className="social-links">
            <div className="links-title">
              <span className="accent-text">&gt;</span> Connect with me:
            </div>
            <div className="links-grid">
              {data.profiles.map((profile, index) => (
                <a
                  key={index}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-card terminal-window"
                >
                  <div className="social-icon">
                    {profile.network === 'GitHub' && '💻'}
                    {profile.network === 'LinkedIn' && '💼'}
                    {profile.network === 'gitconnected' && '🔗'}
                  </div>
                  <div className="social-info">
                    <div className="social-network">{profile.network}</div>
                    <div className="social-username">@{profile.username}</div>
                  </div>
                  <div className="social-arrow">→</div>
                </a>
              ))}
            </div>
          </div>

          <div className="contact-cta">
            <a
              href={`mailto:${data.email}`}
              className="primary-cta glow-border"
            >
              <span>&gt; </span>Send Email<span className="blink">_</span>
            </a>
          </div>
        </div>

        <div className="contact-ascii">
          <pre className="ascii-art">
{`
 ██████╗ ███████╗████████╗
██╔════╝ ██╔════╝╚══██╔══╝
██║  ███╗█████╗     ██║
██║   ██║██╔══╝     ██║
╚██████╔╝███████╗   ██║
 ╚═════╝ ╚══════╝   ╚═╝

██╗███╗   ██╗
██║████╗  ██║
██║██╔██╗ ██║
██║██║╚██╗██║
██║██║ ╚████║
╚═╝╚═╝  ╚═══╝

████████╗ ██████╗ ██╗   ██╗ ██████╗██╗  ██╗
╚══██╔══╝██╔═══██╗██║   ██║██╔════╝██║  ██║
   ██║   ██║   ██║██║   ██║██║     ███████║
   ██║   ██║   ██║██║   ██║██║     ██╔══██║
   ██║   ╚██████╔╝╚██████╔╝╚██████╗██║  ██║
   ╚═╝    ╚═════╝  ╚═════╝  ╚═════╝╚═╝  ╚═╝
`}
          </pre>
        </div>
      </div>
    </section>
  )
}

export default Contact
