import './Experience.css';

const experiences = [
  {
    title: "Java Developer",
    company: "First Quad Tech Solution",
    period: "June 2024 - Present",
    bullets: [
      "Developed enterprise apps using Java 17, Spring Boot, and Spring MVC",
      "Built REST APIs integrated with Angular frontend",
      "Performed CRUD operations using Spring Data JPA and PostgreSQL",
      "Used Hibernate ORM for database interaction",
      "Worked in Agile teams with Git version control"
    ],
  },
  {
    title: "Java Developer",
    company: "ProAzure Software Solution",
    period: "June 2023 - May 2024",
    bullets: [
      "Developed backend applications using Spring Boot and Hibernate",
      "Built microservices and REST API integrations",
      "Implemented multithreading for performance improvements",
      "Collaborated with cross-functional development teams",
      "Applied design patterns and clean coding practices"
    ],
  },
];

export default function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="experience-inner">
        <h2 className="section-title">
          <span className="section-dot"></span>
          Professional Experience
        </h2>
        <div className="experience-list">
          {experiences.map((exp, idx) => (
            <div key={idx} className="experience-item">
              <div className="exp-header">
                <div>
                  <h3 className="exp-title">{exp.title}</h3>
                  <p className="exp-company">{exp.company}</p>
                </div>
                <span className="exp-period">{exp.period}</span>
              </div>
              <ul className="exp-bullets">
                {exp.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
