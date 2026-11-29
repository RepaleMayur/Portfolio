import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useScroll } from 'framer-motion';

interface Chapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  specBadge: string;
  range: [number, number]; // [startFraction, endFraction]
}

const CHAPTERS: Chapter[] = [
  {
    id: 'core',
    number: '01',
    title: 'DISTRIBUTED ARCHITECTURE',
    subtitle: 'ENGINEERED FOR UNCOMPROMISING UPTIME',
    description: 'High-throughput backend microservices architected to process asynchronous payloads with zero data loss.',
    specBadge: 'PYTHON 3.12 · FASTAPI · REDIS',
    range: [0.0, 0.28],
  },
  {
    id: 'exploded',
    number: '02',
    title: 'EXPLODED SYSTEM STACK',
    subtitle: 'DECOUPLED THREE-TIER PIPELINE',
    description: 'Separation of concerns across reactive frontend interfaces, async compute engines, and resilient persistence.',
    specBadge: 'REACT 19 · ASYNC WORKERS · MYSQL 8',
    range: [0.28, 0.58],
  },
  {
    id: 'conduit',
    number: '03',
    title: 'HIGH-FREQUENCY CONDUITS',
    subtitle: 'SUB-MILLISEC TELEMETRY BUS',
    description: 'Bi-directional WebSocket event channels and pipelined Redis caching delivering real-time responses under 15ms.',
    specBadge: 'LATENCY < 15MS · 0.8MS CACHE HIT',
    range: [0.58, 0.85],
  },
  {
    id: 'production',
    number: '04',
    title: 'PRODUCTION SHIPPED',
    subtitle: '4+ YEARS PRODUCTION TRACK RECORD',
    description: 'From architecture design to containerized Docker orchestrations shipped across enterprise systems.',
    specBadge: 'DOCKER · AWS CLOUD · RESTful APIs',
    range: [0.85, 1.0],
  },
];

