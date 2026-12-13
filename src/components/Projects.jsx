
const projects = [
  {
    number: "01",
    title: "SpecPilot",
    category: "AI PROJECT MANAGEMENT",
    description:
      "An AI-powered project management assistant that transforms project requirements into structured specifications, tasks and sprint plans.",
    technologies: ["Python", "FastAPI", "LangGraph", "SQLite", "MCP"],
    status: "Developed",
    icon: "◈"
  },
  {
    number: "02",
    title: "Multi-Document RAG Assistant",
    category: "GENERATIVE AI / RAG",
    description:
      "A Retrieval-Augmented Generation system that processes multiple documents and enables users to retrieve relevant information through natural language queries.",
    technologies: ["Python", "RAG", "Embeddings", "Vector Database"],
    status: "In Progress",
    icon: "⌕"
  },
  {
    number: "03",
    title: "Voice-to-Text",
    category: "SPEECH RECOGNITION",
    description:
      "An exploration of speech recognition and audio processing, focusing on converting spoken audio into text.",
    technologies: ["Python", "Audio Processing", "Speech Recognition"],
    status: "In Progress",
    icon: "⌁"
  },
  
  {
    number: "04",
    title: "TaskFlow",
    category: "WEB DEVELOPMENT",
    description:
      "A task management application with task creation, editing, deletion, filtering, search, sorting and local storage persistence.",
    technologies: ["React", "JavaScript", "CSS", "React Hook Form"],
    status: "In Progress",
    icon: "▤"
  }
  
  
];

function Projects() {
  return (
    <section className="projects section" id="projects">

      <div className="section-heading">
        <p className="section-label">WHAT I'VE BEEN BUILDING</p>

        <h2>Featured <span>Projects</span></h2>

        <p className="section-subtitle">
          Practical projects where I explore ideas and turn
          concepts into working applications.
        </p>
      </div>

      <div className="projects-grid">

        {projects.map((project,index) => (
          <article className="project-card" key={project.number}
            data-reveal="up"
                style={{ "--delay": `${index * 150}ms` }}
          >

            <div className="project-top">
              <span className="project-number">
                {project.number}
              </span>

              <span className="project-icon">
                {project.icon}
              </span>
            </div>

            <p className="project-category">
              {project.category}
            </p>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-technologies">
              {project.technologies.map((technology) => (
                <span key={technology}>
                  {technology}
                </span>
              ))}
            </div>

            <div className="project-footer">
              <span
                className={`project-status ${
                  project.status === "Developed"
                    ? "completed"
                    : "progress"
                }`}
              >
                <span className="status-dot"></span>
                {project.status}
              </span>
            </div>

          </article>
        ))}

      </div>
    </section>
  );
}

export default Projects;
