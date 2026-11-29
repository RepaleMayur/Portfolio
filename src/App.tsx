import { useState, useEffect, lazy, Suspense } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { ScrollFilmHero } from './components/ScrollFilmHero';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { SmoothScroll } from './components/SmoothScroll';
import { CustomCursor } from './components/CustomCursor';

// Lazy load heavy / deferred modals & pages to optimize initial mobile loading speed
const PendulumSection = lazy(() => import('./components/PendulumSection').then(m => ({ default: m.PendulumSection })));
const AllProjectsPage = lazy(() => import('./components/AllProjectsPage').then(m => ({ default: m.AllProjectsPage })));
const CommandPalette = lazy(() => import('./components/CommandPalette').then(m => ({ default: m.CommandPalette })));
const TerminalCLI = lazy(() => import('./components/TerminalCLI').then(m => ({ default: m.TerminalCLI })));

export function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentView, setCurrentView] = useState<'home' | 'projects'>('home');
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  useEffect(() => {
    const handleLocation = () => {
      if (window.location.hash === '#all-projects' || window.location.pathname === '/projects') {
        setCurrentView('projects');
      } else {
        setCurrentView('home');
      }
    };

    handleLocation();

    window.addEventListener('hashchange', handleLocation);
    window.addEventListener('popstate', handleLocation);
    return () => {
      window.removeEventListener('hashchange', handleLocation);
      window.removeEventListener('popstate', handleLocation);
    };
  }, []);

  // Global Ctrl+K / Cmd+K listener to open search command palette
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K' || e.code === 'KeyK')) {
        e.preventDefault();
        setIsPaletteOpen(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const showAllProjects = () => {
    window.location.hash = '#all-projects';
    setCurrentView('projects');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const showHome = () => {
    window.location.hash = '';
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  if (currentView === 'projects') {
    return (
      <div className="bg-[#09090B] min-h-screen text-[#D7E2EA] font-sans selection:bg-purple-600 selection:text-white">
        <CustomCursor />
        <Suspense fallback={<div className="min-h-screen bg-[#09090B]" />}>
          <AllProjectsPage onBackToHome={showHome} />
        </Suspense>
      </div>
    );
  }

  return (
    <SmoothScroll>
      <div className="bg-[#09090B] min-h-screen text-[#D7E2EA] font-sans selection:bg-purple-600 selection:text-white">
        {/* APPLE-STYLE 'HELLO' INTRO LOADING SCREEN */}
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

        {/* DESKTOP MINIMAL CUSTOM TRAILING CURSOR */}
        <CustomCursor />

        {/* COMMAND PALETTE (Ctrl+K) */}
        {isPaletteOpen && (
          <Suspense fallback={null}>
            <CommandPalette
              isOpen={isPaletteOpen}
              onClose={() => setIsPaletteOpen(false)}
              onOpenTerminal={() => setIsTerminalOpen(true)}
            />
          </Suspense>
        )}

        {/* MAYUROS CLI TERMINAL */}
        {isTerminalOpen && (
          <Suspense fallback={null}>
            <TerminalCLI onClose={() => setIsTerminalOpen(false)} />
          </Suspense>
        )}

        {/* MINIMAL CREATIVE STUDIO NAVBAR */}
        <Navbar onOpenCommandPalette={() => setIsPaletteOpen(true)} />

        {/* 1. APPLE-STYLE SCROLL-SCRUBBED ARCHITECTURE FILM */}
        <ScrollFilmHero />

        {/* 2. LIVE CODE MARQUEE SECTION */}
        <MarqueeSection />

        {/* 3. ABOUT SECTION - LIGHT SECTION (#F4F4F6) WITH 12-SKILL MOTION STRIP */}
        <AboutSection />

        {/* 4. SELECTED WORKS (PROJECTS) - DARK SECTION (#09090B) CASE STUDIES */}
        <ProjectsSection onViewAllProjects={showAllProjects} />

        {/* 5. TECHNICAL SKILLS MATRIX - LIGHT SECTION (#F4F4F6) */}
        <ServicesSection />

        {/* 6. EXPERIENCE TIMELINE & STATS - LIGHT SECTION (#F4F4F6) */}
        <ExperienceSection />

        {/* 6.5. INTERACTIVE PHYSICS & WEBGL PENDULUM RIG */}
        <Suspense fallback={<div className="h-[520px] bg-[#F4F4F6]" />}>
          <PendulumSection />
        </Suspense>

        {/* 7. CONTACT SECTION & MINIMAL FOOTER - DARK SECTION (#09090B) */}
        <ContactSection />
      </div>
    </SmoothScroll>
  );
}

export default App;
