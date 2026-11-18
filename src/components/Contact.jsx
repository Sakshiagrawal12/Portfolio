
const contactDetails = [
  {
    icon: "✉",
    label: "Email",
    value: "sakshiagrawal7812@gmail.com",
    link: "mailto:sakshiagrawal7812@gmail.com",
  },
  {
    icon: "in",
    label: "LinkedIn",
    value: "Connect professionally",
    link: "https://www.linkedin.com/in/sakshi-agrawal-55551b24b/",
  },
  {
    icon: "⌘",
    label: "GitHub",
    value: "Explore my projects",
    link: "https://github.com/Sakshiagrawal12",
  },
];

function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="section-heading" data-reveal="up">
        <p className="section-label">LET'S CONNECT</p>
        <h2>Have a project in <span>mind?</span></h2>
        <p className="section-subtitle">
          I'm always interested in connecting with people,
          exploring opportunities and discussing ideas in AI and technology.
        </p>
      </div>

      <div className="contact-container">
        <div className="contact-message" data-reveal="left">
          <span className="contact-status">
            <span className="status-dot"></span>
            OPEN TO OPPORTUNITIES
          </span>

          <h3>Let's build something <span>intelligent.</span></h3>

          <p>
            Whether it's an AI project, an internship opportunity,
            or simply a conversation about technology,
            I'd love to hear from you.
          </p>

          <a
            href="mailto:sakshiagrawal7812@gmail.com"
            className="contact-main-button"
          >
            Get in touch <span>↗</span>
          </a>
        </div>

        <div className="contact-links" data-reveal="right">
          {contactDetails.map((item, index) => (
            <a
              href={item.link}
              key={item.label}
              className="contact-link-card"
              style={{ "--delay": `${index * 120}ms` }}
              target={item.label !== "Email" ? "_blank" : undefined}
              rel={item.label !== "Email" ? "noreferrer" : undefined}
            >
              <span className="contact-link-icon">{item.icon}</span>

              <div className="contact-link-info">
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>

              <span className="contact-arrow">↗</span>
            </a>
          ))}
        </div>
      </div>

      <div className="contact-bottom" data-reveal="up">
        <span>Designed & built with curiosity.</span>
        <span>© {new Date().getFullYear()} Sakshi Agrawal</span>
      </div>
    </section>
  );
}

export default Contact;
