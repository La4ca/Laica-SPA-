import './Projects.css'

function Projects() {
  const projects = [
    {
      id: 1,
      title: 'React Mini Project',
      description: 'A beginner-friendly React project showcasing components, props, and state management. Built with Vite for fast development.',
      tags: ['React', 'Vite', 'CSS'],
      status: 'Completed',
      github: 'https://github.com',
    },
    {
      id: 2,
      title: 'CRUD App',
      description: 'A full Create, Read, Update, Delete application with local state management. Allows users to manage data entries in real-time.',
      tags: ['React', 'JavaScript', 'LocalStorage'],
      status: 'Completed',
      github: 'https://github.com',
    },
    {
      id: 3,
      title: 'Mock API Project',
      description: 'Integrated with a mock REST API using fetch/axios to display, create, and manage data from a fake JSON server.',
      tags: ['React', 'REST API', 'JSON Server'],
      status: 'In Progress',
      github: 'https://github.com',
    },
    {
      id: 4,
      title: 'Personal Portfolio SPA',
      description: 'The one you’re looking at. A Single Page Application built with React + Vite featuring multiple pages, routing, and a beautiful UI.',
      tags: ['React', 'React Router', 'Vite'],
      status: 'Completed',
      github: 'https://github.com',
    },
  ]

  return (
    <div className="projects-page">
      <div className="projects-header">
        <h1 className="page-title">My Projects</h1>
        <p className="page-subtitle">Here are some things I've built!</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-emoji-wrap" style={{ background: project.color + '22', border: `2px solid ${project.color}40` }}>
              <span className="project-emoji">{project.emoji}</span>
            </div>

            <div className="project-body">
              <div className="project-top">
                <h3 className="project-title">{project.title}</h3>
                <span className="project-status">{project.status}</span>
              </div>

              <p className="project-desc">{project.description}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag" style={{ borderColor: project.color, color: project.color }}>
                    {tag}
                  </span>
                ))}
              </div>

              <div className="project-buttons">
                <a href={project.github} target="_blank" rel="noreferrer" className="btn-github">
                   GitHub
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Projects
