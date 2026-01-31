import { Hero } from './components/Hero';
import { About } from './components/About';
import { Portfolio } from './components/Portfolio';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { CreativeBackground } from './components/CreativeBackground';
import { Navigation } from './components/Navigation';

export default function App() {
  return (
    <div className="relative min-h-screen bg-gray-950 text-white overflow-x-hidden">
      <CreativeBackground />
      <Navigation />
      <div id="home">
        <Hero />
      </div>
      <div id="about">
        <About />
      </div>
      <div id="portfolio">
        <Portfolio />
      </div>
      <div id="skills">
        <Skills />
      </div>
      <div id="contact">
        <Contact />
      </div>
    </div>
  );
}
