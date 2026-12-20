import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

interface NavbarProps {
  onOpenCommandPalette?: () => void;
}

const NAV_ITEMS = [
  { id: 'projects', label: 'WORK', visibility: '' },
  { id: 'about', label: 'ABOUT', visibility: 'hidden sm:inline-flex' },
  { id: 'experience', label: 'EXPERIENCE', visibility: 'hidden md:inline-flex' },
  { id: 'contact', label: 'CONTACT', visibility: '' },
] as const;

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommandPalette }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('projects');
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Update active section based on viewport scroll position
      const sectionIds = ['projects', 'about', 'experience', 'contact'];
      const probeY = window.scrollY + window.innerHeight * 0.35;
      let current = 'projects';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          current = id;
        }
      }
      setActiveTab(current);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const isMobile = typeof window !== 'undefined' && (window.innerWidth < 768 || 'ontouchstart' in window);
    const offset = isMobile ? -60 : -70;

    if (id !== 'hero' && id !== 'top') {
      setActiveTab(id);
    }

    const lenis = (window as unknown as {
      lenis?: { scrollTo: (target: unknown, opts?: unknown) => void; resize?: () => void };
    }).lenis;

    const smoothEase = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

    if (id === 'hero' || id === 'top') {
      const distance = Math.abs(window.scrollY);
      const duration = isMobile
        ? Math.min(1.4, Math.max(0.85, distance / 2200))
        : Math.min(1.9, Math.max(1.05, distance / 1800));

      if (lenis) {
        lenis.resize?.();
        lenis.scrollTo(0, { duration, easing: smoothEase, force: true });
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
        lenis.scrollTo(element, { duration, offset, easing: smoothEase, force: true });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    }
  };

  const pillTarget = hoveredTab ?? activeTab;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out px-4 sm:px-10 md:px-14 ${scrolled
        ? 'py-4 bg-[#09090B]/85 backdrop-blur-md border-b border-white/10 shadow-2xl'
        : 'py-6 bg-transparent border-b border-transparent'
        }`}
    >
      <nav className="flex items-center justify-between w-full max-w-7xl mx-auto">
        {/* Left: Brand Identity */}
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

        {/* Right: Clean Editorial Navigation Links with Tap/Hover Pill Glide */}
        <div
          className="flex items-center gap-1 sm:gap-2 md:gap-3 font-mono text-[11px] sm:text-xs uppercase tracking-widest"
          onMouseLeave={() => setHoveredTab(null)}
        >
          {NAV_ITEMS.map((item) => {
            const isHighlighted = pillTarget === item.id;
            return (
              <motion.button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                onMouseEnter={() => setHoveredTab(item.id)}
                whileTap={{ scale: 0.94 }}
                className={`${item.visibility} relative inline-flex items-center justify-center px-3 py-1.5 rounded-full transition-colors cursor-pointer bg-transparent border-0 ${
                  isHighlighted ? 'text-white' : 'text-white/65 hover:text-white'
                }`}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="navbar-pill-glide"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white/10 border border-white/15 -z-10"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </motion.button>
            );
          })}

          {/* Command Palette Trigger Button (Visible on Mobile & Desktop) */}
          <button
            onClick={() => {
              if (onOpenCommandPalette) {
                onOpenCommandPalette();
              } else {
                window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }));
              }
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[32px] rounded-full bg-white/5 border border-white/10 hover:bg-white/15 text-white/70 hover:text-white text-[10px] font-mono transition-all cursor-pointer active:scale-95 ml-1"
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
