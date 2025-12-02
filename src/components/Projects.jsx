import { useState } from 'react'
import './Projects.css'

const Projects = ({ data }) => {
  const [selectedProject, setSelectedProject] = useState(null)

  const formatDate = (dateObj) => {
    if (!dateObj || !dateObj.year) return ''
    const month = dateObj.month ? `/${dateObj.month.toString().padStart(2, '0')}` : ''
    return `${dateObj.year}${month}`
  }

  return (
    <section id="projects" className="projects fade-in">
      <h2 className="section-title">Projects</h2>

      <div className="projects-grid">
        {data.map((project, index) => (
          <div
            key={index}
            className="project-card terminal-window"
            onClick={() => setSelectedProject(selectedProject === index ? null : index)}
          >
            <div className="terminal-header">project_{index + 1}.exe</div>

            <div className="project-content">
              <h3 className="project-name glow-text">{project.displayName || project.name}</h3>

              <div className="project-meta">
                {project.start?.year && (
                  <span className="project-date">
                    📅 {formatDate(project.start)} {project.end?.year ? `- ${formatDate(project.end)}` : '- Present'}
                  </span>
                )}
              </div>

              <p className="project-description">{project.summary || project.description}</p>

              {selectedProject === index && (
                <div className="project-details">
                  {project.languages && project.languages.length > 0 && (
                    <div className="project-tech">
                      <div className="tech-label">
                        <span className="glow-text">&gt;</span> Languages:
                      </div>
                      <div className="tech-tags">
                        {project.languages.map((lang, i) => (
                          <span key={i} className="tech-tag">
                            {lang}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.libraries && project.libraries.length > 0 && (
                    <div className="project-tech">
                      <div className="tech-label">
                        <span className="glow-text">&gt;</span> Frameworks:
                      </div>
                      <div className="tech-tags">
                        {project.libraries.map((lib, i) => (
                          <span key={i} className="tech-tag">
                            {lib}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.roles && project.roles.length > 0 && (
                    <div className="project-roles">
                      <span className="glow-text">&gt;</span> Role: {project.roles.join(', ')}
                    </div>
                  )}
                </div>
              )}

              <div className="project-actions">
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span>&gt; </span>View Project
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span>&gt; </span>GitHub
                  </a>
                )}
                <button
                  className="expand-button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedProject(selectedProject === index ? null : index)
                  }}
                >
                  {selectedProject === index ? '[-] Collapse' : '[+] Expand'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="projects-summary terminal-window">
        <div className="terminal-header">projects_summary.log</div>
        <div className="summary-content">
          <span className="glow-text">&gt;</span> Total projects: <strong>{data.length}</strong>
          <br />
          <span className="glow-text">&gt;</span> Active projects: <strong>{data.filter(p => !p.end?.year).length}</strong>
          <br />
          <span className="glow-text">&gt;</span> Technologies used: <strong>{new Set(data.flatMap(p => p.languages || [])).size}+</strong>
        </div>
      </div>
    </section>
  )
}

export default Projects
