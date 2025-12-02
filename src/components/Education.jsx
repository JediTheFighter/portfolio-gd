import './Education.css'

const Education = ({ education, certificates }) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return ''
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
  }

  return (
    <section id="education" className="education fade-in">
      <h2 className="section-title">Education & Certifications</h2>

      <div className="education-container">
        <div className="education-section">
          <h3 className="subsection-title">
            <span className="glow-text">&gt;</span> Education
          </h3>

          {education.map((edu, index) => (
            <div key={index} className="edu-card terminal-window">
              <div className="terminal-header">degree.info</div>

              <div className="edu-content">
                <h4 className="edu-degree glow-text">{edu.studyType}</h4>
                <div className="edu-field">{edu.area}</div>

                <div className="edu-institution">
                  <span className="institution-prefix">&gt; </span>
                  {edu.url ? (
                    <a href={edu.url} target="_blank" rel="noopener noreferrer">
                      {edu.institution}
                    </a>
                  ) : (
                    <span>{edu.institution}</span>
                  )}
                </div>

                <div className="edu-meta">
                  <span className="edu-duration">
                    📅 {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                  </span>
                  {edu.gpa && (
                    <span className="edu-gpa">
                      📊 GPA: <strong>{edu.gpa}</strong>
                    </span>
                  )}
                </div>

                {edu.description && (
                  <div className="edu-description">
                    <span className="desc-prefix">// </span>
                    {edu.description}
                  </div>
                )}

                {edu.courses && edu.courses.length > 0 && (
                  <div className="edu-courses">
                    <div className="courses-title">Key Courses:</div>
                    <div className="courses-list">
                      {edu.courses.map((course, i) => (
                        <span key={i} className="course-tag">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="certificates-section">
          <h3 className="subsection-title">
            <span className="glow-text">&gt;</span> Certifications
          </h3>

          <div className="certificates-grid">
            {certificates.map((cert, index) => (
              <div key={index} className="cert-card terminal-window">
                <div className="terminal-header">cert_{index + 1}.pem</div>

                <div className="cert-content">
                  <h4 className="cert-name">{cert.name}</h4>

                  <div className="cert-issuer">
                    <span className="issuer-prefix">&gt; </span>
                    {cert.issuer}
                  </div>

                  <div className="cert-date">
                    📅 Issued: {formatDate(cert.date)}
                  </div>

                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-link"
                    >
                      <span>&gt; </span>View Certificate
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="education-summary terminal-window">
        <div className="terminal-header">summary.txt</div>
        <div className="summary-content">
          <span className="glow-text">&gt;</span> Total degrees: <strong>{education.length}</strong>
          <br />
          <span className="glow-text">&gt;</span> Certifications earned: <strong>{certificates.length}</strong>
          <br />
          <span className="glow-text">&gt;</span> Learning status: <strong>Continuous</strong>
        </div>
      </div>
    </section>
  )
}

export default Education
