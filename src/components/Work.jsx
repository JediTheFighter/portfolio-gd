import './Work.css'

const Work = ({ data }) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return 'Present'
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
  }

  return (
    <section id="work" className="work fade-in">
      <h2 className="section-title">Work Experience</h2>

      <div className="timeline">
        {data.map((job, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-marker">
              <div className="timeline-dot glow-border"></div>
              <div className="timeline-line"></div>
            </div>

            <div className="timeline-content terminal-window">
              <div className="terminal-header">experience.log</div>

              <div className="job-header">
                <h3 className="job-title">{job.position}</h3>
                {job.isCurrentRole && (
                  <span className="current-badge">
                    <span className="badge-dot"></span> CURRENT
                  </span>
                )}
              </div>

              <div className="job-company">
                <span className="company-prefix">&gt; </span>
                {job.url ? (
                  <a href={job.url} target="_blank" rel="noopener noreferrer">
                    {job.company}
                  </a>
                ) : (
                  <span>{job.company}</span>
                )}
              </div>

              <div className="job-meta">
                <span className="job-location">📍 {job.location}</span>
                <span className="job-duration">
                  📅 {formatDate(job.startDate)} - {formatDate(job.endDate)}
                </span>
              </div>

              {job.summary && (
                <div className="job-summary">
                  <span className="summary-prefix">// </span>
                  {job.summary}
                </div>
              )}

              {job.highlights && job.highlights.length > 0 && (
                <div className="job-highlights">
                  <div className="highlights-title">Key Achievements:</div>
                  <ul>
                    {job.highlights.map((highlight, i) => (
                      <li key={i}>
                        <span className="highlight-marker">&gt;</span> {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Work
