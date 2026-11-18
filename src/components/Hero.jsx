
function RobotIllustration() {
  return (
    <div className="robot-scene">
      <div className="robot-glow"></div>

      <div className="robot">
        <div className="robot-antenna"></div>

        <div className="robot-head">
          <div className="robot-ear left"></div>
          <div className="robot-ear right"></div>

          <div className="robot-face">
            <div className="robot-eyes">
              <span></span>
              <span></span>
            </div>

            <div className="robot-mouth"></div>
          </div>
        </div>

        <div className="robot-neck"></div>

        <div className="robot-body">
          <div className="robot-core"></div>
        </div>
      </div>

      <div className="robot-label">
        <span className="online-dot"></span>
        AI EXPLORER
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <div className="availability">
          <span className="online-dot"></span>
          Exploring opportunities in AI & ML
        </div>

        <p className="hero-greeting">HELLO, I'M SAKSHI</p>

        <h1>
          Building intelligent
          <br />
          solutions with <span>AI.</span>
        </h1>

        <p className="hero-description">
          I'm an MSc AI & ML student passionate about
          Machine Learning, Generative AI and building
          practical intelligent applications.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-button">
            Explore My Work <span>↗</span>
          </a>

          <a href="#contact" className="secondary-button">
            Get In Touch
          </a>

        <a
        href="/resume.pdf"
        download="Sakshi_Agrawal_Resume.pdf"
        className="resume-button"
        >
        <span>↓</span> Download Resume
        </a>

        </div>

        <div className="hero-socials">
          <a href="https://github.com/Sakshiagrawal12" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>

          <a href="https://www.linkedin.com/in/sakshi-agrawal-55551b24b/" target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>

      </div>

      <div className="hero-visual">
        <RobotIllustration />
      </div>
    </section>
  );
}

export default Hero;
