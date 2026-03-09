import { HiOutlineCode } from 'react-icons/hi';
import './Projects.css';

const projects = [
  // {
  //   title: 'Microservices Payment Gateway',
  //   desc: 'Scalable payment processing system built with Spring Boot and Kafka.',
  //   stack: 'Java • Spring Boot • Kafka • PostgreSQL',
  // },
  // {
  //   title: 'Cloud-Native Data Platform',
  //   desc: 'Real-time data processing and analytics pipeline on AWS.',
  //   stack: 'Java • AWS • Docker • EKS',
  // },
  {
    title: 'Baker Street',
    desc: 'A comprehensive project management and collaboration platform.',
    stack: 'Java • Spring Boot • React • PostgreSQL',
  },
  {
    title: 'Society Maintenance Project',
    desc: 'Society management system for handling maintenance, billing, and resident services.',
    stack: 'Java • Spring Boot • Angular • PostgreSQL',
  },
];

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="projects-inner">
        <h2 className="section-title">
          <span className="section-dot"></span>
          Projects
        </h2>
        <div className="projects-grid">
          {projects.map((proj, idx) => (
            <div key={idx} className="project-card">
              <div className="project-icon">
                <HiOutlineCode size={28} />
              </div>
              <h3 className="project-title">{proj.title}</h3>
              <p className="project-desc">{proj.desc}</p>
              <p className="project-stack">{proj.stack}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
