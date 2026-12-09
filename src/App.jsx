
import './App.css'
import Terminal from './Terminal'
import CodingProfiles from './CodingProfiles'
import { useEffect, useState } from 'react'
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa'
import HeroVisual from './HeroVisual'



function App() {
  const titles = [
    "Aspiring Software Developer",
    "Java Developer",
    "Full Stack Developer",
    "Problem Solver"
  ]

  const [titleIndex, setTitleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const currentTitle = titles[titleIndex]

    const timeout = setTimeout(() => {
      if (!deleting) {
        if (displayText.length < currentTitle.length) {
          setDisplayText(currentTitle.slice(0, displayText.length + 1))
        } else {
          setTimeout(() => setDeleting(true), 1200)
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1))
        } else {
          setDeleting(false)
          setTitleIndex((prev) => (prev + 1) % titles.length)
        }
      }
    }, deleting ? 45 : 85)

    return () => clearTimeout(timeout)
  }, [displayText, deleting, titleIndex])
  return (
    <div className="portfolio">


      {/* Navigation */}
      <nav className="navbar">


        <div className="logo-mark">
          <svg
            viewBox="0 0 58 52"
            role="img"
            aria-label="G logo"
          >
            {/* Rounded G */}
            <path
              d="M44 12
         C39 6 32 3 24 3
         C12 3 3 13 3 26
         C3 39 12 48 25 48
         C37 48 46 39 47 27
         H28"
              fill="none"
              stroke="#8fe3c0"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <path
              d="M47 0
         C49 6 51 8 58 10
         C51 12 49 14 47 20
         C45 14 43 12 36 10
         C43 8 45 6 47 0Z"
              fill="#8fe3c0"
            />
          </svg>
        </div>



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

        <div className="hero-main">

          <div className="hero-content">

            <p className="hero-intro">
              <span className="intro-line"></span>
              HELLO, I'M
            </p>

            <h1 className="hero-name">
              Gunjan <span>Tehare.</span>
            </h1>

            <h2 className="hero-role">
              <span className="typing-text">{displayText}</span>
              <span className="typing-cursor">|</span>
            </h2>

            <div className="availability-badge">
              <span className="availability-dot"></span>
              Open to Internships & Full-Time Opportunities
            </div>

            <p className="hero-description">
              B.Tech Information Technology student passionate
              about building software, solving problems, and
              developing impactful applications. Currently
              strengthening my skills in Java, DSA, and
              Full Stack Development.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="hero-btn hero-primary">
                Explore My Work →
              </a>

              <a href="#contact" className="hero-btn hero-secondary">
                Let's Connect
              </a>

              <a
                href="/Gunjan_Tehare_Resume.pdf"
                download="Gunjan_Tehare_Resume.pdf"
                className="hero-btn hero-secondary"
              >
                Download Resume ↓
              </a>
            </div>

          </div>

          <HeroVisual />

        </div>

        <Terminal />

      </section>




      {/* About Section */}



      <section id="about" className="content-section about-section">

        <div className="about-header">
          <p className="about-label">01 / ABOUT ME</p>
          <h2>A little about <span>me.</span></h2>
        </div>

        <div className="about-main">

          <div className="about-intro">
            <h3>
              Building my journey in
              <span> software development.</span>
            </h3>
          </div>

          <div className="about-description">
            <p>
              I'm a B.Tech Information Technology student at
              Government College of Engineering, Amravati,
              graduating in 2027. I enjoy exploring technology,
              solving problems, and creating applications
              that make a difference.
            </p>

            <p>
              My journey so far has involved learning Java,
              C++, Data Structures and Algorithms, and
              full-stack development. Through projects like
              Smart Study App and Code Pulse, I'm gaining
              practical experience and learning to build
              better software.
            </p>

            <p>
              I'm currently focused on improving my
              problem-solving skills, strengthening my
              development fundamentals, and growing into
              a well-rounded software engineer.
            </p>
          </div>

        </div>

        <div className="about-details">

          <div>
            <span>EDUCATION</span>
            <p>B.Tech in Information Technology</p>
            <small>GCOE Amravati · 2023–2027</small>
          </div>

          <div>
            <span>TECHNICAL FOCUS</span>
            <p>Java · DSA · Full Stack</p>
            <small>Learning and building</small>
          </div>

          <div>
            <span>INTERESTS</span>
            <p>Software Engineering</p>
            <small>Problem Solving · Development</small>
          </div>

        </div>

        <p className="about-footer">
          Always curious. Always learning. Always building.
        </p>

      </section>


      {/* Education Section */}

      <section id="education" className="content-section education-section">

        <div className="education-heading">
          <p className="education-label">02 / MY JOURNEY</p>
          <h2>Education<span>.</span></h2>
          <p className="education-subtitle">
            The milestones that shaped my learning journey.
          </p>
        </div>

        <div className="education-timeline">

          <div className="education-item current">
            <div className="timeline-marker">
              <span></span>
            </div>

            <div className="education-card">
              <div className="education-card-top">
                <span className="education-year">2023 — 2027</span>
                <span className="education-status">CURRENT</span>
              </div>

              <h3>B.Tech in Information Technology</h3>
              <p className="education-institute">
                Government College of Engineering, Amravati
              </p>

              <div className="education-result">
                <span>ACADEMIC PERFORMANCE</span>
                <strong>7.93 CGPA</strong>
              </div>
            </div>
          </div>

          <div className="education-item">
            <div className="timeline-marker">
              <span></span>
            </div>

            <div className="education-card">
              <div className="education-card-top">
                <span className="education-year">2023</span>
                <span className="education-status completed">COMPLETED</span>
              </div>

              <h3>Higher Secondary Certificate</h3>
              <p className="education-institute">
                Swarup Singh Junior College
              </p>

              <div className="education-result">
                <span>ACADEMIC PERFORMANCE</span>
                <strong>81.83%</strong>
              </div>
            </div>
          </div>

          <div className="education-item">
            <div className="timeline-marker">
              <span></span>
            </div>

            <div className="education-card">
              <div className="education-card-top">
                <span className="education-year">2021</span>
                <span className="education-status completed">COMPLETED</span>
              </div>

              <h3>Secondary School Certificate</h3>
              <p className="education-institute">
                Swarup Singh High School
              </p>

              <div className="education-result">
                <span>ACADEMIC PERFORMANCE</span>
                <strong>95.20%</strong>
              </div>
            </div>
          </div>

        </div>
      </section>


      <section id="skills" className="content-section skills-section">
        <div className="skills-heading">
          <p className="skills-label">03 / MY TECH STACK</p>
          <h2>Skills & <span>Technologies.</span></h2>
          <p className="skills-subtitle">
            Tools, languages and concepts I use to turn ideas into code.
          </p>
        </div>

        <div className="skills-dashboard">
          <div className="skills-featured">
            <div className="featured-top">
              <span className="featured-label">CURRENT FOCUS</span>
              <span className="live-dot"></span>
            </div>

            <div className="featured-icon">{"{ }"}</div>
            <h3>Building with logic.<br /><span>Growing through code.</span></h3>
            <p>
              Strengthening my programming fundamentals, practicing DSA
              and developing full-stack applications.
            </p>

            <div className="featured-tags">
              <span>Java</span>
              <span>DSA</span>
              <span>Problem Solving</span>
            </div>
          </div>

          <div className="skills-terminal">
            <div className="terminal-top">
              <div className="terminal-dots">
                <i></i><i></i><i></i>
              </div>
              <span>tech-stack.config</span>
            </div>

            <div className="terminal-content">
              <p><span className="code-purple">const</span> <span className="code-green">developer</span> = {"{"}</p>

              <div className="terminal-group">
                <span className="code-blue">languages:</span>
                <p>Java, C++, JavaScript</p>
              </div>

              <div className="terminal-group">
                <span className="code-blue">frontend:</span>
                <p>HTML, CSS, React</p>
              </div>

              <div className="terminal-group">
                <span className="code-blue">backend:</span>
                <p>Spring Boot</p>
              </div>

              <div className="terminal-group">
                <span className="code-blue">concepts:</span>
                <p>DSA, OOP, DBMS, OS, CN</p>
              </div>

              <div className="terminal-group">
                <span className="code-blue">tools:</span>
                <p>Git, GitHub, VS Code, IntelliJ IDEA</p>
              </div>

              <p className="terminal-close">{"};"}</p>
            </div>
          </div>
        </div>

        <div className="skills-bottom">
          <div className="skills-bottom-heading">
            <span>BEYOND THE CODE</span>
            <span>ALWAYS EVOLVING ↗</span>
          </div>

          <div className="soft-skills">
            <span>Problem Solving</span>
            <span>Critical Thinking</span>
            <span>Communication</span>
            <span>Consistency</span>
            <span>Continuous Learning</span>
          </div>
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


      <section id="contact" className="content-section contact-section">

        <div className="contact-heading">
          <p className="contact-label">06 / GET IN TOUCH</p>
          <h2>Let's Work <span>Together.</span></h2>
          <p>
            Have an opportunity or an interesting idea?
            Let's connect and create something meaningful.
          </p>
        </div>

        <form
          className="modern-contact-form"
          onSubmit={(e) => {
            e.preventDefault()

            const form = e.currentTarget
            const name = form.elements.name.value
            const email = form.elements.email.value
            const purpose = form.elements.purpose.value
            const company = form.elements.company.value
            const message = form.elements.message.value

            const subject = encodeURIComponent(purpose + " - Portfolio Contact")
            const body = encodeURIComponent(
              "Name: " + name +
              "\nEmail: " + email +
              "\nPurpose: " + purpose +
              "\nCompany: " + (company || "Not provided") +
              "\n\nMessage:\n" + message
            )

            window.location.href =
              "mailto:gunjantehare7@gmail.com?subject=" + subject + "&body=" + body
          }}
        >

          <div className="contact-form-grid">
            <div className="contact-field">
              <label htmlFor="contact-name">YOUR NAME <span>*</span></label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">YOUR EMAIL <span>*</span></label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-purpose">PURPOSE <span>*</span></label>
              <select id="contact-purpose" name="purpose" required defaultValue="">
                <option value="" disabled>Select purpose</option>
                <option value="Internship Opportunity">Internship Opportunity</option>
                <option value="Job Opportunity">Job Opportunity</option>
                <option value="Collaboration">Collaboration</option>
                <option value="Project Discussion">Project Discussion</option>
                <option value="General Inquiry">General Inquiry</option>
              </select>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-company">COMPANY <span>(OPTIONAL)</span></label>
              <input
                id="contact-company"
                name="company"
                type="text"
                placeholder="Company name"
              />
            </div>

            <div className="contact-field contact-message-field">
              <label htmlFor="contact-message">YOUR MESSAGE <span>*</span></label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Tell me about the opportunity or your idea..."
                required
              ></textarea>
            </div>
          </div>

          <button type="submit" className="contact-submit">
            <span>Send Message</span>
            <span>↗</span>
          </button>

          <p className="contact-form-note">
            Your message will be prepared in your default email application.
          </p>
        </form>


        <footer className="portfolio-footer">
          <div className="footer-main">
            <div className="footer-brand">
              <h3>Gunjan Tehare</h3>

              <div className="footer-socials">
                <a
                  href="https://www.linkedin.com/in/gunjan-tehare-504821318/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin />
                </a>

                <a
                  href="https://github.com/gunjantehare"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <FaGithub />
                </a>

                <a
                  href="mailto:gunjantehare7@gmail.com"
                  aria-label="Email"
                >
                  <FaEnvelope />
                </a>
              </div>

              <p className="footer-quote">
                “Great things are built one line of code at a time.”
              </p>
            </div>
          </div>

          <div className="footer-divider"></div>

          <div className="footer-bottom">
            <p>© 2026 Gunjan Tehare. All rights reserved.</p>
            <a href="#home">BACK TO TOP ↑</a>
          </div>
        </footer>

      </section>
    </div>
  )
}

export default App


































































