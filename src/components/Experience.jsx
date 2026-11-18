
function Experience() {
  return (
    <section className="experience section" id="experience">
      <div className="section-heading">
        <p className="section-label">MY PROFESSIONAL JOURNEY</p>
        <h2>Work <span>Experience</span></h2>
        <p className="section-subtitle">
          Applying my AI and development skills to real-world projects.
        </p>
      </div>

      <div className="experience-card" data-reveal="right">
        <div className="experience-top">
          <div>
            <p className="experience-type">INTERNSHIP</p>
            <h3>AI Intern</h3>
            <h4>Narola AI Studio</h4>
          </div>

          <span className="experience-date">
            July 2026 – December 2026
          </span>
        </div>

        <div className="experience-divider"></div>

        <h5 className="experience-project">
          Project: Prismora
        </h5>

        <p className="experience-description">
          Contributing to an AI-powered Testing Intelligence Platform
          focused on supporting software testing workflows.
        </p>

        <ul className="experience-points">
          <li>
            Working on an AI-based PRD generation module that converts
            natural-language user conversations into structured
            Product Requirement Documents.
          </li>
          <li>
            Exploring LangChain and LangGraph to understand and
            implement AI agent workflows.
          </li>
          <li>
            Learning how LLM-powered applications can support
            requirement analysis and software development processes.
          </li>
        </ul>

        <div className="experience-tags">
          <span>Python</span>
          <span>LangChain</span>
          <span>LangGraph</span>
          <span>Generative AI</span>
          <span>AI Agents</span>
        </div>
      </div>
    </section>
  );
}

export default Experience;
