
function About() {
  return (
    <section className="about section" id="about">
      <div className="section-heading" data-reveal>
        <p className="section-label">GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
        <p className="section-subtitle">
          A little about my journey into technology and artificial intelligence.
        </p>
      </div>

      <div className="about-content" data-reveal>
        <div className="about-text">
          <h3>Curiosity drives everything I build.</h3>

          <p>
            I'm Sakshi, an AI and Machine Learning enthusiast
            currently pursuing my MSc in AI & ML at VIT Vellore.
            I have completed my Bachelor's in Computer Applications
            and am passionate about exploring how intelligent
            systems can solve real-world problems.
          </p>

          <p>
            My interests include Generative AI, Machine Learning,
            AI agents and building practical applications.
            I enjoy learning new technologies and turning
            concepts into working projects.
          </p>

          <p>
            I believe in learning by building, experimenting
            with ideas and continuously improving my technical skills.
          </p>
        </div>

        <div className="about-details">
          <div className="detail-card">
            <span className="detail-icon">🎓</span>
            <div>
              <h4>Education</h4>
              <p>MSc Artificial Intelligence & Machine Learning</p>
            </div>
          </div>

          <div className="detail-card">
            <span className="detail-icon">🧠</span>
            <div>
              <h4>Interests</h4>
              <p>Generative AI, ML and Intelligent Systems</p>
            </div>
          </div>

          <div className="detail-card">
            <span className="detail-icon">💻</span>
            <div>
              <h4>Approach</h4>
              <p>Learning through practical projects</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
