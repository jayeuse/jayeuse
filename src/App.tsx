import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import AgentSkills from './components/AgentSkills';
import TechStack from './components/TechStack';
import Research from './components/Research';
import Footer from './components/Footer';
import SmoothScroll from './components/effects/SmoothScroll';
import InteractiveBackground from './components/effects/InteractiveBackground';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <div className="dark min-h-screen bg-background font-sans text-foreground antialiased">
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-sm focus:bg-foreground focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:tracking-widest focus:text-background focus:uppercase focus:outline-none"
          >
            Skip to content
          </a>

          <InteractiveBackground />
          <Navbar />

          <main id="content" className="relative z-10">
            <Hero />
            <Projects />
            <AgentSkills />
            <TechStack />
            <Research />
          </main>

          <div className="relative z-10">
            <Footer />
          </div>
        </div>
      </SmoothScroll>
    </MotionConfig>
  );
}

export default App;
