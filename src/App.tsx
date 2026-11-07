import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
// Projects and Research hidden for now
// import { Projects } from './components/Projects';
// import { Research } from './components/Research';
import { Hobbies } from './components/Hobbies';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Analytics } from '@vercel/analytics/react';
import './styles/globals.css';

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>
      <main id="main-content" className="pt-20">
        <Hero />
        <About />
        <Education />
        <Experience />
        {/* <Projects /> */}
        {/* <Research /> */}
        <Hobbies />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </div>
  );
}

export default App;

