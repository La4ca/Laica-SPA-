import './Home.css'

function Home() {
  return (
    <div className="home-page">
      <div className="home-bg-circles">
        <div className="circle circle-2"></div>
      </div>

      <div className="home-content">
        <div className="home-avatar">
          <img src="/me3.jpeg" alt="Laica Avatar" />
        </div>

        <div className="home-text">
          <h1 className="home-title">
            <span className="highlight">I'm Laica </span>
          </h1>
          <p className="home-subtitle">Welcome to my SPA. </p>
          <p className="home-description">
            I'm a passionate IT student who loves building beautiful and functional web applications.
            Explore my portfolio to learn more about me and my work! 💖
          </p>

          <div className="home-badges">
            <span className="badge">React</span>
            <span className="badge">CSS</span>
            <span className="badge">JavaScript</span>
            <span className="badge">Vite</span>
          </div>

          <div className="home-buttons">
            <a href="/projects" className="btn-primary">View My Projects </a>
            <a href="/contact" className="btn-secondary">Get In Touch </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
