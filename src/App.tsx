import About from './components/About';
import AmbientBackground from './components/AmbientBackground';
import Building from './components/Building';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Journey from './components/Journey';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Skills from './components/Skills';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <AmbientBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Building />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
