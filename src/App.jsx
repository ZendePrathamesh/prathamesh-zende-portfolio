import Header from './components/Header';
import Hero from './components/Hero';
import TechnicalStack from './components/TechnicalStack';
import Experience from './components/Experience';
import Projects from './components/Projects';
import EducationCertifications from './components/EducationCertifications';
import Contact from './components/Contact';
import './App.css';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TechnicalStack />
        <Experience />
        <Projects />
        <EducationCertifications />
        <Contact />
      </main>
    </>
  );
}

export default App;
