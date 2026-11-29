import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ProjectCoverVisualProps {
  projectId: string;
  projectNumber: string;
  projectTitle: string;
}

// Architectural flow configuration for each project
interface FlowConfig {
  tag: string;
  steps: string[];
  accentColor: number;
  accentHex: string;
  buildScene: (group: THREE.Group, accentColor: number) => (time: number) => void;
}

export const ProjectCoverVisual: React.FC<ProjectCoverVisualProps> = ({
  projectId,
  projectNumber,
  projectTitle
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // Normalize project ID
  const normalizedId = projectId === 'email-pdf-parser' ? 'email-pdf-automation' : projectId;
  const config = FLOW_CONFIGS[normalizedId] || DEFAULT_FLOW_CONFIG;

  // Active step cyclical highlight
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStepIndex(prev => (prev + 1) % config.steps.length);
    }, 2200);
    return () => clearInterval(interval);
  }, [config.steps.length]);

  // Three.js Scene Lifecycle
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let width = container.clientWidth || 400;
    let height = container.clientHeight || 260;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(0, 1.2, 5.8);

    // 2. WebGL Renderer with Clamped DPR (threejs-performance)
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    // 3. Studio Lighting Rig (threejs-lighting)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(config.accentColor, 2.0);
    rimLight.position.set(-5, -3, -4);
    scene.add(rimLight);

    // 4. Subtle Radial Grid Floor
    const grid = new THREE.GridHelper(10, 16, config.accentColor, 0x27272a);
    grid.position.y = -1.6;
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.18;
    scene.add(grid);

    // 5. Build Project Specific 3D Flow Model
    const modelGroup = new THREE.Group();
    scene.add(modelGroup);
    const updateModel = config.buildScene(modelGroup, config.accentColor);

    // 6. Smooth Mouse Parallax Target Coordinates (threejs-interaction)
    const mouseTarget = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      // Normalized (-0.5 to 0.5)
      mouseTarget.x = ((e.clientX - rect.left) / rect.width - 0.5) * 0.8;
      mouseTarget.y = ((e.clientY - rect.top) / rect.height - 0.5) * 0.5;
    };

    const handlePointerLeave = () => {
      mouseTarget.x = 0;
      mouseTarget.y = 0;
    };

    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerleave', handlePointerLeave);

    // 7. Render Loop with Visibility Caching (threejs-performance)
    let animationFrameId: number;
    let isVisible = true;

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    intersectionObserver.observe(container);

    const render = (time: number) => {
      animationFrameId = requestAnimationFrame(render);
      if (!isVisible) return;

      const seconds = time * 0.001;

      // Mouse Parallax Lerp
      currentMouse.x += (mouseTarget.x - currentMouse.x) * 0.06;
      currentMouse.y += (mouseTarget.y - currentMouse.y) * 0.06;

      modelGroup.rotation.y = currentMouse.x;
      modelGroup.rotation.x = currentMouse.y;

      // Update project 3D procedural animations
      updateModel(seconds);

      renderer.render(scene, camera);
    };

    animationFrameId = requestAnimationFrame(render);

    // 8. Responsive Resize Observer
    const resizeObserver = new ResizeObserver(() => {
      if (!container || !renderer || !camera) return;
      width = container.clientWidth;
      height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
    resizeObserver.observe(container);

    // Teardown & Resource Disposal (threejs-performance & threejs-scene)
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach(m => m.dispose());
          } else if (obj.material) {
            obj.material.dispose();
          }
        } else if (obj instanceof THREE.LineSegments || obj instanceof THREE.Points) {
          obj.geometry?.dispose();
          if (obj.material instanceof THREE.Material) {
            obj.material.dispose();
          }
        }
      });

      renderer.dispose();
    };
  }, [config]);

  return (
    <div 
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="w-full h-full relative overflow-hidden bg-[#09090B] flex flex-col justify-between p-4 sm:p-5 select-none font-mono"
    >
      {/* Background Architectural Ambient Radial Gradient */}
      <div 
        className="absolute inset-0 opacity-25 pointer-events-none transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${config.accentHex}20 0%, transparent 70%)`
        }}
      />

      {/* Top Header Bar: Project Flow Tag & Title */}
      <div className="relative z-10 flex items-center justify-between w-full border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <span 
            className="w-2 h-2 rounded-full animate-pulse" 
            style={{ backgroundColor: config.accentHex }}
          />
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-white/90">
            {projectNumber} // {config.tag}
          </span>
        </div>

        <span className="text-[9px] sm:text-[10px] text-white/40 uppercase tracking-widest hidden sm:inline-block">
          THREE.JS 3D FLOW
        </span>
      </div>

      {/* Three.js Interactive Canvas Viewport */}
      <div className="absolute inset-0 z-0">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Bottom Architectural Flow Pipeline Steps */}
      <div className="relative z-10 w-full pt-2">
        <div className="flex items-center justify-between gap-1 overflow-x-auto no-scrollbar py-1">
          {config.steps.map((step, idx) => {
            const isActive = activeStepIndex === idx;
            return (
              <React.Fragment key={idx}>
                <div 
                  className={`px-2 py-1 rounded-md text-[9px] sm:text-[10px] uppercase tracking-wider font-semibold whitespace-nowrap transition-all duration-300 ${
                    isActive
                      ? 'bg-white/15 text-white border border-white/20 shadow-sm'
                      : 'bg-black/50 text-white/40 border border-white/5'
                  }`}
                  style={isActive ? { borderColor: `${config.accentHex}80`, color: '#ffffff' } : {}}
                >
                  <span className="opacity-50 mr-1">0{idx + 1}</span>
                  <span>{step}</span>
                </div>

                {idx < config.steps.length - 1 && (
                  <span className="text-white/20 text-[10px] shrink-0">→</span>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Hover Hint */}
        <div className="flex items-center justify-between text-[8px] sm:text-[9px] text-white/30 uppercase tracking-widest mt-1.5">
          <span>{projectTitle}</span>
          <span>{isHovered ? 'INTERACTIVE 3D PARALLAX ACTIVE' : 'HOVER TO TILT 3D'}</span>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 3D PROCEDURAL FLOW SCENE BUILDERS FOR ALL 13 PROJECTS
// =========================================================================

// Helper for standard metallic PBR material
const createMat = (color: number, emissive = 0x000000, emissiveInt = 0, metal = 0.85, rough = 0.25) => {
  return new THREE.MeshStandardMaterial({
    color,
    emissive,
    emissiveIntensity: emissiveInt,
    metalness: metal,
    roughness: rough
  });
};

const FLOW_CONFIGS: Record<string, FlowConfig> = {

  // -----------------------------------------------------------------------
  // 01 / RRIMS — INTERVIEW RECRUITMENT FLOW
  // CANDIDATE → SCREENING → NEURAL EVAL → SCORING → DECISION
  // -----------------------------------------------------------------------
  'rrims': {
    tag: 'RECRUITMENT PIPELINE ENGINE',
    steps: ['CANDIDATE', 'SCREENING', 'NEURAL EVAL', 'SCORING', 'DECISION'],
    accentColor: 0x8b5cf6, // Purple
    accentHex: '#8b5cf6',
    buildScene: (group, accent) => {
      // 5 Sequential Nodes along horizontal bus
      const nodeX = [-2.2, -1.1, 0, 1.1, 2.2];

      // Node 1: Candidate Ingestion (Octahedron)
      const n1 = new THREE.Mesh(new THREE.OctahedronGeometry(0.3), createMat(0x3f3f46, accent, 0.4));
      n1.position.x = nodeX[0];
      group.add(n1);

      // Node 2: Screening Ring (Torus)
      const n2 = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.06, 16, 32), createMat(0x6b21a8, accent, 0.8));
      n2.position.x = nodeX[1];
      group.add(n2);

      // Node 3: Neural Core (Icosahedron + wireframe)
      const n3 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.48, 1), createMat(0x2e1065, accent, 1.2));
      const n3Edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(n3.geometry),
        new THREE.LineBasicMaterial({ color: 0xd8b4fe, transparent: true, opacity: 0.8 })
      );
      n3.add(n3Edges);
      n3.position.x = nodeX[2];
      group.add(n3);

      // Node 4: Scoring Matrix Cylinder
      const n4 = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.22, 16), createMat(0x3b0764, accent, 0.6));
      n4.position.x = nodeX[3];
      group.add(n4);

      // Node 5: Final Decision Crystal
      const n5 = new THREE.Mesh(new THREE.OctahedronGeometry(0.35), createMat(0x10b981, 0x10b981, 1.0));
      n5.position.x = nodeX[4];
      group.add(n5);

      // Connecting Flow Conduit Bus
      const busGeo = new THREE.CylinderGeometry(0.02, 0.02, 4.4, 8);
      const busMat = createMat(0x581c87, accent, 0.6);
      const bus = new THREE.Mesh(busGeo, busMat);
      bus.rotation.z = Math.PI / 2;
      group.add(bus);

      // Travelling Signal Packet Sphere
      const packetGeo = new THREE.SphereGeometry(0.08, 16, 16);
      const packetMat = createMat(0xffffff, accent, 2.0);
      const packet = new THREE.Mesh(packetGeo, packetMat);
      group.add(packet);

      return (t) => {
        n1.rotation.y = t * 1.5;
        n2.rotation.x = t * 2.0;
        n3.rotation.y = -t * 1.2;
        n3.rotation.z = t * 0.8;
        n4.rotation.y = t * 1.8;
        n5.rotation.y = t * 2.2;

        // Packet moves smoothly across pipeline
        const cycle = (t * 0.8) % 1;
        packet.position.x = -2.2 + cycle * 4.4;
        packet.position.y = Math.sin(cycle * Math.PI * 4) * 0.12;
      };
    }
  },

  // -----------------------------------------------------------------------
  // 02 / AI VOICE ASSISTANT — SPEECH & AUTOMATION ENGINE
  // AUDIO MIC → FFT SPECTRUM → WHISPER ASR → GROQ LLaMA → TTS STREAM
  // -----------------------------------------------------------------------
  'ai-voice-assistant': {
    tag: 'SPEECH & LLM SYNTHESIS FLOW',
    steps: ['MIC INGEST', 'FFT SPECTRUM', 'WHISPER ASR', 'GROQ LLaMA', 'TTS STREAM'],
    accentColor: 0x06b6d4, // Cyan
    accentHex: '#06b6d4',
    buildScene: (group, accent) => {
      // Central Pulsating Soundwave Core
      const coreGeo = new THREE.SphereGeometry(0.8, 24, 24);
      const coreMat = createMat(0x164e63, accent, 1.4);
      const core = new THREE.Mesh(coreGeo, coreMat);
      group.add(core);

      // Concentric Audio Frequency Rings
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.03, 16, 64), createMat(0x22d3ee, accent, 0.8));
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.03, 16, 64), createMat(0x0891b2, accent, 0.6));
      const ring3 = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.02, 16, 64), createMat(0x155e75, accent, 0.4));
      ring1.rotation.x = Math.PI / 4;
      ring2.rotation.y = Math.PI / 3;
      ring3.rotation.z = Math.PI / 6;
      group.add(ring1, ring2, ring3);

      // Orbiting Speech Node Satellites
      const satelliteGroup = new THREE.Group();
      for (let i = 0; i < 4; i++) {
        const sat = new THREE.Mesh(new THREE.OctahedronGeometry(0.18), createMat(0x22d3ee, accent, 1.0));
        satelliteGroup.add(sat);
      }
      group.add(satelliteGroup);

      return (t) => {
        // Core breathing animation like audio amplitude
        const pulse = Math.sin(t * 5.0) * 0.12 + 1.0;
        core.scale.setScalar(pulse);
        core.rotation.y = t * 0.8;

        ring1.rotation.z = t * 1.2;
        ring2.rotation.x = -t * 0.9;
        ring3.rotation.y = t * 0.7;

        satelliteGroup.children.forEach((sat, idx) => {
          const angle = t * 1.5 + (idx * Math.PI) / 2;
          sat.position.set(Math.cos(angle) * 2.2, Math.sin(angle * 2) * 0.35, Math.sin(angle) * 2.2);
          sat.rotation.y = t * 2;
        });
      };
    }
  },

  // -----------------------------------------------------------------------
  // 03 / EMAIL & PDF AUTOMATION — BACKEND AUTOMATION TOOL
  // INBOX MONITOR → ATTACHMENT → OCR SCAN → RULE ENGINE → DB VAULT
  // -----------------------------------------------------------------------
  'email-pdf-automation': {
    tag: 'OCR & DOCUMENT PARSER FLOW',
    steps: ['INBOX MONITOR', 'ATTACHMENT', 'OCR SCAN', 'RULE ENGINE', 'DB VAULT'],
    accentColor: 0x10b981, // Emerald Green
    accentHex: '#10b981',
    buildScene: (group, accent) => {
      // 3 Floating Document Slabs
      const docGroup = new THREE.Group();
      const docGeo = new THREE.BoxGeometry(1.6, 0.04, 2.2);
      const docMat = createMat(0x1e293b, accent, 0.25, 0.6, 0.4);

      for (let i = 0; i < 3; i++) {
        const doc = new THREE.Mesh(docGeo, docMat);
        doc.position.set((i - 1) * 0.25, (1 - i) * 0.45, (i - 1) * 0.2);
        doc.rotation.x = -0.3;
        doc.rotation.y = 0.35;
        docGroup.add(doc);
      }
      group.add(docGroup);

      // Horizontal Neon Laser Scanning Beam
      const laserGeo = new THREE.BoxGeometry(1.8, 0.02, 0.06);
      const laserMat = createMat(0x34d399, accent, 2.5);
      const laser = new THREE.Mesh(laserGeo, laserMat);
      laser.rotation.x = -0.3;
      laser.rotation.y = 0.35;
      group.add(laser);

      // Bottom Extracted Database Cylinder Vault
      const vaultGeo = new THREE.CylinderGeometry(0.65, 0.65, 0.4, 24);
      const vaultMat = createMat(0x064e3b, accent, 0.8);
      const vault = new THREE.Mesh(vaultGeo, vaultMat);
      vault.position.set(1.5, -1.0, 0);
      group.add(vault);

      return (t) => {
        // Laser sweeps back and forth over document stack
        const sweep = Math.sin(t * 3.0) * 0.85;
        laser.position.z = sweep;
        laser.position.y = 0.2 + sweep * 0.25;

        docGroup.position.y = Math.sin(t * 1.5) * 0.1;
        vault.rotation.y = t * 1.2;
      };
    }
  },

  // -----------------------------------------------------------------------
  // 04 / MULIKA STORE — RESPONSIVE E-COMMERCE ENGINE
  // CATALOG → CART MATRIX → CHECKOUT → RAZORPAY → FULFILLMENT
  // -----------------------------------------------------------------------
  'mulika-store': {
    tag: 'E-COMMERCE TRANSACTION MATRIX',
    steps: ['CATALOG', 'CART MATRIX', 'CHECKOUT', 'RAZORPAY', 'FULFILLMENT'],
    accentColor: 0xf59e0b, // Amber Gold
    accentHex: '#f59e0b',
    buildScene: (group, accent) => {
      // Rotating Transaction Plinth Base
      const baseGeo = new THREE.CylinderGeometry(1.8, 2.0, 0.25, 32);
      const baseMat = createMat(0x27272a, accent, 0.2);
      const base = new THREE.Mesh(baseGeo, baseMat);
      base.position.y = -1.1;
      group.add(base);

      // Floating Isometric Shopping Cubes
      const cubesGroup = new THREE.Group();
      const cubeGeo = new THREE.BoxGeometry(0.45, 0.45, 0.45);
      for (let i = 0; i < 3; i++) {
        const cubeMat = createMat(0x451a03, accent, 0.8);
        const cube = new THREE.Mesh(cubeGeo, cubeMat);
        cubesGroup.add(cube);
      }
      group.add(cubesGroup);

      // Central Golden Payment Disc (Razorpay / Order Token)
      const tokenGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.08, 32);
      const tokenMat = createMat(0xfbbf24, accent, 1.4);
      const token = new THREE.Mesh(tokenGeo, tokenMat);
      token.rotation.x = Math.PI / 2;
      group.add(token);

      // Concentric Cart State Ring
      const cartRingGeo = new THREE.TorusGeometry(1.3, 0.04, 16, 48);
      const cartRingMat = createMat(0xf59e0b, accent, 0.8);
      const cartRing = new THREE.Mesh(cartRingGeo, cartRingMat);
      cartRing.rotation.x = Math.PI / 3;
      group.add(cartRing);

      return (t) => {
        base.rotation.y = -t * 0.4;
        token.rotation.z = t * 1.5;
        cartRing.rotation.z = -t * 1.0;

        cubesGroup.children.forEach((c, idx) => {
          const angle = t * 1.2 + (idx * Math.PI * 2) / 3;
          c.position.set(Math.cos(angle) * 1.4, Math.sin(t * 2.0 + idx) * 0.2 + 0.1, Math.sin(angle) * 1.4);
          c.rotation.x = t + idx;
          c.rotation.y = t * 1.5;
        });
      };
    }
  },

  // -----------------------------------------------------------------------
  // 05 / HIGHNESS PLATFORM — BUSINESS MANAGEMENT PLATFORM
  // INQUIRY → ADMIN CONTROL → INVENTORY SILOS → SUPPLIER WORKFLOW
  // -----------------------------------------------------------------------
  'highness-platform': {
    tag: 'ENTERPRISE BUSINESS PLATFORM',
    steps: ['INQUIRY', 'ADMIN CONTROL', 'INVENTORY SILOS', 'SUPPLIER WORKFLOW'],
    accentColor: 0x3b82f6, // Blue
    accentHex: '#3b82f6',
    buildScene: (group, accent) => {
      // 3x3 Modular Server Grid Core
      const gridGroup = new THREE.Group();
      const blkGeo = new THREE.BoxGeometry(0.42, 0.42, 0.42);
      const blkMat = createMat(0x1e293b, accent, 0.3);

      for (let x = -1; x <= 1; x++) {
        for (let z = -1; z <= 1; z++) {
          const blk = new THREE.Mesh(blkGeo, blkMat);
          blk.position.set(x * 0.65, -0.4, z * 0.65);
          gridGroup.add(blk);
        }
      }
      group.add(gridGroup);

      // Dynamic Inventory Cylinder Silos
      const silosGroup = new THREE.Group();
      const siloGeo = new THREE.CylinderGeometry(0.2, 0.2, 1.2, 16);
      for (let i = 0; i < 3; i++) {
        const siloMat = createMat(0x1d4ed8, accent, 0.9);
        const silo = new THREE.Mesh(siloGeo, siloMat);
        silo.position.set((i - 1) * 0.85, 0.6, 0);
        silosGroup.add(silo);
      }
      group.add(silosGroup);

      // Circling Admin Telemetry Ring
      const adminRing = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.03, 16, 64), createMat(0x60a5fa, accent, 1.2));
      adminRing.rotation.x = Math.PI / 2;
      adminRing.position.y = 0.5;
      group.add(adminRing);

      return (t) => {
        gridGroup.rotation.y = t * 0.5;
        adminRing.rotation.z = -t * 1.2;

        silosGroup.children.forEach((s, idx) => {
          const scaleY = Math.sin(t * 3.0 + idx * 1.5) * 0.35 + 0.85;
          s.scale.y = scaleY;
          s.position.y = scaleY * 0.6;
        });
      };
    }
  },

  // -----------------------------------------------------------------------
  // 06 / STONE RIDGE WELLNESS — WELLNESS BOOKING PLATFORM
  // SERVICE CATALOG → AVAILABILITY SLOT → RESERVATION → NOTIFICATION
  // -----------------------------------------------------------------------
  'stone-ridge-wellness': {
    tag: 'APPOINTMENT SCHEDULING HELIX',
    steps: ['SERVICE CATALOG', 'AVAILABILITY SLOT', 'RESERVATION', 'NOTIFICATION'],
    accentColor: 0x14b8a6, // Teal
    accentHex: '#14b8a6',
    buildScene: (group, accent) => {
      // 3D Double Helix Calendar Structure
      const helixGroup = new THREE.Group();
      const sphereGeo = new THREE.SphereGeometry(0.12, 16, 16);
      const sphereMat = createMat(0x0f766e, accent, 1.0);

      for (let i = 0; i < 14; i++) {
        const angle = i * 0.5;
        const s1 = new THREE.Mesh(sphereGeo, sphereMat);
        s1.position.set(Math.cos(angle) * 1.3, (i - 7) * 0.18, Math.sin(angle) * 1.3);
        helixGroup.add(s1);

        const s2 = new THREE.Mesh(sphereGeo, sphereMat);
        s2.position.set(Math.cos(angle + Math.PI) * 1.3, (i - 7) * 0.18, Math.sin(angle + Math.PI) * 1.3);
        helixGroup.add(s2);
      }
      group.add(helixGroup);

      // Central Clockwork Mechanism Disc
      const dialGeo = new THREE.CylinderGeometry(0.7, 0.7, 0.08, 32);
      const dialMat = createMat(0x134e4a, accent, 0.5);
      const dial = new THREE.Mesh(dialGeo, dialMat);
      dial.rotation.x = Math.PI / 2;
      group.add(dial);

      // Rotating Clock Needle Hand
      const needleGeo = new THREE.BoxGeometry(0.04, 0.5, 0.02);
      const needleMat = createMat(0x2dd4bf, accent, 2.0);
      const needle = new THREE.Mesh(needleGeo, needleMat);
      needle.position.set(0, 0.25, 0.06);
      dial.add(needle);

      return (t) => {
        helixGroup.rotation.y = t * 0.6;
        dial.rotation.z = -t * 1.5;
      };
    }
  },

  // -----------------------------------------------------------------------
  // 07 / MIPL STORE LOCATOR — OFFICIAL WORDPRESS PLUGIN
  // USER LOCATION → RADIUS QUERY → STOCKIST FILTER → GEO BOUNDARY
  // -----------------------------------------------------------------------
  'mipl-store-locator': {
    tag: 'GEOSPATIAL RADIUS LOCATOR',
    steps: ['USER LOCATION', 'RADIUS QUERY', 'STOCKIST FILTER', 'GEO BOUNDARY'],
    accentColor: 0xef4444, // Red
    accentHex: '#ef4444',
    buildScene: (group, accent) => {
      // Coordinate Wireframe Globe
      const globeGeo = new THREE.SphereGeometry(1.3, 16, 12);
      const globeMat = new THREE.MeshBasicMaterial({
        color: 0x7f1d1d,
        wireframe: true,
        transparent: true,
        opacity: 0.4
      });
      const globe = new THREE.Mesh(globeGeo, globeMat);
      group.add(globe);

      // Inverted GPS Map Pin Cones
      const pinsGroup = new THREE.Group();
      const pinGeo = new THREE.ConeGeometry(0.18, 0.5, 16);
      const pinMat = createMat(0xf87171, accent, 1.8);

      const pinCoords = [
        [0.8, 0.6, 0.9],
        [-0.9, 0.4, 0.8],
        [0.3, -0.7, 1.0]
      ];

      pinCoords.forEach(pos => {
        const pin = new THREE.Mesh(pinGeo, pinMat);
        pin.position.set(pos[0], pos[1], pos[2]);
        pin.rotation.x = Math.PI; // Invert to point down
        pinsGroup.add(pin);
      });
      group.add(pinsGroup);

      // 360 Degree Scanning Radar Beam
      const radarGeo = new THREE.RingGeometry(0.1, 1.8, 32);
      const radarMat = new THREE.MeshBasicMaterial({
        color: accent,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.25
      });
      const radar = new THREE.Mesh(radarGeo, radarMat);
      radar.rotation.x = Math.PI / 2;
      group.add(radar);

      return (t) => {
        globe.rotation.y = t * 0.4;
        radar.rotation.z = t * 2.0;

        pinsGroup.children.forEach((p, idx) => {
          p.position.y += Math.sin(t * 4.0 + idx) * 0.003;
        });
      };
    }
  },

  // -----------------------------------------------------------------------
  // 08 / AU SKINCARE WEBSITE — BRAND PLATFORM & SEO ENGINE
  // BRAND ASSETS → SCHEMA DATA → CORE WEB VITALS → SEARCH INDEX
  // -----------------------------------------------------------------------
  'au-skincare': {
    tag: 'BRAND PLATFORM & SEO ENGINE',
    steps: ['BRAND ASSETS', 'SCHEMA DATA', 'CORE WEB VITALS', 'SEARCH INDEX'],
    accentColor: 0xeab308, // Gold
    accentHex: '#eab308',
    buildScene: (group, accent) => {
      // Luxury Faceted Cosmetic Prism (Icosahedron)
      const prismGeo = new THREE.IcosahedronGeometry(1.0, 0);
      const prismMat = createMat(0x713f12, accent, 0.6, 0.95, 0.15);
      const prism = new THREE.Mesh(prismGeo, prismMat);
      group.add(prism);

      // Ascending SEO Growth Particle Helix
      const particleCount = 40;
      const partGeo = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        const angle = i * 0.4;
        positions[i * 3] = Math.cos(angle) * 1.5;
        positions[i * 3 + 1] = (i / particleCount) * 2.4 - 1.2;
        positions[i * 3 + 2] = Math.sin(angle) * 1.5;
      }
      partGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const partMat = new THREE.PointsMaterial({ color: 0xfde047, size: 0.08, transparent: true, opacity: 0.8 });
      const points = new THREE.Points(partGeo, partMat);
      group.add(points);

      // Performance Score 100% Shield Ring
      const ringGeo = new THREE.TorusGeometry(1.7, 0.03, 16, 64);
      const ringMat = createMat(0xfacc15, accent, 1.2);
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 3;
      group.add(ring);

      return (t) => {
        prism.rotation.y = t * 0.6;
        prism.rotation.x = t * 0.4;
        points.rotation.y = -t * 1.0;
        ring.rotation.z = t * 0.8;
      };
    }
  },

  // -----------------------------------------------------------------------
  // 09 / PDF SECURITY REDACTOR — SECURITY & COMPLIANCE TOOL
  // DOC INGEST → PII SCAN → REGEX MASKING → CRYPTOGRAPHIC AUDIT
  // -----------------------------------------------------------------------
  'pdf-security-redactor': {
    tag: 'PII REDACTION & AUDIT SHIELD',
    steps: ['DOC INGEST', 'PII SCAN', 'REGEX MASKING', 'CRYPTOGRAPHIC AUDIT'],
    accentColor: 0xd946ef, // Fuchsia
    accentHex: '#d946ef',
    buildScene: (group, accent) => {
      // Reinforced Titanium Document Shield Plate
      const plateGeo = new THREE.BoxGeometry(1.6, 2.2, 0.06);
      const plateMat = createMat(0x18181b, accent, 0.2);
      const plate = new THREE.Mesh(plateGeo, plateMat);
      group.add(plate);

      // Black Redaction Masking Strips
      const stripGroup = new THREE.Group();
      const stripGeo = new THREE.BoxGeometry(1.2, 0.14, 0.08);
      const stripMat = createMat(0x000000, 0xd946ef, 0.4);
      for (let i = 0; i < 4; i++) {
        const strip = new THREE.Mesh(stripGeo, stripMat);
        strip.position.set(0, (i - 1.5) * 0.45, 0.02);
        stripGroup.add(strip);
      }
      group.add(stripGroup);

      // Concentric Zero-Trust Padlock Rings
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.04, 16, 48), createMat(0xc026d3, accent, 1.2));
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.04, 16, 48), createMat(0x86198f, accent, 0.8));
      ring1.rotation.y = Math.PI / 4;
      ring2.rotation.x = Math.PI / 3;
      group.add(ring1, ring2);

      return (t) => {
        plate.rotation.y = Math.sin(t * 1.2) * 0.25;
        ring1.rotation.z = t * 1.4;
        ring2.rotation.y = -t * 1.1;
      };
    }
  },

  // -----------------------------------------------------------------------
  // 10 / PDF MERGER & SPLITTER UTILITY — DESKTOP UTILITY APP
  // PDF BUNDLE → SPLIT ENGINE → REGEX RENAMING → ASSEMBLED UNITS
  // -----------------------------------------------------------------------
  'pdf-merger-splitter': {
    tag: 'BATCH DOCUMENT SPLITTER',
    steps: ['PDF BUNDLE', 'SPLIT ENGINE', 'REGEX RENAMING', 'ASSEMBLED UNITS'],
    accentColor: 0x6366f1, // Indigo
    accentHex: '#6366f1',
    buildScene: (group, accent) => {
      // 5 Fan-Like Floating Pages Expanding Along Curved Path
      const pagesGroup = new THREE.Group();
      const pageGeo = new THREE.BoxGeometry(0.02, 1.8, 1.2);
      const pageMat = createMat(0x1e1b4b, accent, 0.4);

      for (let i = 0; i < 5; i++) {
        const page = new THREE.Mesh(pageGeo, pageMat);
        pagesGroup.add(page);
      }
      group.add(pagesGroup);

      // Collation Rail Guides
      const railGeo = new THREE.CylinderGeometry(0.02, 0.02, 3.2, 8);
      const railMat = createMat(0x4338ca, accent, 1.0);
      const rail = new THREE.Mesh(railGeo, railMat);
      rail.rotation.z = Math.PI / 2;
      rail.position.y = -1.1;
      group.add(rail);

      return (t) => {
        // Pages fan out and collapse cyclically
        const spread = (Math.sin(t * 2.0) + 1.0) * 0.4 + 0.1;
        pagesGroup.children.forEach((p, idx) => {
          const offset = (idx - 2) * spread;
          p.position.x = offset;
          p.rotation.y = offset * 0.35;
        });
      };
    }
  },

  // -----------------------------------------------------------------------
  // 11 / SCORECARD DASHBOARD — PERFORMANCE METRICS ENGINE
  // RAW LOGS → AGGREGATION → RANKING ALGO → ANALYTIC GAUGES
  // -----------------------------------------------------------------------
  'scorecard-dashboard': {
    tag: 'REAL-TIME ANALYTICS MATRIX',
    steps: ['RAW LOGS', 'AGGREGATION', 'RANKING ALGO', 'ANALYTIC GAUGES'],
    accentColor: 0x0ea5e9, // Sky Blue
    accentHex: '#0ea5e9',
    buildScene: (group, accent) => {
      // 3D Circular Progress Arc Tachometer
      const arcGeo = new THREE.TorusGeometry(1.4, 0.06, 16, 48, Math.PI * 1.3);
      const arcMat = createMat(0x0284c7, accent, 1.2);
      const arc = new THREE.Mesh(arcGeo, arcMat);
      arc.rotation.z = -Math.PI * 0.65;
      group.add(arc);

      // Dynamic Needle Indicator
      const needleGeo = new THREE.CylinderGeometry(0.02, 0.05, 1.2, 8);
      const needleMat = createMat(0x38bdf8, accent, 2.0);
      const needle = new THREE.Mesh(needleGeo, needleMat);
      needle.position.y = 0.6;
      const needlePivot = new THREE.Group();
      needlePivot.add(needle);
      group.add(needlePivot);

      // 4 Cylindrical Metric Bars
      const barsGroup = new THREE.Group();
      const barGeo = new THREE.CylinderGeometry(0.18, 0.18, 1.0, 16);
      for (let i = 0; i < 4; i++) {
        const barMat = createMat(0x0369a1, accent, 0.7);
        const bar = new THREE.Mesh(barGeo, barMat);
        bar.position.set((i - 1.5) * 0.65, -0.6, 0);
        barsGroup.add(bar);
      }
      group.add(barsGroup);

      return (t) => {
        // Needle sweeps like performance dial
        needlePivot.rotation.z = Math.sin(t * 2.5) * 1.1;

        barsGroup.children.forEach((b, idx) => {
          const scaleY = Math.sin(t * 3.0 + idx) * 0.35 + 0.8;
          b.scale.y = scaleY;
          b.position.y = -0.6 + (scaleY * 0.5);
        });
      };
    }
  },

  // -----------------------------------------------------------------------
  // 12 / E-COMMERCE STORE ENGINE — TRANSACTIONAL STOREFRONT
  // CART CHECKOUT → GATEWAY HANDSHAKE → LEDGER SYNC → STOCK UPDATE
  // -----------------------------------------------------------------------
  'ecommerce-store-engine': {
    tag: 'PAYMENT GATEWAY & LEDGER FLOW',
    steps: ['CART CHECKOUT', 'GATEWAY HANDSHAKE', 'LEDGER SYNC', 'STOCK UPDATE'],
    accentColor: 0x10b981, // Emerald
    accentHex: '#10b981',
    buildScene: (group, accent) => {
      // 2 Interlocking Mechanical Gears
      const gearGeo1 = new THREE.CylinderGeometry(0.85, 0.85, 0.15, 12);
      const gearMat = createMat(0x064e3b, accent, 0.8);
      const g1 = new THREE.Mesh(gearGeo1, gearMat);
      g1.position.set(-0.7, 0, 0);
      g1.rotation.x = Math.PI / 2;

      const g2 = new THREE.Mesh(gearGeo1, gearMat);
      g2.position.set(0.7, 0, 0);
      g2.rotation.x = Math.PI / 2;
      group.add(g1, g2);

      // Central Transaction Token Coin
      const coinGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.08, 32);
      const coinMat = createMat(0x34d399, accent, 1.8);
      const coin = new THREE.Mesh(coinGeo, coinMat);
      coin.position.y = 0.8;
      group.add(coin);

      return (t) => {
        g1.rotation.z = t * 1.5;
        g2.rotation.z = -t * 1.5;
        coin.rotation.y = t * 2.0;
        coin.position.y = 0.8 + Math.sin(t * 3.0) * 0.1;
      };
    }
  },

  // -----------------------------------------------------------------------
  // 13 / WEATHER DASHBOARD — REAL-TIME WEATHER ENGINE
  // OPENWEATHER API → TELEMETRY PARSE → CLOUD LAYER → FORECAST
  // -----------------------------------------------------------------------
  'weather-dashboard': {
    tag: 'METEOROLOGICAL TELEMETRY FLOW',
    steps: ['OPENWEATHER API', 'TELEMETRY PARSE', 'CLOUD LAYER', 'FORECAST'],
    accentColor: 0x38bdf8, // Sky Blue
    accentHex: '#38bdf8',
    buildScene: (group, accent) => {
      // Earth Planetary Sphere with Meridian Wireframe
      const earthGeo = new THREE.SphereGeometry(1.2, 24, 24);
      const earthMat = createMat(0x0c4a6e, accent, 0.3);
      const earth = new THREE.Mesh(earthGeo, earthMat);
      group.add(earth);

      const wireGeo = new THREE.SphereGeometry(1.21, 16, 12);
      const wireMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.35 });
      const wire = new THREE.Mesh(wireGeo, wireMat);
      earth.add(wire);

      // Outer Cloud Swarm Particles
      const particleCount = 70;
      const cloudGeo = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        const u = Math.random();
        const v = Math.random();
        const theta = u * 2.0 * Math.PI;
        const phi = Math.acos(2.0 * v - 1.0);
        const r = 1.4 + Math.random() * 0.2;
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = r * Math.cos(phi);
      }
      cloudGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const cloudMat = new THREE.PointsMaterial({ color: 0xe0f2fe, size: 0.06, transparent: true, opacity: 0.7 });
      const clouds = new THREE.Points(cloudGeo, cloudMat);
      group.add(clouds);

      // Orbiting Weather Satellite
      const sat = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.1, 0.1), createMat(0x7dd3fc, accent, 1.5));
      group.add(sat);

      return (t) => {
        earth.rotation.y = t * 0.4;
        clouds.rotation.y = t * 0.6;

        const satAngle = t * 1.2;
        sat.position.set(Math.cos(satAngle) * 1.8, Math.sin(satAngle) * 0.5, Math.sin(satAngle) * 1.8);
        sat.rotation.y = satAngle + Math.PI / 2;
      };
    }
  }
};

// Default Fallback Flow Config for any untyped projects
const DEFAULT_FLOW_CONFIG: FlowConfig = {
  tag: 'SYSTEM ARCHITECTURE ENGINE',
  steps: ['INGESTION', 'PROCESSING', 'VALIDATION', 'DEPLOYMENT'],
  accentColor: 0x8b5cf6,
  accentHex: '#8b5cf6',
  buildScene: (group, accent) => {
    const geo = new THREE.IcosahedronGeometry(1.0, 1);
    const mat = createMat(0x1e1b4b, accent, 0.8);
    const mesh = new THREE.Mesh(geo, mat);
    group.add(mesh);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.04, 16, 64), createMat(0x8b5cf6, accent, 1.0));
    ring.rotation.x = Math.PI / 3;
    group.add(ring);

    return (t) => {
      mesh.rotation.y = t * 0.8;
      mesh.rotation.x = t * 0.5;
      ring.rotation.z = -t * 1.2;
    };
  }
};
