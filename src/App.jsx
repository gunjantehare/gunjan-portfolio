
import './App.css'
import Terminal from './Terminal'
import CodingProfiles from './CodingProfiles'

function App() {
  return (
    <div className="portfolio">

      {/* Navigation */}
      <nav className="navbar">
        <h2 className="logo">GT<span>_</span></h2>

        <div className="nav-links">
          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#education">Education</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#coding-profiles">Coding Stats</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="hero">
        <p className="intro">HELLO, WORLD! I'M</p>

        <h1>Gunjan Tehare</h1>

        <h2 className="hero-subtitle">
          Aspiring Software Developer
        </h2>
        <p className="description">
          I am a B.Tech Information Technology student
          passionate about software development, problem
          solving and building meaningful projects.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View Projects
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
          <a
            href="/Gunjan_Tehare_Resume.pdf"
            download="Gunjan_Tehare_Resume.pdf"
            className="secondary-btn"
          >
            Download Resume
          </a>
        </div>
        <Terminal />
      </section>

      {/* About Section */}
      <section id="about" className="content-section">
        <h2>About Me</h2>

        <p>
          I am continuously learning Java, Data Structures
          and Algorithms, and full-stack development.
          I enjoy solving problems and developing applications.
        </p>
      </section>


      {/* Education Section */}
      <section id="education" className="content-section">
        <h2>Education</h2>

        <div className="education-card">
          <h3>B.Tech - Information Technology</h3>
          <p>Government College of Engineering, Amravati</p>
          <p>2023 - 2027</p>
          <span>CGPA: 7.93</span>
        </div>

        <div className="education-card">
          <h3>Higher Secondary Certificate (HSC)</h3>
          <p>Swarup Singh Junior College</p>
          <p>2023</p>
          <span>Percentage: 81.83%</span>
        </div>

        <div className="education-card">
          <h3>Secondary School Certificate (SSC)</h3>
          <p>Swarup Singh High School</p>
          <p>2021</p>
          <span>Percentage: 95.20%</span>
        </div>
      </section>


      <section id="skills" className="content-section">
        <h2>Technical Skills</h2>

        <div className="skills-container">
          <div className="skill-card">Java</div>
          <div className="skill-card">C++</div>
          <div className="skill-card">JavaScript</div>
          <div className="skill-card">HTML</div>
          <div className="skill-card">CSS</div>
          <div className="skill-card">React</div>
          <div className="skill-card">Spring Boot</div>
          <div className="skill-card">Data Structures & Algorithms</div>
          <div className="skill-card">Git & GitHub</div>
        </div>
      </section>

      {/* Projects Section */}

      <section id="projects" className="content-section">
        <h2>My Projects</h2>
        <p>Some applications I have worked on during my development journey.</p>

        <div className="projects-container">

          <div className="project-card">
            <h3>NextCart</h3>

            <span className="project-status">
              In Progress
            </span>

            <p>
              A full-stack e-commerce application currently under development.
              Working on user authentication, product management,
              shopping cart and order functionality.
            </p>

            <div className="project-tech">
              Java · Spring Boot · Hibernate · MySQL
            </div>

            <a
              href="https://github.com/gunjantehare/sb-ecom"
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              <span>View on GitHub</span>
              <span>→</span>
            </a>
          </div>

          <div className="project-card">
            <h3>Smart Study App</h3>
            <p>
              A personalized learning platform designed to recommend
              educational videos and learning resources based on subjects.
            </p>
            <div className="project-tech">
              Flutter · FastAPI · Supabase · YouTube API
            </div>
          </div>

          <div className="project-card">
            <h3>Code Pulse</h3>
            <p>
              A DSA tracking application designed to organize coding
              problems and monitor problem-solving progress.
            </p>
            <div className="project-tech">
              Java · Spring Boot · React · MySQL
            </div>
          </div>
        </div>
      </section>

      <CodingProfiles />


      {/* Contact Section */}


      <section id="contact" className="content-section">
        <h2>Let's Connect</h2>

        <p>
          I am open to software development opportunities,
          internships, and collaborations.
        </p>

        <div className="contact-links">
          <a href="https://github.com/gunjantehare"
            target="_blank" rel="noreferrer">
            GitHub
          </a>

          <a href="https://www.linkedin.com/in/gunjan-tehare-504821318/"
            target="_blank" rel="noreferrer">
            LinkedIn
          </a>

          <a href="mailto:gunjantehare7@gmail.com">
            Email Me
          </a>

          <a href="tel:+919370677535">
            Call Me
          </a>
        </div>
      </section>


      {/* Footer */}
      <footer className="footer">
        <p>Designed & Built by Gunjan Tehare</p>
        <p>© 2026 Gunjan Tehare. All rights reserved.</p>
      </footer>

    </div>
  )
}

export default App


































































