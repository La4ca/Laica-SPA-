import './About.css'

function About() {
  const skills = [
    { name: 'HTML & CSS', level: 90, },
    { name: 'JavaScript', level: 75, },
    { name: 'React', level: 75, },
    { name: 'Vite', level: 70, },
    { name: 'Git & GitHub', level: 90, },
    { name: 'REST API', level: 65, },
  ]

  return (
    <div className="about-page">
      <div className="about-header">
        <h1 className="page-title">About Me</h1>
        <p className="page-subtitle">Get to know me a little better💗</p>
      </div>

      <div className="about-container">
        <div className="profile-card">
          <div className="profile-avatar">
            <img src="/me3.jpeg" alt="Laica Avatar" />
          </div>
          <h2 className="profile-name">Laica</h2>
          <p className="profile-role"> IT Student 🌸 Web Developer</p>

          <div className="profile-info">
            <div className="info-item">
              <div>
                <span className="info-label">Course</span>
                <span className="info-value">Bachelor of Science in Information Technology</span>
              </div>
            </div>
            <div className="info-item">
              <div>
                <span className="info-label">School</span>
                <span className="info-value">University of Cebu Pardo and Talisay</span>
              </div>
            </div>
            <div className="info-item">
              <div>
                <span className="info-label">Location</span>
                <span className="info-value">Minglanilla Cebu</span>
              </div>
            </div>
            <div className="info-item">
              <div>
                <span className="info-label">Interests</span>
                <span className="info-value">Web Dev, UI Design, Tech</span>
              </div>
            </div>
          </div>

          <a href="/contact" className="btn-primary">Let's Connect! </a>
        </div>

        <div className="skills-card">
          <h3 className="skills-title">My Skills </h3>
          <p className="skills-desc">Technologies I work with:</p>

          <div className="skills-list">
            {skills.map((skill) => (
              <div key={skill.name} className="skill-item">
                <div className="skill-header">
                  <span className="skill-name">{skill.emoji} {skill.name}</span>
                  <span className="skill-percent">{skill.level}%</span>
                </div>
                <div className="skill-bar">
                  <div
                    className="skill-fill"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="fun-facts">
            <h4>Fun Facts About Me 🌸</h4>
            <ul>
              <li>I code better when my playlist is louder than my problems</li>
              <li>I love making things look pretty like me</li>
              <li>I fix bugs, but sometimes they fix me</li>
              <li>Still learning, Still growing</li>
              <li className="joke-text">PERO ATIK RA!! HAHAHAHA</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
