const skills = [
  { name: "HTML5", icon: "fab fa-html5 html", level: 90 },
  { name: "CSS3", icon: "fab fa-css3-alt css", level: 85 },
  { name: "JavaScript", icon: "fab fa-js js", level: 80 },
  { name: "React", icon: "fab fa-react react", level: 75 },
];

const projects = [
  {
    title: "Student Management Project",
    icon: "fas fa-user-graduate",
    description:
      "A complete Student Management & Performance Analytics System using HTML, CSS and JavaScript.",
  },
  {
    title: "HR Payroll Dashboard",
    icon: "fas fa-money-check-dollar",
    description: "A dashboard for employee salary and payroll management.",
  },
  {
    title: "HR Payroll Overview",
    icon: "fas fa-chart-line",
    description:
      "A dashboard used by HR employees to manage employee salary details, attendance, payroll processing and reports.",
  },
];

function Skills() {
  return (
    <>
      <section className="skills" id="skills">
        <h2>
          <i className="fas fa-gear"></i> My Skills
        </h2>

        <div className="skills-container">
          {skills.map((skill) => (
            <div className="skill-card" key={skill.name}>
              <i className={skill.icon}></i>
              <h3>{skill.name}</h3>
              <p>{skill.level}%</p>
              <div className="progress">
                <div
                  className="progress-bar"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="projects" id="projects">
        <h2>
          <i className="fas fa-folder"></i> My Projects
        </h2>

        <p>Here are some of my recent projects:</p>

        <div className="project-container">
          {projects.map((project) => (
            <div className="project-card" key={project.title}>
              <div className="project-thumb">
                <i className={project.icon}></i>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a href="#">
                  View Project <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Skills;