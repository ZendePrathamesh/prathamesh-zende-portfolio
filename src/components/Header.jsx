import { FiPlay } from 'react-icons/fi';
import { HiDownload } from 'react-icons/hi';
import resumePDF from '../assets/resume/Prathamesh Zende_ Java Developer_2.5 Years.pdf';
import './Header.css';

export default function Header() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="header">
      <div className="header-inner">
        <a href="#" className="logo" onClick={(e) => { e.preventDefault(); window.scrollTo(0, 0); }}>
          <span className="logo-icon">
            <FiPlay size={18} />
          </span>
          <span className="logo-text">Java developer</span>
          {/* <span className="logo-accent">java</span> */}
        </a>

        <nav className="nav">
          <button className="nav-link" onClick={() => scrollToSection('experience')}>Experience</button>
          <button className="nav-link" onClick={() => scrollToSection('skills')}>Skills</button>
          <button className="nav-link" onClick={() => scrollToSection('projects')}>Projects</button>
          <button className="nav-link" onClick={() => scrollToSection('contact')}>Contact</button>
          <a href={resumePDF} className="btn-download" download>
            <HiDownload size={18} />
            Download CV
          </a>
        </nav>
      </div>
    </header>
  );
}
