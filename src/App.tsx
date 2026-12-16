import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import { PROJECTS, type ProjectItem } from './data/studio';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { ProcessSection } from './components/ProcessSection';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';
import { CapabilitiesBento } from './components/CapabilitiesBento';
import { StudioSection } from './components/StudioSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';

export function App() {
  const [activeProjectId, setActiveProjectId] = useState<ProjectItem['id']>('reshape');
  const [commandOpen, setCommandOpen] = useState(false);
  const [caseStudyId, setCaseStudyId] = useState<ProjectItem['id'] | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activeCaseStudy = PROJECTS.find((p) => p.id === caseStudyId) ?? null;

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#05070A] text-[#F5F6F8]">
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>

          <Navbar onOpenCommandPalette={() => setCommandOpen(true)} />

          <main id="main-content">
            <HeroSection
              activeProjectId={activeProjectId}
              onSelectProject={setActiveProjectId}
            />
            <ProjectsShowcase
              activeProjectId={activeProjectId}
              onSelectProject={setActiveProjectId}
              onOpenCaseStudy={setCaseStudyId}
            />
            <ProcessSection />
            <ArchitectureDiagram />
            <CapabilitiesBento />
            <StudioSection />
            <ContactSection />
          </main>

          <Footer />

          <CommandPalette
            open={commandOpen}
            onClose={() => setCommandOpen(false)}
            onSelectProject={setActiveProjectId}
            onOpenCaseStudy={setCaseStudyId}
          />

          <CaseStudyDrawer
            project={activeCaseStudy}
            onClose={() => setCaseStudyId(null)}
          />
        </div>
      </MotionConfig>
    </LanguageProvider>
  );
}

export default App;
