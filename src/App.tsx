import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { CommandPalette } from './components/CommandPalette';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { KnowMeBot } from './components/KnowMeBot';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { BackgroundEffects } from './components/ui/BackgroundEffects';
import { PORTFOLIO_CONFIG, type CompanyProject } from './data/portfolio';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = localStorage.getItem('hr-portfolio-theme-v2');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [selectedProject, setSelectedProject] =
    useState<CompanyProject | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [botOpen, setBotOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
    try {
      localStorage.setItem('hr-portfolio-theme-v2', theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleDownloadResume = useCallback(() => {
    const { resumePdfPath, resumeFileName } = PORTFOLIO_CONFIG.links;
    const anchor = document.createElement('a');
    anchor.href = resumePdfPath;
    anchor.download = resumeFileName;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-[#241914] dark:text-[#FAF4EC]">
        <BackgroundEffects />

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCommandPalette={() => setCommandOpen(true)}
          onOpenBot={() => setBotOpen(true)}
        />

        <main className="no-print">
          <Hero
            onDownloadResume={handleDownloadResume}
            onOpenBot={() => setBotOpen(true)}
          />
          <About />
          <Skills />
          <Experience />
          <Projects onSelectCompanyProject={setSelectedProject} />
          <Education />
          <Contact />
        </main>

        <Footer />

        <KnowMeBot
          open={botOpen}
          onOpenChange={setBotOpen}
          onDownloadResume={handleDownloadResume}
        />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onDownloadResume={handleDownloadResume}
          onOpenBot={() => setBotOpen(true)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
