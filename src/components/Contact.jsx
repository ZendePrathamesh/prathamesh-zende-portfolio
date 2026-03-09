import { useState } from 'react';
import { HiMail, HiLocationMarker } from 'react-icons/hi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your form submission logic (e.g., email service, API)
    console.log('Form submitted:', formData);
    alert('Message sent! (This is a demo - connect your backend for real functionality.)');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <div className="contact-info">
          <h2 className="contact-title">Let's build something scalable.</h2>
          <p className="contact-desc">
            Currently open to new opportunities and interesting projects. If you're
            looking for a backend specialist to strengthen your engineering team, let's talk.
          </p>
          <div className="contact-details">
            <a href="mailto:prathameshzende4@gmail.com" className="contact-link">
              <HiMail size={22} className="contact-icon" />
              prathameshzende4@gmail.com
            </a>
            <a href="#" className="contact-link">
              <HiLocationMarker size={22} className="contact-icon" />
              Pune, India
            </a>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
          />
          <textarea
            name="message"
            placeholder="Message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            required
          />
          <button type="submit" className="submit-btn">Send Message</button>
        </form>
      </div>
      <footer className="footer">
        <p className="footer-text">© 2024 Prathamesh. Built with Spring Boot philosophy.</p>
        <div className="footer-social">
          <a href="https://github.com/ZendePrathamesh" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FaGithub size={20} />
          </a>
          <a href="https://www.linkedin.com/in/prathamesh-zende/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedin size={20} />
          </a>
        </div>
      </footer>
    </section>
  );
}
