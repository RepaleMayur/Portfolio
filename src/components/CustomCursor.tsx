import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(() => 
    typeof window !== 'undefined' && ('ontouchstart' in window || window.innerWidth < 768)
  );

  useEffect(() => {
    // If mobile device, do not attach global mouse listeners
    if (typeof window !== 'undefined' && ('ontouchstart' in window || window.innerWidth < 768)) {
      setIsTouchDevice(true);
      return;
    }

    const checkIsTouch = () => {
      if ('ontouchstart' in window || window.innerWidth < 768) {
        setIsTouchDevice(true);
      } else {
        setIsTouchDevice(false);
      }
    };

    checkIsTouch();
    window.addEventListener('resize', checkIsTouch);

    const updateMousePosition = (e: MouseEvent) => {
      if (window.innerWidth < 768) return;
      setPosition({ x: e.clientX, y: e.clientY });

      // Detect hover target attributes or standard interactive elements
      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest('[data-cursor]') as HTMLElement | null;
      const linkTarget = target?.closest('a, button, [role="button"]') as HTMLElement | null;

      if (cursorTarget) {
        const text = cursorTarget.getAttribute('data-cursor') || '';
        setCursorText(text);
        setIsHovered(true);
      } else if (linkTarget) {
        setCursorText('');
        setIsHovered(true);
      } else {
        setCursorText('');
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition, { passive: true });
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('resize', checkIsTouch);
    };
  }, []);

  if (isTouchDevice) return null;

  return (
    <motion.div
      layout
      className="fixed top-0 left-0 pointer-events-none z-[999999] rounded-full flex items-center justify-center font-mono text-[10px] font-bold uppercase tracking-widest whitespace-nowrap -translate-x-1/2 -translate-y-1/2 shadow-2xl select-none"
      style={{
        left: position.x,
        top: position.y,
      }}
      animate={{
        backgroundColor: isHovered 
          ? (cursorText ? '#FFFFFF' : 'rgba(255, 255, 255, 0.25)') 
          : 'rgba(255, 255, 255, 0.9)',
        border: isHovered && !cursorText ? '1px solid rgba(255, 255, 255, 0.6)' : 'none',
        color: '#09090B',
        width: cursorText ? 'auto' : (isHovered ? 28 : 10),
        height: isHovered ? (cursorText ? 32 : 28) : 10,
        paddingLeft: cursorText ? 16 : 0,
        paddingRight: cursorText ? 16 : 0,
        boxShadow: isHovered ? '0 8px 24px rgba(0,0,0,0.3)' : '0 0 8px rgba(255,255,255,0.4)',
      }}
      transition={{
        type: 'spring',
        stiffness: 400,
        damping: 30,
        mass: 0.6,
      }}
    >
      <AnimatePresence mode="wait">
        {isHovered && cursorText && (
          <motion.span
            key={cursorText}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.15 }}
            className="flex items-center gap-1.5 leading-none text-black"
          >
            {cursorText}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