export const ScrollFilmHero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);

  // Framer motion scroll tracking across 380vh scroll track
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Track progress and update chapter state
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      setScrollProgress(latest);
      const chIdx = CHAPTERS.findIndex(
        (ch) => latest >= ch.range[0] && latest <= ch.range[1]
      );
      if (chIdx !== -1) {
        setActiveChapterIndex(chIdx);
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  // Smooth Canvas 60fps Hardware Rendering Engine
  const renderCanvas = useCallback(
    (progress: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { alpha: true });
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const centerX = width * 0.5;
      const centerY = height * 0.48;
      const isMobile = width < 768;
      const baseScale = isMobile ? Math.min(width / 420, 1) : 1;

      // Isometric projection helper
      const projectIso = (x: number, y: number, z: number) => {
        const isoAngle = Math.PI / 6; // 30 degrees
        const px = (x - y) * Math.cos(isoAngle);
        const py = (x + y) * Math.sin(isoAngle) - z;
        return { x: centerX + px * baseScale, y: centerY + py * baseScale };
      };

      // Draw subtle background ambient depth grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 1;
      const gridSize = 40 * baseScale;
      for (let x = -width * 0.4; x <= width * 0.4; x += gridSize) {
        const p1 = projectIso(x, -width * 0.3, 0);
        const p2 = projectIso(x, width * 0.3, 0);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }

      // Explosion / separation distance driven by scroll progress
      // Progress 0.0 -> layers stacked (0 separation)
      // Progress 0.3-0.8 -> layers explode vertically apart
      // Progress 0.8-1.0 -> settle into locked architecture
      let separation = 0;
      if (progress < 0.25) {
        separation = (progress / 0.25) * 45;
      } else if (progress < 0.75) {
        separation = 45 + ((progress - 0.25) / 0.5) * 75;
      } else {
        separation = 120 - ((progress - 0.75) / 0.25) * 35;
      }

      // 3 Architectural Layers:
      // 1. Foundation: Data & Storage Plane (Postgres / Redis)
      // 2. Middle: Asynchronous Microservice Mesh (FastAPI / Python)
      // 3. Top: Reactive Telemetry & Client Plane (React / WebSocket)
      const layers = [
        {
          name: 'LAYER 01 // PERSISTENT DATA FOUNDATION',
          sub: 'POSTGRESQL 16 · REDIS IN-MEMORY CACHE · MYSQL 8',
          z: -separation,
          color: '#10B981', // Emerald
          glowRgba: 'rgba(16, 185, 129, 0.12)',
          strokeRgba: 'rgba(16, 185, 129, 0.45)',
          nodeCount: 4,
        },
        {
          name: 'LAYER 02 // ASYNCHRONOUS COMPUTE MESH',
          sub: 'FASTAPI · DOCKER ORCHESTRATION · PYDANTIC ENGINE',
          z: 0,
          color: '#8B5CF6', // Purple Accent
          glowRgba: 'rgba(139, 92, 246, 0.14)',
          strokeRgba: 'rgba(168, 85, 247, 0.6)',
          nodeCount: 6,
        },
        {
          name: 'LAYER 03 // REACTIVE TELEMETRY PLANE',
          sub: 'REACT 19 · TYPESCRIPT · WEBSOCKET LIVE STREAMS',
          z: separation,
          color: '#38BDF8', // Sky Blue
          glowRgba: 'rgba(56, 189, 248, 0.12)',
          strokeRgba: 'rgba(56, 189, 248, 0.5)',
          nodeCount: 5,
        },
      ];

      // Draw Vertical Data Bus Conduits connecting the layers
      const busCorners = [
        { x: -140, y: -90 },
        { x: 140, y: -90 },
        { x: 140, y: 90 },
        { x: -140, y: 90 },
        { x: 0, y: 0 },
      ];

      busCorners.forEach((pt, bIdx) => {
        const topPt = projectIso(pt.x, pt.y, separation);
        const btmPt = projectIso(pt.x, pt.y, -separation);

        // Conduits line
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 1;
        ctx.moveTo(btmPt.x, btmPt.y);
        ctx.lineTo(topPt.x, topPt.y);
        ctx.stroke();

        // Animated Signal Pulses traveling along vertical conduits
        const pulseCycle = (progress * 8 + bIdx * 0.25) % 1;
        const pulseZ = -separation + pulseCycle * (separation * 2);
        const pulsePos = projectIso(pt.x, pt.y, pulseZ);

        ctx.beginPath();
        ctx.arc(pulsePos.x, pulsePos.y, 2.5 * baseScale, 0, Math.PI * 2);
        ctx.fillStyle = bIdx % 2 === 0 ? '#C084FC' : '#38BDF8';
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Draw each isometric plane
      layers.forEach((layer) => {
        const halfW = 160;
        const halfH = 105;

        // Plane polygon corners
        const c1 = projectIso(-halfW, -halfH, layer.z);
        const c2 = projectIso(halfW, -halfH, layer.z);
        const c3 = projectIso(halfW, halfH, layer.z);
        const c4 = projectIso(-halfW, halfH, layer.z);

        // Fill glass plane
        ctx.beginPath();
        ctx.moveTo(c1.x, c1.y);
        ctx.lineTo(c2.x, c2.y);
        ctx.lineTo(c3.x, c3.y);
        ctx.lineTo(c4.x, c4.y);
        ctx.closePath();

        ctx.fillStyle = '#0E1017';
        ctx.fill();

        ctx.fillStyle = layer.glowRgba;
        ctx.fill();

        // Border stroke with glow
        ctx.strokeStyle = layer.strokeRgba;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Inner circuitry lines
        const inner1 = projectIso(-halfW * 0.7, -halfH * 0.6, layer.z);
        const inner2 = projectIso(halfW * 0.7, -halfH * 0.6, layer.z);
        const inner3 = projectIso(halfW * 0.7, halfH * 0.6, layer.z);
        const inner4 = projectIso(-halfW * 0.7, halfH * 0.6, layer.z);

        ctx.beginPath();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
        ctx.lineWidth = 1;
        ctx.moveTo(inner1.x, inner1.y);
        ctx.lineTo(inner2.x, inner2.y);
        ctx.lineTo(inner3.x, inner3.y);
        ctx.lineTo(inner4.x, inner4.y);
        ctx.closePath();
        ctx.stroke();

        // Micro-controller chips / nodes on the plane
        for (let i = 0; i < layer.nodeCount; i++) {
          const nx = -halfW * 0.5 + (i / (layer.nodeCount - 1 || 1)) * (halfW * 1.0);
          const ny = 0;
          const nodePos = projectIso(nx, ny, layer.z);

          ctx.beginPath();
          ctx.arc(nodePos.x, nodePos.y, 3 * baseScale, 0, Math.PI * 2);
          ctx.fillStyle = layer.color;
          ctx.fill();

          // Pulse ring around nodes
          ctx.beginPath();
          ctx.arc(nodePos.x, nodePos.y, 6 * baseScale, 0, Math.PI * 2);
          ctx.strokeStyle = layer.strokeRgba;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }

        // Layer floating monospace metadata tag
        const tagPos = projectIso(halfW + 15, 0, layer.z);
        ctx.font = `600 ${Math.max(9, 10 * baseScale)}px "JetBrains Mono", monospace`;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.fillText(layer.name, tagPos.x + 8, tagPos.y);

        ctx.font = `400 ${Math.max(8, 9 * baseScale)}px "JetBrains Mono", monospace`;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.fillText(layer.sub, tagPos.x + 8, tagPos.y + 13);
      });

      ctx.restore();
    },
    []
  );

  // Animation frame loop syncing render to scroll progress
  useEffect(() => {
    let animId: number;
    const tick = () => {
      renderCanvas(scrollProgress);
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [renderCanvas, scrollProgress]);

  // Handle window resizing
  useEffect(() => {
    const handleResize = () => {
      renderCanvas(scrollProgress);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [renderCanvas, scrollProgress]);

  const activeChapter = CHAPTERS[activeChapterIndex] || CHAPTERS[0];

  return (
    <div ref={containerRef} className="relative w-full h-[380vh] bg-[#09090B]">
      {/* Sticky Pinned Viewport Container */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden select-none">
        
        {/* Background Ambient Radial Glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] pointer-events-none z-0 opacity-60"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(147, 51, 234, 0.18) 0%, rgba(56, 189, 248, 0.08) 40%, transparent 70%)',
          }}
        />

        {/* Top Floating Editorial Meta Row */}
        <div className="relative z-20 w-full flex justify-between items-center px-6 sm:px-12 pt-20 sm:pt-24 pointer-events-none">
          <div className="flex items-center gap-2.5 font-mono text-[10px] sm:text-xs tracking-widest text-white/70 font-semibold uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
            <span>FULL STACK ENGINEER · SYSTEMS ARCHITECT</span>
          </div>

          <div className="font-mono text-[10px] sm:text-xs tracking-widest text-white/50 uppercase">
            PUNE, INDIA · 4+ YEARS EXP
          </div>
        </div>

        {/* Center Stage: Interactive 60fps Canvas Architecture Film */}
        <div className="absolute inset-0 z-10 w-full h-full flex items-center justify-center pointer-events-none">
          <canvas
            ref={canvasRef}
            className="w-full h-full object-contain pointer-events-auto"
            style={{ width: '100%', height: '100%' }}
          />
        </div>

        {/* Left Side: Dynamic Chapter Narrative Overlay (Apple AirPods Style) */}
        <div className="relative z-20 w-full max-w-xl px-6 sm:px-12 my-auto pointer-events-none">
          <motion.div
            key={activeChapter.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="flex flex-col space-y-3"
          >
            {/* Chapter Identification Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 w-fit">
              <span className="font-mono text-[10px] text-purple-400 font-bold tracking-widest">
                CHAPTER {activeChapter.number}
              </span>
              <span className="text-white/20 text-[10px]">•</span>
              <span className="font-mono text-[9px] text-white/50 uppercase tracking-widest">
                {activeChapter.specBadge}
              </span>
            </div>

            {/* Huge Display Headline */}
            <h2 className="font-black text-3xl sm:text-5xl md:text-6xl text-white tracking-tighter uppercase leading-[0.92]">
              {activeChapter.title}
            </h2>

            {/* Subtitle */}
            <p className="font-mono text-[11px] sm:text-xs text-purple-300 font-semibold uppercase tracking-wider">
              {activeChapter.subtitle}
            </p>

            {/* Narrative Explanation */}
            <p className="font-sans text-xs sm:text-sm text-white/70 max-w-md leading-relaxed font-light">
              {activeChapter.description}
            </p>
          </motion.div>
        </div>

        {/* Bottom Floating Bar: Interactive Scrubber & Timeline Progress */}
        <div className="relative z-20 w-full px-6 sm:px-12 pb-8 sm:pb-10 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 pointer-events-none">
          
          {/* Chapter Step Ticks (Clickable on Desktop) */}
          <div className="flex items-center gap-1.5 sm:gap-3 pointer-events-auto">
            {CHAPTERS.map((ch, idx) => (
              <button
                key={ch.id}
                onClick={() => {
                  const targetScroll =
                    (containerRef.current?.offsetTop || 0) +
                    (ch.range[0] + 0.05) *
                      ((containerRef.current?.offsetHeight || 0) - window.innerHeight);
                  window.scrollTo({ top: targetScroll, behavior: 'smooth' });
                }}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-all cursor-pointer font-mono text-[9px] sm:text-[10px] tracking-wider uppercase ${
                  idx === activeChapterIndex
                    ? 'border-purple-500/60 bg-purple-950/40 text-purple-200'
                    : 'border-white/10 bg-white/[0.02] text-white/40 hover:text-white/70'
                }`}
              >
                <span>{ch.number}</span>
                <span className="hidden md:inline">{ch.id}</span>
              </button>
            ))}
          </div>

          {/* Real-time Scroll Percentage & Scrub Notice */}
          <div className="flex items-center gap-3 font-mono text-[10px] sm:text-xs text-white/40 uppercase tracking-widest pointer-events-auto">
            <span className="w-16 sm:w-24 h-1 bg-white/10 rounded-full overflow-hidden">
              <span
                className="block h-full bg-gradient-to-r from-purple-500 to-sky-400 transition-all duration-75"
                style={{ width: `${Math.round(scrollProgress * 100)}%` }}
              />
            </span>
            <span>SCRUB {Math.round(scrollProgress * 100)}%</span>
            <span className="text-white/20">|</span>
            <span className="animate-pulse text-purple-400">SCROLL ↓</span>
          </div>

        </div>

      </div>
    </div>
  );
};
