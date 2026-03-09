import { SiSpringboot, SiDocker, SiPostgresql } from 'react-icons/si';
import { HiOutlineCloud } from 'react-icons/hi';
import { IoGitBranchOutline, IoShieldCheckmark } from 'react-icons/io5';
import './TechnicalStack.css';

const techStack = [
  { icon: SiSpringboot, name: 'Spring Boot', color: '#6DB33F' },
  { icon: IoGitBranchOutline, name: 'Microservices' },
  { icon: HiOutlineCloud, name: 'AWS', color: '#FF9900' },
  { icon: SiDocker, name: 'Docker', color: '#2496ED' },
  { icon: SiPostgresql, name: 'PostgreSQL', color: '#336791' },
  { icon: IoShieldCheckmark, name: 'Spring Security', color: '#6DB33F' },
];

export default function TechnicalStack() {
  return (
    <section className="tech-stack" id="skills">
      <div className="tech-stack-inner">
        <h2 className="section-title">
          <span className="section-dot"></span>
          Technical Stack
        </h2>
        <div className="tech-cards">
          {techStack.map((tech) => (
            <div key={tech.name} className="tech-card">
              <div 
                className="tech-icon"
                style={{ color: tech.color || 'var(--color-orange)' }}
              >
                <tech.icon size={32} />
              </div>
              <span className="tech-name">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
