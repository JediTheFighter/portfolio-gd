import './Skills.css'

const Skills = ({ data }) => {
  const getLevelColor = (level) => {
    switch (level.toLowerCase()) {
      case 'expert':
        return 'expert'
      case 'advanced':
        return 'advanced'
      case 'intermediate':
        return 'intermediate'
      default:
        return 'beginner'
    }
  }

  const getRatingBars = (rating) => {
    return Array(5).fill(0).map((_, i) => i < rating)
  }

  return (
    <section id="skills" className="skills fade-in">
      <h2 className="section-title">Skills & Expertise</h2>

      <div className="skills-grid">
        {data.map((skill, index) => (
          <div key={index} className="skill-card terminal-window">
            <div className="terminal-header">skill_{index + 1}.dat</div>

            <div className="skill-content">
              <div className="skill-header">
                <h3 className="skill-name">{skill.name}</h3>
                <span className={`skill-level ${getLevelColor(skill.level)}`}>
                  {skill.level}
                </span>
              </div>

              <div className="skill-rating">
                <div className="rating-label">
                  <span className="accent-text">&gt;</span> Proficiency:
                </div>
                <div className="rating-bars">
                  {getRatingBars(skill.rating).map((filled, i) => (
                    <div
                      key={i}
                      className={`rating-bar ${filled ? 'filled' : ''}`}
                    ></div>
                  ))}
                </div>
                <span className="rating-value">{skill.rating}/5</span>
              </div>

              {skill.yearsOfExperience && (
                <div className="skill-experience">
                  <span className="accent-text">&gt;</span> Years: {skill.yearsOfExperience}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
