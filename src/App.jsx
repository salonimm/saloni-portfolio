import './App.css';
function App() {
  return (
    <div className="portfolio">

      {/* NAVIGATION BAR */}
      <header className="navbar">
        <a href="#home" className="logo">SM.</a>

        <nav className="nav-links">
          <a href="#home" className="active">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>

        <button className="theme-toggle" aria-label="Toggle theme">
          ☾
        </button>
      </header>

      {/* HERO SECTION */}
      <section className="hero" id="home">

        <div className="hero-content">
          <p className="greeting">
            Hi, I'm <span className="sparkle">✧</span>
          </p>

          <h1>
            Saloni <span>Maharjan</span>
          </h1>

          <h2>
            Aspiring <span>Frontend</span> Developer.
          </h2>

          <p className="hero-description">
            Computer Engineering student passionate about
            building clean, responsive and user-friendly
            web experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn-primary">
              View My Projects <span>→</span>
            </a>

            <a href="#contact" className="btn-outline">
              <span>✉</span> Contact Me
            </a>
          </div>
        </div>

        {/* CODE WINDOW ILLUSTRATION */}
        <div className="hero-art">

          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="code-window">
            <div className="window-header">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>

            <div className="code-content">
              <p><span className="code-purple">const</span> dreams = {'{'}</p>
              <p className="indent">
                learn: <span className="code-blue">true</span>,
              </p>
              <p className="indent">
                build: <span className="code-blue">true</span>,
              </p>
              <p className="indent">
                grow: <span className="code-blue">true</span>
              </p>
              <p>{'};'}</p>
            </div>
          </div>

          <div className="build-caption">
            Let's build<br />
            something amazing <span>✦</span>
          </div>

          <span className="star star-one">✦</span>
          <span className="star star-two">✧</span>
          <span className="star star-three">✦</span>

        </div>

      </section>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">

        <div className="section-heading">
          <p className="section-label">GET TO KNOW ME</p>
          <h2>About <span>Me</span></h2>
          <div className="heading-line"></div>
        </div>

        <div className="about-content">

          <div className="about-text">
            <h3>A little about myself <span>✦</span></h3>

            <p>
              Hello! I'm Saloni Maharjan, a Computer Engineering
              student with a growing passion for frontend
              development and creating meaningful digital
              experiences.
            </p>

            <p>
              I enjoy learning new technologies, solving problems
              and transforming creative ideas into clean,
              responsive and user-friendly websites.
            </p>

            <p>
              I'm currently expanding my development skills and
              looking forward to opportunities where I can learn,
              contribute and grow as a developer.
            </p>
          </div>

          <div className="about-cards">

            <div className="about-card">
              <span className="about-icon">✧</span>
              <h4>Creative Thinker</h4>
              <p>I enjoy exploring ideas and creating thoughtful solutions.</p>
            </div>

            <div className="about-card">
              <span className="about-icon">⌘</span>
              <h4>Always Learning</h4>
              <p>Constantly improving my technical and problem-solving skills.</p>
            </div>

            <div className="about-card">
              <span className="about-icon">♡</span>
              <h4>Detail Oriented</h4>
              <p>I value clean designs and meaningful user experiences.</p>
            </div>

          </div>
        </div>
      </section>
      
      {/* SKILLS SECTION */}
      <section className="skills-section" id="skills">

        <div className="section-heading">
          <p className="section-label">WHAT I WORK WITH</p>
          <h2>My <span>Skills</span></h2>
          <div className="heading-line"></div>
          <p className="section-subtitle">
            Technologies and tools I'm learning and working with.
          </p>
        </div>

        <div className="skills-container">

          <div className="skill-category">
            <h3><span>✧</span> Frontend Development</h3>

            <div className="skill-list">
              <div className="skill-item">
                <span>HTML</span>
                <span className="skill-level">Learning</span>
              </div>
              <div className="skill-item">
                <span>CSS</span>
                <span className="skill-level">Learning</span>
              </div>
              <div className="skill-item">
                <span>JavaScript</span>
                <span className="skill-level">Learning</span>
              </div>
              <div className="skill-item">
                <span>React</span>
                <span className="skill-level">Learning</span>
              </div>
            </div>
          </div>

          <div className="skill-category">
            <h3><span>⌘</span> Programming & Tools</h3>

            <div className="skill-list">
              <div className="skill-item">
                <span>C / C++</span>
                <span className="skill-level">Academic</span>
              </div>
              <div className="skill-item">
                <span>Python</span>
                <span className="skill-level">Academic</span>
              </div>
              <div className="skill-item">
                <span>Git & GitHub</span>
                <span className="skill-level">Learning</span>
              </div>
              <div className="skill-item">
                <span>VS Code</span>
                <span className="skill-level">Using</span>
              </div>
            </div>
          </div>

          <div className="skill-category">
            <h3><span>✦</span> Currently Exploring</h3>

            <div className="exploring-tags">
              <span>Responsive Design</span>
              <span>API Integration</span>
              <span>React Projects</span>
              <span>UI/UX</span>
            </div>
          </div>

        </div>
      </section>
      
      {/* PROJECTS SECTION */}
      <section className="projects-section" id="projects">

        <div className="section-heading">
          <p className="section-label">MY RECENT WORK</p>
          <h2>Featured <span>Projects</span></h2>
          <div className="heading-line"></div>
          <p className="section-subtitle">
            Some projects I've worked on and experiences
            that continue to shape my development journey.
          </p>
        </div>

        <div className="projects-container">

          {/* PROJECT 1 */}
          <div className="project-card">
            <div className="project-preview uptime-preview">
              <span className="preview-icon">⌁</span>
              <h3>UptimeNest</h3>
              <p>API Monitoring Platform</p>
              <span className="project-status">In Progress</span>
            </div>

            <div className="project-info">
              <span className="project-number">01 / PERSONAL PROJECT</span>
              <h3>UptimeNest</h3>
              <p>
                An API monitoring and status platform designed
                to track endpoint availability and monitor
                service performance.
              </p>

              <div className="project-tags">
                <span>React</span>
                <span>JavaScript</span>
                <span>CSS</span>
                <span>Node.js</span>
              </div>

              <a href="#contact" className="project-link">
                Project in progress <span>↗</span>
              </a>
            </div>
          </div>

          {/* PROJECT 2 */}
          <div className="project-card">
            <div className="project-preview imts-preview">
              <span className="preview-icon">♫</span>
              <h3>IMTS</h3>
              <p>Intelligent Music Tutoring System</p>
              <span className="project-status">Academic Group Project</span>
            </div>

            <div className="project-info">
              <span className="project-number">02 / ACADEMIC PROJECT</span>
              <h3>Intelligent Music Tutoring System</h3>
              <p>
                An AI-assisted music learning system that
                explores pitch, rhythm and tempo recognition
                to support interactive music education.
              </p>

              <div className="project-tags">
                <span>Python</span>
                <span>Machine Learning</span>
                <span>Audio Processing</span>
              </div>

              <a href="#contact" className="project-link">
                Academic Project <span>↗</span>
              </a>
            </div>
          </div>

          {/* PROJECT 3 */}
          <div className="project-card">
            <div className="project-preview lms-preview">
              <span className="preview-icon">⌘</span>
              <h3>Sumitra-LMS</h3>
              <p>Learning Management System</p>
              <span className="project-status">Worked-On Projects</span>
            </div>

            <div className="project-info">
              <span className="project-number">03 / Contributed Frontend</span>
              <h3>Sumitra-LMS</h3>
              <p>
                Gained practical exposure to frontend
                development through an internship involving
                an existing Learning Management System.
              </p>

              <div className="project-tags">
                <span>Frontend</span>
                <span>React</span>
                <span>CSS</span>
              </div>

             <a
               href="https://github.com/yadavsantu/Sumitra-LMS"
               target="_blank"
               rel="noopener noreferrer"
               className="project-link"
              >
                 View on GitHub <span>↗</span>
              </a>
            </div>
          </div>

        </div>
      </section>


      
{/* EDUCATION SECTION */}
<section className="education-section" id="education">

  <div className="section-heading">
    <p className="section-label">MY ACADEMIC JOURNEY</p>
    <h2>My <span>Education</span></h2>
    <div className="heading-line"></div>
    <p className="section-subtitle">
      The academic journey behind my learning and growth.
    </p>
  </div>

  <div className="education-timeline">

    {/* BACHELOR'S DEGREE */}
    <div className="education-card">
      <div className="timeline-dot">✦</div>

      <div className="education-year">2022 – Present</div>

      <h3>Bachelor of Engineering</h3>
      <h4>Computer Engineering</h4>

      <p className="education-institute">
        Pokhara University
      </p>

      <p className="education-description">
        Building a foundation in computer science,
        programming, software development and
        engineering principles.
      </p>

      <span className="education-status">
        Currently Pursuing
      </span>
    </div>

    {/* HIGHER SECONDARY EDUCATION */}
    <div className="education-card">
      <div className="timeline-dot">✦</div>

      <div className="education-year">2019 – 2021</div>

      <h3>Higher Secondary Education (+2)</h3>
      <h4>Computer Science</h4>

      <p className="education-institute">
        Pinnacle SS/College
      </p>

      <p className="education-description">
        Studied computer science fundamentals,
        programming concepts and other core
        higher secondary subjects.
      </p>

      <span className="education-status">
        Completed
      </span>
    </div>

  </div>
</section>


{/* CONTACT SECTION */}
      <section className="contact-section" id="contact">

        <div className="section-heading">
          <p className="section-label">LET'S CONNECT</p>
          <h2>Get In <span>Touch</span></h2>
          <div className="heading-line"></div>

          <p className="section-subtitle">
            Have an opportunity or just want to say hello?
            I'd love to hear from you!
          </p>
        </div>

        <div className="contact-container">

          <div className="contact-card">
            <span className="contact-icon">✉</span>
            <h3>Email</h3>
            <p>Let's connect through email.</p>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=maharjansaloni81@gmail.com">
              Send an Email ↗
            </a>
          </div>

          <div className="contact-card">
            <span className="contact-icon">⌘</span>
            <h3>GitHub</h3>
            <p>Explore my coding journey and projects.</p>
            <a href="https://github.com/salonimm">
              Visit GitHub ↗
            </a>
          </div>

          <div className="contact-card">
            <span className="contact-icon">in</span>
            <h3>LinkedIn</h3>
            <p>Connect with me professionally.</p>
            <a href="https://www.linkedin.com/in/saloni-maharjan-2a4373342/">
              Visit LinkedIn ↗
            </a>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="footer-logo">SM.</a>

        <p>Designed & Built <span></span> by Saloni Maharjan</p>

        <p className="copyright">
          © 2026 Saloni Maharjan. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;
