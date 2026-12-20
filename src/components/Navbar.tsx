import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';

interface NavbarProps {
  onOpenCommandPalette?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommandPalette }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    // Check initial scroll position
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const isMobile = typeof window !== 'undefined' && (window.innerWidth < 768 || 'ontouchstart' in window);
    const offset = isMobile ? -60 : -70;

    const lenis = (window as unknown as {
      lenis?: { scrollTo: (target: unknown, opts?: unknown) => void; resize?: () => void };
    }).lenis;

    const smoothEaseInOut = (t: number) =>
      t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

    if (id === 'hero' || id === 'top') {
      const distance = Math.abs(window.scrollY);
      const duration = isMobile
        ? Math.min(1.4, Math.max(0.85, distance / 2200))
        : Math.min(1.9, Math.max(1.05, distance / 1800));

      if (lenis) {
        lenis.resize?.();
        lenis.scrollTo(0, { duration, easing: smoothEaseInOut });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      const targetY = element.getBoundingClientRect().top + window.pageYOffset + offset;
      const distance = Math.abs(targetY - window.scrollY);
      const duration = isMobile
        ? Math.min(1.4, Math.max(0.85, distance / 2200))
        : Math.min(1.9, Math.max(1.05, distance / 1800));

      if (lenis) {
        lenis.resize?.();
        lenis.scrollTo(element, { duration, offset, easing: smoothEaseInOut });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out px-4 sm:px-10 md:px-14 ${scrolled
        ? 'py-4 bg-[#09090B]/85 backdrop-blur-md border-b border-white/10 shadow-2xl'
        : 'py-6 bg-transparent border-b border-transparent'
        }`}
    >
      <nav className="flex items-center justify-between w-full max-w-7xl mx-auto">
        {/* Left: Brand Identity with live status dot */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('hero');
          }}
          data-cursor="HOME"
          className="group flex items-center gap-2 font-mono text-xs sm:text-sm font-bold tracking-widest uppercase text-white hover:opacity-80 transition-opacity"
        >
          <span>MAYUR REPALE</span>
        </a>

        {/* Right: Clean Editorial Navigation Links */}
        <div className="flex items-center gap-1 sm:gap-4 md:gap-6 font-mono text-[11px] sm:text-xs uppercase tracking-widest">
          <button
            onClick={() => scrollToSection('projects')}
            className="px-2.5 py-2 text-white/70 hover:text-white transition-colors cursor-pointer bg-transparent border-0 active:scale-95"
          >
            WORK
          </button>

          <button
            onClick={() => scrollToSection('about')}
            className="hidden sm:inline-block px-2.5 py-2 text-white/70 hover:text-white transition-colors cursor-pointer bg-transparent border-0 active:scale-95"
          >
            ABOUT
          </button>

          <button
            onClick={() => scrollToSection('experience')}
            className="hidden md:inline-block px-2.5 py-2 text-white/70 hover:text-white transition-colors cursor-pointer bg-transparent border-0 active:scale-95"
          >
            EXPERIENCE
          </button>

          <button
            onClick={() => scrollToSection('contact')}
            className="px-2.5 py-2 text-white/70 hover:text-white transition-colors cursor-pointer bg-transparent border-0 active:scale-95"
          >
            CONTACT
          </button>

          {/* Command Palette Trigger Button (Visible on Mobile & Desktop) */}
          <button
            onClick={() => {
              if (onOpenCommandPalette) {
                onOpenCommandPalette();
              } else {
                window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }));
              }
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[32px] rounded-md bg-white/5 border border-white/10 hover:bg-white/15 text-white/70 hover:text-white text-[10px] font-mono transition-all cursor-pointer active:scale-95 ml-1"
            title="Search projects & actions (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-purple-400" />
            <span>⌘K</span>
          </button>
        </div>
      </nav>
    </header>
  );
};

