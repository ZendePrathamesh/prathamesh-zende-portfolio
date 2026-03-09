import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './Hero.css';
import profileImage from "../assets/profile/NAUKRI.png";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-content">
          <span className="hero-role">BACKEND ARCHITECT</span>
          <h1 className="hero-title">
            Engineering robust <span className="highlight">Java</span> ecosystems.
          </h1>
          <p className="hero-desc">
            Hi I'm Prathamesh. A Java Developer specializing in building scalable
            distributed systems, high-performance microservices, and cloud-native architectures.
          </p>
          <div className="hero-buttons">
            <a href="https://github.com/ZendePrathamesh" target="_blank" rel="noopener noreferrer" className="hero-btn">
              <FaGithub size={20} />
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/prathamesh-zende/" target="_blank" rel="noopener noreferrer" className="hero-btn">
              <FaLinkedin size={20} />
              LinkedIn
            </a>
          </div>
        </div>
        <div className="hero-image-wrap">
          <div className="hero-image">
            <img
              src={profileImage}
              alt="Prathamesh Zende"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
