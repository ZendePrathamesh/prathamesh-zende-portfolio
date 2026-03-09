import { SiSpring, SiOpenjdk } from 'react-icons/si';
import { HiOutlineCloud } from 'react-icons/hi';
import './EducationCertifications.css';

const education = [
  {
    degree: 'B.E. in Computer Science',
    university: 'savitribai phule pune university',
    focus: 'Focus on Cloud-native Systems',
  },
  {
    degree: 'B.S. in Software Engineering',
    school: 'University of California, Berkeley',
    focus: null,
  },
];

const certifications = [
  {
    icon: SiOpenjdk,
    title: 'Oracle Certified Professional',
    subtitle: 'Java SE 11 Developer',
    color: '#F80000',
  },
  {
    icon: HiOutlineCloud,
    title: 'AWS Solutions Architect',
    subtitle: 'Associate Level',
    color: '#FF9900',
  },
  {
    icon: SiSpring,
    title: 'Spring Professional Developer',
    subtitle: 'VMware Spring Certified',
    color: '#6DB33F',
  },
];

export default function EducationCertifications() {
  return (
    <section className="edu-cert">
      <div className="edu-cert-inner">
        <div className="edu-section">
          <h2 className="section-title">
            <span className="section-dot"></span>
            Education
          </h2>
          <div className="edu-list">
            {education.map((item, idx) => (
              <div key={idx} className="edu-item">
                <h3 className="edu-degree">{item.degree}</h3>
                <p className="edu-school">{item.school || item.university}</p>
                {item.focus && (
                  <p className="edu-focus">{item.focus}</p>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="cert-section">
          <h2 className="section-title">
            <span className="section-dot"></span>
            Certifications
          </h2>
          <div className="cert-cards">
            {certifications.map((cert, idx) => (
              <div key={idx} className="cert-card">
                <div
                  className="cert-icon"
                  style={{ color: cert.color }}
                >
                  <cert.icon size={28} />
                </div>
                <div>
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-subtitle">{cert.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
