import { useState } from "react";
import "./Projects.css";

const Projects = ({ data }) => {
  const [selectedProject, setSelectedProject] = useState(null);

  const formatDate = (dateObj) => {
    if (!dateObj || !dateObj.year) return "";
    const month = dateObj.month
      ? `/${dateObj.month.toString().padStart(2, "0")}`
      : "";
    return `${dateObj.year}${month}`;
  };

  const getProjectDuration = (start, end) => {
    if (!start?.year) return "";
    if (!end?.year) return "Ongoing";

    const startDate = new Date(start.year, start.month || 0);
    const endDate = new Date(end.year, end.month || 0);
    const months =
      (endDate.getFullYear() - startDate.getFullYear()) * 12 +
      (endDate.getMonth() - startDate.getMonth());

    if (months < 1) return "< 1 month";
    if (months === 1) return "1 month";
    if (months < 12) return `${months} months`;

    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    if (remainingMonths === 0) return `${years} year${years > 1 ? "s" : ""}`;
    return `${years} year${years > 1 ? "s" : ""} ${remainingMonths} month${remainingMonths > 1 ? "s" : ""}`;
  };

  // Enhanced project details based on available data
  const getEnhancedDescription = (project) => {
    const descriptions = {
      "Maximizer Pro":
        "A comprehensive belt drive recommendation software designed for industrial applications. Built using Flutter Web, this application provides web and desktop solutions for engineers to calculate and recommend optimal belt drive configurations. Features include real-time calculations, technical specifications display, and cross-platform compatibility.",
      Consteed:
        "An innovative veterinary diagnostic application for equine health monitoring. The app integrates with IoT sensors attached to horse hooves to capture gait and movement data. Features include Bluetooth device connectivity, real-time data synchronization, comprehensive veterinary analysis tools, cloud-based report storage, and horse profile management. Helps veterinarians diagnose lameness and track fitness levels accurately.",
      "Semnox Tablet POS":
        "A robust, enterprise-grade Point of Sale system built from scratch using Flutter. This cross-industry POS solution is optimized for tablet devices and supports multiple hardware integrations including barcode readers, QR scanners, and thermal printers. Key features include multi-payment gateway support, timezone management for global operations, real-time inventory tracking, and offline mode capabilities.",
      SmartBp:
        "A health monitoring application focused on blood pressure management. Built with Kotlin for Android, this app helps users track their blood pressure readings over time, provides visual analytics, medication reminders, and generates health reports. Features include data visualization with charts, trend analysis, export capabilities, and integration with healthcare providers.",
      "Truecopy webzine":
        "A feature-rich digital magazine platform for the Malayalam-speaking community. Built using Java and Kotlin for Android, this app delivers weekly magazine content with features including offline reading, bookmarking, search functionality, social sharing, and an intuitive reading experience optimized for mobile devices.",
      ENLone:
        "A sophisticated monitoring platform for solar home energy systems. Built with Flutter for iOS and Android, this application provides real-time tracking of solar panel performance, energy production and consumption metrics, historical data analysis, and system health monitoring. Helps homeowners optimize their solar energy usage and identify potential issues.",
    };

    return descriptions[project.name] || project.summary || project.description;
  };

  return (
    <section id="projects" className="projects fade-in">
      <h2 className="section-title">Projects</h2>
      <p className="section-subtitle">
        <span className="accent-text">&gt;</span> A collection of mobile and web
        applications I've developed across various domains
      </p>

      <div className="projects-grid">
        {data.map((project, index) => (
          <div
            key={index}
            className="project-card terminal-window"
            onClick={() =>
              setSelectedProject(selectedProject === index ? null : index)
            }
          >
            <div className="terminal-header">project_{index + 1}.exe</div>

            <div className="project-content">
              <h3 className="project-name">
                {project.displayName || project.name}
              </h3>

              <div className="project-meta">
                {project.start?.year && (
                  <span className="project-date">
                    📅 {formatDate(project.start)}{" "}
                    {project.end?.year
                      ? `- ${formatDate(project.end)}`
                      : "- Present"}
                  </span>
                )}
                {(project.start?.year || project.end?.year) && (
                  <span className="project-duration">
                    ⏱️ {getProjectDuration(project.start, project.end)}
                  </span>
                )}
              </div>

              <p className="project-description">
                {getEnhancedDescription(project)}
              </p>

              {/* Always show key tech stack info */}
              <div className="project-quick-info">
                {project.languages && project.languages.length > 0 && (
                  <div className="quick-tech">
                    {project.languages.slice(0, 3).map((lang, i) => (
                      <span key={i} className="tech-tag-mini">
                        {lang}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {selectedProject === index && (
                <div className="project-details">
                  <div className="details-section">
                    <h4 className="details-heading">
                      <span className="accent-text">▸</span> Technical Stack
                    </h4>

                    {project.languages && project.languages.length > 0 && (
                      <div className="project-tech">
                        <div className="tech-label">
                          <span className="accent-text">&gt;</span> Languages:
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
                          <span className="accent-text">&gt;</span> Frameworks &
                          Platforms:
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
                  </div>

                  {project.roles && project.roles.length > 0 && (
                    <div className="details-section">
                      <div className="project-roles">
                        <span className="accent-text">&gt;</span> Role:{" "}
                        <strong>{project.roles.join(", ")}</strong>
                      </div>
                    </div>
                  )}

                  <div className="details-section">
                    <div className="project-type">
                      <span className="accent-text">&gt;</span> Type:{" "}
                      <strong>{project.type || "Application"}</strong>
                    </div>
                  </div>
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
                    <span>&gt; </span>View Live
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
                    e.stopPropagation();
                    setSelectedProject(
                      selectedProject === index ? null : index,
                    );
                  }}
                >
                  {selectedProject === index
                    ? "[-] Less Info"
                    : "[+] More Info"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
