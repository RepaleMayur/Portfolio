import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [isExiting, setIsExiting] = useState(false);
  const [strokeComplete, setStrokeComplete] = useState(false);

  // Trigger smooth exit transition
  const handleExit = () => {
    if (isExiting) return;
    setIsExiting(true);
    setTimeout(() => {
      onComplete();
    }, 700); // Wait for exit animation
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

  // Timed sequence: 
  // 0s: start stroke
  // 2.6s: stroke completes
  // 4.0s: auto-advance to portfolio
  useEffect(() => {
    const strokeTimer = setTimeout(() => {
      setStrokeComplete(true);
    }, 2600);

    const autoExitTimer = setTimeout(() => {
      handleExit();
    }, 4200);

    return () => {
      clearTimeout(strokeTimer);
      clearTimeout(autoExitTimer);
    };
  }, []);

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
          {/* Subtle Apple Ambient Glow in Background */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] pointer-events-none z-0"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(168, 85, 247, 0.18) 0%, rgba(99, 102, 241, 0.09) 35%, rgba(14, 165, 233, 0.04) 55%, transparent 75%)'
            }}
          />

          {/* Top Skip Pill */}
          <div className="absolute top-6 right-6 sm:top-8 sm:right-10 z-20">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleExit();
              }}
              className="px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white/50 hover:text-white text-[11px] font-mono tracking-widest uppercase transition-all duration-300 backdrop-blur-md"
            >
              Skip ↗
            </button>
          </div>

          {/* Center Apple 'Hello' Vector Canvas */}
          <div className="relative z-10 w-full max-w-[720px] px-6 flex flex-col items-center">
            <svg
              viewBox="0 0 780 240"
              fill="none"
              className="w-full h-auto overflow-visible filter drop-shadow-[0_10px_30px_rgba(168,85,247,0.25)]"
            >
              <defs>
                {/* Refined Pearlescent White-to-Lilac Gradient */}
                <linearGradient id="appleHelloStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="30%" stopColor="#F5D0FE" />
                  <stop offset="65%" stopColor="#E9D5FF" />
                  <stop offset="100%" stopColor="#C084FC" />
                </linearGradient>

                {/* Ambient Glow Gradient */}
                <linearGradient id="appleHelloGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
                  <stop offset="40%" stopColor="#C084FC" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#A855F7" stopOpacity="0.4" />
                </linearGradient>

                {/* Subtle Cinematic Horizontal Motion Blur */}
                <filter id="subtleMotionBlur" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2.5 0" result="mblur" />
                  <feMerge>
                    <feMergeNode in="mblur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Layer 1: Ambient Motion Bloom (Soft Light Aura) */}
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
                  pathLength: { duration: 2.5, ease: [0.33, 1, 0.68, 1], delay: 0.1 },
                  opacity: { duration: 0.6, delay: 0.1 }
                }}
                style={{ filter: 'blur(10px)' }}
              />

              {/* Layer 2: Luminescent Core Stroke */}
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
                  pathLength: { duration: 2.5, ease: [0.33, 1, 0.68, 1], delay: 0.1 },
                  opacity: { duration: 0.4, delay: 0.1 }
                }}
                style={{ filter: 'blur(3px)' }}
              />

              {/* Layer 3: Razor-Sharp Foreground Calligraphy Pen Line with Subtle Motion Blur */}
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
                  pathLength: { duration: 2.5, ease: [0.33, 1, 0.68, 1], delay: 0.1 },
                  opacity: { duration: 0.3, delay: 0.1 }
                }}
              />
            </svg>

            {/* Apple Keynote Style Reveal Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{
                opacity: strokeComplete ? 1 : 0,
                y: strokeComplete ? 0 : 14
              }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-2 mt-8 sm:mt-12 text-center"
            >
              <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.35em] text-white/90 font-bold">
                Mayur Repale
              </span>
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.25em] text-white/40 font-medium">
                Full Stack Engineer · Systems Architect
              </span>
            </motion.div>
          </div>

          {/* Minimal Bottom Tap / Click Hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: strokeComplete ? 0.4 : 0 }}
            transition={{ duration: 0.6 }}
            className="absolute bottom-8 sm:bottom-10 text-[10px] sm:text-[11px] font-mono tracking-widest uppercase text-white/40"
          >
            Click or tap anywhere to enter
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
