import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

interface IndianGreeting {
  id: string;
  language: string;
  nativeName: string;
  greeting: string;
  subtext: string;
  accentColor: string;
  glowGradient: string;
  isCursivePath?: boolean;
  fontSizeClass?: string;
}

const INDIAN_GREETINGS: IndianGreeting[] = [
  {
    id: 'en',
    language: 'English',
    nativeName: 'English',
    greeting: 'hello',
    subtext: 'Apple Design Classic',
    accentColor: '#C084FC',
    glowGradient: 'radial-gradient(ellipse at center, rgba(168, 85, 247, 0.22) 0%, rgba(99, 102, 241, 0.08) 35%, transparent 70%)',
    isCursivePath: true
  },
  {
    id: 'mr',
    language: 'Marathi',
    nativeName: 'मराठी',
    greeting: 'नमस्कार',
    subtext: 'Namaskar · Maharashtra',
    accentColor: '#EC4899',
    glowGradient: 'radial-gradient(ellipse at center, rgba(236, 72, 153, 0.22) 0%, rgba(168, 85, 247, 0.08) 35%, transparent 70%)',
    fontSizeClass: 'text-5xl sm:text-7xl md:text-8xl'
  },
  {
    id: 'hi',
    language: 'Hindi',
    nativeName: 'हिन्दी',
    greeting: 'नमस्ते',
    subtext: 'Namaste',
    accentColor: '#F59E0B',
    glowGradient: 'radial-gradient(ellipse at center, rgba(245, 158, 11, 0.22) 0%, rgba(236, 72, 153, 0.08) 35%, transparent 70%)',
    fontSizeClass: 'text-5xl sm:text-7xl md:text-8xl'
  }
  // {
  //   id: 'gu',
  //   language: 'Gujarati',
  //   nativeName: 'ગુજરાતી',
  //   greeting: 'નમસ્તે',
  //   subtext: 'Namaste · Gujarat',
  //   accentColor: '#10B981',
  //   glowGradient: 'radial-gradient(ellipse at center, rgba(16, 185, 129, 0.22) 0%, rgba(59, 130, 246, 0.08) 35%, transparent 70%)',
  //   fontSizeClass: 'text-5xl sm:text-7xl md:text-8xl'
  // },
  // {
  //   id: 'ta',
  //   language: 'Tamil',
  //   nativeName: 'தமிழ்',
  //   greeting: 'வணக்கம்',
  //   subtext: 'Vanakkam · Tamil Nadu',
  //   accentColor: '#F97316',
  //   glowGradient: 'radial-gradient(ellipse at center, rgba(249, 115, 22, 0.22) 0%, rgba(234, 179, 8, 0.08) 35%, transparent 70%)',
  //   fontSizeClass: 'text-4xl sm:text-6xl md:text-7xl'
  // },
  // {
  //   id: 'te',
  //   language: 'Telugu',
  //   nativeName: 'తెలుగు',
  //   greeting: 'నమస్కారం',
  //   subtext: 'Namaskaram · Andhra & Telangana',
  //   accentColor: '#3B82F6',
  //   glowGradient: 'radial-gradient(ellipse at center, rgba(59, 130, 246, 0.22) 0%, rgba(147, 51, 234, 0.08) 35%, transparent 70%)',
  //   fontSizeClass: 'text-4xl sm:text-6xl md:text-7xl'
  // },
  // {
  //   id: 'bn',
  //   language: 'Bengali',
  //   nativeName: 'বাংলা',
  //   greeting: 'নমস্কার',
  //   subtext: 'Nomoshkar · West Bengal',
  //   accentColor: '#06B6D4',
  //   glowGradient: 'radial-gradient(ellipse at center, rgba(6, 182, 212, 0.22) 0%, rgba(59, 130, 246, 0.08) 35%, transparent 70%)',
  //   fontSizeClass: 'text-5xl sm:text-7xl md:text-8xl'
  // },
  // {
  //   id: 'kn',
  //   language: 'Kannada',
  //   nativeName: 'ಕನ್ನಡ',
  //   greeting: 'ನಮಸ್ಕಾರ',
  //   subtext: 'Namaskara · Karnataka',
  //   accentColor: '#EAB308',
  //   glowGradient: 'radial-gradient(ellipse at center, rgba(234, 179, 8, 0.22) 0%, rgba(249, 115, 22, 0.08) 35%, transparent 70%)',
  //   fontSizeClass: 'text-4xl sm:text-6xl md:text-7xl'
  // },
  // {
  //   id: 'ml',
  //   language: 'Malayalam',
  //   nativeName: 'മലയാളം',
  //   greeting: 'നമസ്കാരം',
  //   subtext: 'Namaskaram · Kerala',
  //   accentColor: '#14B8A6',
  //   glowGradient: 'radial-gradient(ellipse at center, rgba(20, 184, 166, 0.22) 0%, rgba(16, 185, 129, 0.08) 35%, transparent 70%)',
  //   fontSizeClass: 'text-4xl sm:text-6xl md:text-7xl'
  // },
  // {
  //   id: 'pa',
  //   language: 'Punjabi',
  //   nativeName: 'ਪੰਜਾਬੀ',
  //   greeting: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ',
  //   subtext: 'Sat Sri Akal · Punjab',
  //   accentColor: '#8B5CF6',
  //   glowGradient: 'radial-gradient(ellipse at center, rgba(139, 92, 246, 0.22) 0%, rgba(236, 72, 153, 0.08) 35%, transparent 70%)',
  //   fontSizeClass: 'text-3xl sm:text-5xl md:text-6xl'
  // }
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentItem = INDIAN_GREETINGS[currentIndex];

  // Trigger smooth exit transition into portfolio
  const handleExit = () => {
    if (isExiting) return;
    setIsExiting(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    setTimeout(() => {
      onComplete();
    }, 700);
  };

  // Keyboard shortcut (Escape, Enter, Space) to skip
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        handleExit();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isExiting]);

  // Multilingual Cycle Timer
  useEffect(() => {
    // English cursive gets 2.6s, other Indian scripts cycle at 1.9s
    const duration = currentIndex === 0 ? 2700 : 1900;

    timerRef.current = setTimeout(() => {
      if (currentIndex < INDIAN_GREETINGS.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else {
        // Automatically enter portfolio after all Indian languages complete
        handleExit();
      }
    }, duration);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [currentIndex]);

  // Iconic Apple 'hello' cursive vector path coordinates
  const helloPath =
    "M 120, 160 " +
    "C 135, 145 165, 45 185, 30 " +
    "C 198, 18 212, 28 202, 65 " +
    "C 188, 115 168, 185 162, 205 " +
    "C 160, 212 165, 212 170, 202 " +
    "C 182, 175 198, 125 220, 115 " +
    "C 238, 107 252, 116 248, 138 " +
    "C 242, 165 235, 192 245, 202 " +
    "C 252, 208 262, 202 272, 182 " +
    "C 282, 162 295, 135 308, 118 " +
    "C 318, 105 328, 107 325, 122 " +
    "C 318, 145 292, 172 288, 188 " +
    "C 285, 198 292, 204 305, 200 " +
    "C 320, 195 335, 172 350, 142 " +
    "C 368, 108 395, 42 410, 28 " +
    "C 420, 16 430, 24 425, 48 " +
    "C 415, 95 390, 178 385, 202 " +
    "C 382, 212 390, 212 402, 198 " +
    "C 418, 178 445, 95 465, 32 " +
    "C 475, 18 485, 22 482, 45 " +
    "C 472, 95 450, 175 445, 202 " +
    "C 442, 212 450, 212 462, 195 " +
    "C 480, 170 500, 135 520, 115 " +
    "C 535, 100 552, 100 558, 122 " +
    "C 564, 148 540, 192 518, 204 " +
    "C 502, 212 488, 202 492, 178 " +
    "C 498, 142 528, 112 555, 112 " +
    "C 572, 112 580, 125 572, 140 " +
    "C 562, 155 575, 150 600, 132 " +
    "C 630, 110 670, 98 710, 92";

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          key="apple-loading-screen"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            filter: 'blur(8px)',
            transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
          }}
          onClick={handleExit}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#000000] text-white select-none cursor-pointer overflow-hidden"
          style={{ willChange: 'opacity, transform, filter' }}
        >
          {/* Dynamic Ambient Glow matching the cultural palette */}
          <motion.div
            key={currentItem.id}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[480px] pointer-events-none z-0"
            style={{ background: currentItem.glowGradient }}
          />

          {/* Top Header: Apple India Experience Badge & Skip Pill */}
          <div className="absolute top-6 left-6 right-6 sm:top-8 sm:left-10 sm:right-10 flex justify-between items-center z-20">
            <div className="flex items-center gap-2 text-white/40 text-[10px] sm:text-xs font-mono uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>India Setup Experience</span>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleExit();
              }}
              className="px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/15 text-white/50 hover:text-white text-[11px] font-mono tracking-widest uppercase transition-all duration-300 backdrop-blur-md"
            >
              Skip ↗
            </button>
          </div>

          {/* Center Stage: Multilingual Greeting Display */}
          <div className="relative z-10 w-full max-w-[760px] px-6 min-h-[220px] sm:min-h-[260px] flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              {currentItem.isCursivePath ? (
                /* 1. English 'hello' Cursive Calligraphy Vector Animation */
                <motion.div
                  key="hello-cursive"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96, filter: 'blur(8px)', transition: { duration: 0.45 } }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full flex justify-center"
                >
                  <svg
                    viewBox="0 0 780 240"
                    fill="none"
                    className="w-full h-auto max-w-[680px] overflow-visible filter drop-shadow-[0_10px_35px_rgba(168,85,247,0.3)]"
                  >
                    <defs>
                      <linearGradient id="appleHelloStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="30%" stopColor="#F5D0FE" />
                        <stop offset="65%" stopColor="#E9D5FF" />
                        <stop offset="100%" stopColor="#C084FC" />
                      </linearGradient>

                      <linearGradient id="appleHelloGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
                        <stop offset="40%" stopColor="#C084FC" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#A855F7" stopOpacity="0.4" />
                      </linearGradient>

                      <filter id="subtleMotionBlur" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="2.5 0" result="mblur" />
                        <feMerge>
                          <feMergeNode in="mblur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {/* Ambient Motion Bloom */}
                    <motion.path
                      d={helloPath}
                      fill="none"
                      stroke="url(#appleHelloGlow)"
                      strokeWidth={14}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.35 }}
                      transition={{
                        pathLength: { duration: 2.3, ease: [0.33, 1, 0.68, 1] },
                        opacity: { duration: 0.5 }
                      }}
                      style={{ filter: 'blur(10px)' }}
                    />

                    {/* Luminescent Core */}
                    <motion.path
                      d={helloPath}
                      fill="none"
                      stroke="url(#appleHelloGlow)"
                      strokeWidth={7}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.7 }}
                      transition={{
                        pathLength: { duration: 2.3, ease: [0.33, 1, 0.68, 1] },
                        opacity: { duration: 0.4 }
                      }}
                      style={{ filter: 'blur(3px)' }}
                    />

                    {/* Razor-Sharp Cursive Calligraphy Stroke */}
                    <motion.path
                      d={helloPath}
                      fill="none"
                      stroke="url(#appleHelloStroke)"
                      strokeWidth={4.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      filter="url(#subtleMotionBlur)"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{
                        pathLength: { duration: 2.3, ease: [0.33, 1, 0.68, 1] },
                        opacity: { duration: 0.3 }
                      }}
                    />
                  </svg>
                </motion.div>
              ) : (
                /* 2. Official Indian Language Greetings (Hindi, Marathi, Gujarati, Tamil, Telugu, etc.) */
                <motion.div
                  key={currentItem.id}
                  initial={{ opacity: 0, scale: 0.92, filter: 'blur(10px)', y: 15 }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }}
                  exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)', y: -10 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center justify-center text-center select-none"
                >
                  {/* Glowing Animated Script Greeting */}
                  <h1
                    className={`font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-white/95 to-white/70 py-2 ${currentItem.fontSizeClass || 'text-5xl sm:text-7xl md:text-8xl'}`}
                    style={{
                      fontFamily:
                        "'Kohinoor Devanagari', 'Kohinoor Bangla', 'Kohinoor Gujarati', 'Kohinoor Tamil', 'Kohinoor Telugu', -apple-system, BlinkMacSystemFont, 'Nirmala UI', sans-serif",
                      textShadow: `0 0 35px ${currentItem.accentColor}44, 0 0 70px ${currentItem.accentColor}22`
                    }}
                  >
                    {currentItem.greeting}
                  </h1>

                  {/* Native Language Tag */}
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15, duration: 0.4 }}
                    className="flex items-center gap-2 mt-3 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md"
                  >
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: currentItem.accentColor }}></span>
                    <span className="font-mono text-[11px] sm:text-xs text-white/70 font-medium">
                      {currentItem.nativeName}
                    </span>
                    <span className="text-white/30 text-[10px]">•</span>
                    <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest">
                      {currentItem.language}
                    </span>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Branding & Language Dots */}
          <div className="absolute bottom-8 sm:bottom-10 left-0 right-0 flex flex-col items-center gap-4 z-20 px-6">
            {/* Interactive Language Indicator Dots */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {INDIAN_GREETINGS.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentIndex(idx);
                  }}
                  title={`${item.language} (${item.nativeName})`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentIndex
                    ? 'w-6 bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]'
                    : 'w-1.5 bg-white/20 hover:bg-white/40'
                    }`}
                />
              ))}
            </div>

            {/* Apple Keynote Subtitle */}
            <div className="flex flex-col items-center gap-1 text-center">
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.3em] text-white/80 font-bold">
                Mayur Repale
              </span>
              <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-white/40 font-medium">
                Full Stack Engineer · Systems Architect
              </span>
            </div>

            <span className="text-[9px] sm:text-[10px] font-mono tracking-widest uppercase text-white/30">
              Tap anywhere to enter
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};