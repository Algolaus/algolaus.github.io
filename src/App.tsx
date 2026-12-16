import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { ProjectItem } from './data/studio';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { ProcessSection } from './components/ProcessSection';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';
import { CapabilitiesBento } from './components/CapabilitiesBento';
import { StudioSection } from './components/StudioSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [activeProjectId, setActiveProjectId] = useState<ProjectItem['id']>('reshape');

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#07080A] text-[#F5F6F8]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <HeroSection
            activeProjectId={activeProjectId}
            onSelectProject={setActiveProjectId}
          />
          <ProjectsShowcase
            activeProjectId={activeProjectId}
            onSelectProject={setActiveProjectId}
          />
          <ProcessSection />
          <ArchitectureDiagram />
          <CapabilitiesBento />
          <StudioSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
