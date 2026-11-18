
const skillGroups = [
  {
    title: "Programming",
    description: "Languages and development fundamentals",
    skills: ["Python", "JavaScript", "SQL"]
  },
  {
    title: "AI & Machine Learning",
    description: "Building and understanding intelligent systems",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Generative AI",
      "LLMs",
      "RAG",
      "AI Agents"
    ]
  },
  {
    title: "Frameworks & Libraries",
    description: "Technologies used in practical projects",
    skills: [
      "LangChain",
      "LangGraph",
      "FastAPI",
      "React",
      "Streamlit"
    ]
  },
  {
    title: "Tools & Databases",
    description: "Development and data management tools",
    skills: [
      "Git",
      "GitHub",
      "SQLite",
      "Postman"
    ]
  }
];

function Skills() {
  return (
    <section className="skills section" id="skills">

      <div className="section-heading" data-reveal="left">
        <p className="section-label">MY TECH STACK</p>
        <h2>Skills & <span>Technologies</span></h2>
        <p className="section-subtitle">
          Technologies I have worked with and continue to explore.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group,index) => (
          <div className="skill-card" key={group.title}
          data-reveal="zoom"
  style={{ "--delay": `${index * 120}ms` }}
          >

            <h3>{group.title}</h3>

            <p>{group.description}</p>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Skills;
