import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ProjectCoverVisualProps {
  projectId: string;
  projectNumber: string;
  projectTitle: string;
}

interface ProjectArchitectureSpec {
  unitCode: string;
  systemType: string;
  primaryChip: string;
  flowSteps: string[];
  moduleLayout: {
    name: string;
    type: 'core' | 'memory' | 'coprocessor' | 'io' | 'vault';
    pos: [number, number]; // [x, z] on PCB plane
    size: [number, number, number]; // [width, height, depth]
  }[];
  tracePaths: [number, number][][]; // Orthogonal traces between modules
}

export const ProjectCoverVisual: React.FC<ProjectCoverVisualProps> = ({
  projectId,
  projectNumber,
  projectTitle
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeStep, setActiveStep] = useState<number>(0);

  const normalizedId = projectId === 'email-pdf-parser' ? 'email-pdf-automation' : projectId;
  const spec = PROJECT_SPECS[normalizedId] || DEFAULT_SPEC;

  // Step ticker
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep(prev => (prev + 1) % spec.flowSteps.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [spec.flowSteps.length]);

  // Three.js Scene Lifecycle
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let width = container.clientWidth || 400;
    let height = container.clientHeight || 260;

    // 1. Scene & Camera Setup (Isometric 3D Perspective)
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
    camera.position.set(0, 4.2, 5.2);
    camera.lookAt(0, -0.1, 0);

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
    renderer.toneMappingExposure = 1.65; // High visibility exposure

    // 3. Precision Industrial Studio Lighting (threejs-lighting)
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x475569, 2.4);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe2e8f0, 2.2);
    fillLight.position.set(-6, 4, 4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xa5b4fc, 1.8);
    rimLight.position.set(0, 5, -6);
    scene.add(rimLight);

    // 4. Physical 3D Architecture Board Assembly
    const boardGroup = new THREE.Group();
    scene.add(boardGroup);

    // 4.A Slate-Titanium Substrate PCB Plate (High Contrast)
    const substrateGeo = new THREE.BoxGeometry(4.2, 0.08, 2.6);
    const substrateMat = new THREE.MeshStandardMaterial({
      color: 0x334155, // Slate 700 - clearly visible surface
      metalness: 0.65,
      roughness: 0.35
    });
    const substrate = new THREE.Mesh(substrateGeo, substrateMat);
    substrate.position.y = -0.04;
    boardGroup.add(substrate);

    // Substrate Edge Bevel (Bright Silver Outline)
    const edgeLines = new THREE.LineSegments(
      new THREE.EdgesGeometry(substrateGeo),
      new THREE.LineBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.9 })
    );
    substrate.add(edgeLines);

    // 4.B Etched Gold Circuit Bus Traces (Crisp & Readable)
    const traceMaterial = new THREE.LineBasicMaterial({
      color: 0xf59e0b, // Industrial Gold Traces
      transparent: true,
      opacity: 0.85
    });

    spec.tracePaths.forEach(pts => {
      const points = pts.map(p => new THREE.Vector3(p[0], 0.005, p[1]));
      const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
      const line = new THREE.Line(lineGeo, traceMaterial);
      boardGroup.add(line);
    });

    // 4.C Concrete Hardware Modules (High-Contrast Materials)
    const chipBodyMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b, // Dark Silicon
      metalness: 0.85,
      roughness: 0.22
    });

    const heatSpreaderMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8, // Brushed Nickel Aluminum
      metalness: 0.92,
      roughness: 0.18
    });

    const memoryMat = new THREE.MeshStandardMaterial({
      color: 0x1e3a8a, // Cobalt High-Speed Memory
      metalness: 0.75,
      roughness: 0.3
    });

    const moduleMeshes: THREE.Mesh[] = [];

    spec.moduleLayout.forEach(mod => {
      const [w, h, d] = mod.size;
      const modGeo = new THREE.BoxGeometry(w, h, d);
      const material = mod.type === 'core' 
        ? heatSpreaderMat 
        : mod.type === 'memory' 
        ? memoryMat 
        : chipBodyMat;

      const mesh = new THREE.Mesh(modGeo, material);
      mesh.position.set(mod.pos[0], h / 2 + 0.005, mod.pos[1]);
      boardGroup.add(mesh);
      moduleMeshes.push(mesh);

      // Bright Edge outline on chip
      const chipEdges = new THREE.LineSegments(
        new THREE.EdgesGeometry(modGeo),
        new THREE.LineBasicMaterial({ 
          color: mod.type === 'core' ? 0xffffff : mod.type === 'memory' ? 0x60a5fa : 0xe2e8f0, 
          transparent: true, 
          opacity: 0.85 
        })
      );
      mesh.add(chipEdges);

      // Status pin dot on top of primary core
      if (mod.type === 'core') {
        const pinGeo = new THREE.BoxGeometry(0.1, 0.02, 0.1);
        const pinMat = new THREE.MeshStandardMaterial({
          color: 0xf59e0b, // Gold alignment corner dot
          metalness: 0.9,
          roughness: 0.1
        });
        const pin = new THREE.Mesh(pinGeo, pinMat);
        pin.position.set(w / 2 - 0.12, h / 2 + 0.01, -d / 2 + 0.12);
        mesh.add(pin);
      }
    });

    // 4.D Radiant Signal Data Packet Travelling along main bus
    const packetGeo = new THREE.SphereGeometry(0.06, 16, 16);
    const packetMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xa855f7,
      emissiveIntensity: 2.5
    });
    const packet = new THREE.Mesh(packetGeo, packetMat);
    boardGroup.add(packet);

    // 5. Tactile Mouse Parallax (threejs-interaction)
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      // Restrained subtle tilt (max ±0.15 rad)
      mouse.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.35;
      mouse.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.22;
    };

    const handlePointerLeave = () => {
      mouse.targetX = 0;
      mouse.targetY = 0;
    };

    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerleave', handlePointerLeave);

    // 6. Viewport Intersection Observer & Render Loop
    let animationFrameId: number;
    let isVisible = true;

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    intersectionObserver.observe(container);

    // Default main path for packet movement
    const mainPath = spec.tracePaths[0] || [[-1.5, 0], [1.5, 0]];

    const render = (time: number) => {
      animationFrameId = requestAnimationFrame(render);
      if (!isVisible) return;

      const sec = time * 0.001;

      // Mouse Parallax Lerp
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      boardGroup.rotation.y = -0.15 + mouse.x;
      boardGroup.rotation.x = 0.25 + mouse.y;

      // Animate packet along path
      const cycle = (sec * 0.5) % 1;
      const totalSegments = mainPath.length - 1;
      const currentSegment = Math.min(Math.floor(cycle * totalSegments), totalSegments - 1);
      const segT = (cycle * totalSegments) - currentSegment;

      if (mainPath[currentSegment] && mainPath[currentSegment + 1]) {
        const p1 = mainPath[currentSegment];
        const p2 = mainPath[currentSegment + 1];
        packet.position.x = p1[0] + (p2[0] - p1[0]) * segT;
        packet.position.z = p1[1] + (p2[1] - p1[1]) * segT;
        packet.position.y = 0.06;
      }

      renderer.render(scene, camera);
    };

    animationFrameId = requestAnimationFrame(render);

    // 7. Responsive Resize
    const resizeObserver = new ResizeObserver(() => {
      if (!container || !renderer || !camera) return;
      width = container.clientWidth;
      height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
    resizeObserver.observe(container);

    // 8. Teardown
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
        } else if (obj instanceof THREE.Line || obj instanceof THREE.LineSegments) {
          obj.geometry?.dispose();
          if (obj.material instanceof THREE.Material) {
            obj.material.dispose();
          }
        }
      });

      renderer.dispose();
    };
  }, [spec]);

  return (
    <div 
      ref={containerRef}
      className="w-full h-full relative overflow-hidden bg-[#0c0c0f] flex flex-col justify-between p-4 sm:p-5 select-none font-mono"
    >
      {/* Soft Radial Studio Illumination Pedestal */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(51, 65, 85, 0.28) 0%, rgba(12, 12, 15, 0.95) 75%)'
        }}
      />

      {/* Top Architectural Header */}
      <div className="relative z-10 flex items-center justify-between w-full border-b border-white/5 pb-2.5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-white/40 tracking-wider">
            {projectNumber}
          </span>
          <span className="text-white/20">/</span>
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-white/90">
            {spec.unitCode}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[9px] text-white/40 uppercase tracking-widest hidden sm:inline">
            {spec.systemType}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80" />
        </div>
      </div>

      {/* 3D WebGL Canvas Assembly */}
      <div className="absolute inset-0 z-0">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Bottom Quiet Monospace Flow Pipeline */}
      <div className="relative z-10 w-full pt-2">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          {spec.flowSteps.map((step, idx) => {
            const isCurrent = activeStep === idx;
            return (
              <React.Fragment key={idx}>
                <span 
                  className={`text-[9px] sm:text-[10px] uppercase tracking-wider transition-colors duration-300 ${
                    isCurrent ? 'text-white font-bold' : 'text-white/35'
                  }`}
                >
                  {step}
                </span>

                {idx < spec.flowSteps.length - 1 && (
                  <span className="text-white/15 text-[9px] shrink-0">→</span>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Quiet Subtitle */}
        <div className="flex items-center justify-between text-[8px] sm:text-[9px] text-white/25 uppercase tracking-widest mt-1">
          <span>{projectTitle}</span>
          <span className="hidden sm:inline">ARCHITECTURE BLUEPRINT // CAD</span>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// REAL ARCHITECTURAL HARDWARE SPECIFICATIONS FOR ALL 13 PROJECTS
// =========================================================================

const PROJECT_SPECS: Record<string, ProjectArchitectureSpec> = {

  // 01 / RRIMS — INTERVIEW RECRUITMENT SYSTEM
  'rrims': {
    unitCode: 'RRIMS // AP-01',
    systemType: 'FASTAPI ORCHESTRATOR',
    primaryChip: 'WHISPER-GROQ DUAL DIE',
    flowSteps: ['WEBRTC INGEST', 'WHISPER ASR', 'GROQ LLaMA 3', 'RUBRIC MATRIX', 'POSTGRES DB'],
    moduleLayout: [
      { name: 'Core Processor', type: 'core', pos: [0, 0], size: [1.1, 0.12, 1.1] },
      { name: 'Whisper DSP', type: 'coprocessor', pos: [-1.3, -0.4], size: [0.65, 0.08, 0.65] },
      { name: 'Groq Inference', type: 'coprocessor', pos: [-1.3, 0.4], size: [0.65, 0.08, 0.65] },
      { name: 'Redis Cache', type: 'memory', pos: [1.2, -0.4], size: [0.55, 0.06, 0.8] },
      { name: 'Postgres Vault', type: 'vault', pos: [1.2, 0.5], size: [0.55, 0.08, 0.6] }
    ],
    tracePaths: [
      [[-1.8, 0], [-1.3, 0], [-0.55, 0], [0.55, 0], [1.2, 0], [1.8, 0]],
      [[-1.3, -0.4], [-1.3, 0], [-0.55, 0]],
      [[0.55, 0], [1.2, 0.5]]
    ]
  },

  // 02 / AI VOICE ASSISTANT — SPEECH PIPELINE
  'ai-voice-assistant': {
    unitCode: 'VOICE-DSP // SP-02',
    systemType: 'LOW-LATENCY AUDIO BUS',
    primaryChip: 'STREAMING TTS/ASR SOC',
    flowSteps: ['MIC BUFFER', 'PCM-16 STREAM', 'WHISPER V3', 'LLaMA REASON', 'EDGE-TTS'],
    moduleLayout: [
      { name: 'DSP Hub', type: 'core', pos: [-0.2, 0], size: [1.0, 0.1, 1.0] },
      { name: 'Audio DAC', type: 'io', pos: [-1.4, 0], size: [0.5, 0.07, 0.8] },
      { name: 'Whisper Unit', type: 'coprocessor', pos: [1.0, -0.45], size: [0.7, 0.08, 0.7] },
      { name: 'TTS Synth', type: 'coprocessor', pos: [1.0, 0.45], size: [0.7, 0.08, 0.7] }
    ],
    tracePaths: [
      [[-1.4, 0], [-0.2, 0], [1.0, -0.45]],
      [[-0.2, 0], [1.0, 0.45], [1.6, 0.45]]
    ]
  },

  // 03 / EMAIL & PDF AUTOMATION — EXTRACTION ENGINE
  'email-pdf-automation': {
    unitCode: 'DOC-PARSER // EX-03',
    systemType: 'OCR ASYNC ENGINE',
    primaryChip: 'TESSERACT-PYMUPDF ALU',
    flowSteps: ['IMAP INBOX', 'ATTACHMENT UNPACK', 'TESSERACT OCR', 'REGEX FILTER', 'SQL WRITE'],
    moduleLayout: [
      { name: 'Parser Engine', type: 'core', pos: [-0.3, 0], size: [1.1, 0.1, 0.9] },
      { name: 'OCR Buffer', type: 'memory', pos: [-1.4, 0], size: [0.6, 0.06, 0.9] },
      { name: 'Rule Engine', type: 'coprocessor', pos: [0.8, -0.4], size: [0.65, 0.08, 0.65] },
      { name: 'Export Vault', type: 'vault', pos: [0.8, 0.45], size: [0.65, 0.08, 0.65] }
    ],
    tracePaths: [
      [[-1.7, 0], [-1.4, 0], [-0.3, 0], [0.8, -0.4]],
      [[-0.3, 0], [0.8, 0.45], [1.5, 0.45]]
    ]
  },

  // 04 / MULIKA STORE — TRANSACTION ENGINE
  'mulika-store': {
    unitCode: 'COMMERCE // TX-04',
    systemType: 'ECOMMERCE GATEWAY',
    primaryChip: 'RAZORPAY TOKEN SEC',
    flowSteps: ['CATALOG REPO', 'CART REDIS', 'CHECKOUT FLOW', 'RAZORPAY GATEWAY', 'ORDER DB'],
    moduleLayout: [
      { name: 'Commerce Core', type: 'core', pos: [0, 0], size: [1.0, 0.12, 1.0] },
      { name: 'Cart Cache', type: 'memory', pos: [-1.2, -0.35], size: [0.6, 0.06, 0.7] },
      { name: 'Catalog Unit', type: 'memory', pos: [-1.2, 0.45], size: [0.6, 0.06, 0.7] },
      { name: 'Payment HSM', type: 'coprocessor', pos: [1.2, 0], size: [0.75, 0.09, 0.75] }
    ],
    tracePaths: [
      [[-1.2, 0.45], [-1.2, 0], [0, 0], [1.2, 0], [1.7, 0]],
      [[-1.2, -0.35], [-1.2, 0]]
    ]
  },

  // 05 / HIGHNESS PLATFORM — ENTERPRISE ADMIN
  'highness-platform': {
    unitCode: 'ENTERPRISE // MG-05',
    systemType: 'BUSINESS CONTROL PLANE',
    primaryChip: 'MULTI-TENANT PHP-SQL',
    flowSteps: ['AUTH HANDSHAKE', 'ROLE ACL', 'INVENTORY REPO', 'ANALYTICS ETL', 'CLIENT CRM'],
    moduleLayout: [
      { name: 'Admin Host', type: 'core', pos: [-0.2, 0], size: [1.2, 0.1, 1.0] },
      { name: 'ACL Matrix', type: 'coprocessor', pos: [-1.3, 0], size: [0.6, 0.07, 0.8] },
      { name: 'Inventory Array', type: 'memory', pos: [1.1, -0.4], size: [0.6, 0.06, 0.6] },
      { name: 'CRM Pipeline', type: 'vault', pos: [1.1, 0.4], size: [0.6, 0.08, 0.6] }
    ],
    tracePaths: [
      [[-1.6, 0], [-1.3, 0], [-0.2, 0], [1.1, -0.4]],
      [[-0.2, 0], [1.1, 0.4]]
    ]
  },

  // 06 / STONE RIDGE WELLNESS — BOOKING PLATFORM
  'stone-ridge-wellness': {
    unitCode: 'SCHEDULER // BK-06',
    systemType: 'RESERVATION DISPATCHER',
    primaryChip: 'TIME-SLOT MATRIX',
    flowSteps: ['SERVICE SELECT', 'SLOT ENGINE', 'CALENDAR SYNC', 'PAY CONFIRM', 'SMS DISPATCH'],
    moduleLayout: [
      { name: 'Scheduler Core', type: 'core', pos: [0, 0], size: [1.0, 0.1, 0.9] },
      { name: 'Calendar Engine', type: 'coprocessor', pos: [-1.2, 0], size: [0.6, 0.07, 0.7] },
      { name: 'Booking Ledger', type: 'vault', pos: [1.2, 0], size: [0.6, 0.08, 0.7] }
    ],
    tracePaths: [
      [[-1.6, 0], [-1.2, 0], [0, 0], [1.2, 0], [1.6, 0]]
    ]
  },

  // 07 / MIPL STORE LOCATOR — WORDPRESS PLUGIN
  'mipl-store-locator': {
    unitCode: 'GEO-LOCATOR // MP-07',
    systemType: 'SPATIAL DISTANCE MATRIX',
    primaryChip: 'GOOGLE MAPS API ENGINE',
    flowSteps: ['USER GEOCODE', 'HAVERSINE ALU', 'RADIUS FILTER', 'STOCKIST DB', 'MAP RENDER'],
    moduleLayout: [
      { name: 'Spatial Core', type: 'core', pos: [-0.1, 0], size: [1.1, 0.1, 0.9] },
      { name: 'Geocode Buffer', type: 'io', pos: [-1.3, 0], size: [0.6, 0.06, 0.8] },
      { name: 'Distance Math', type: 'coprocessor', pos: [1.1, -0.35], size: [0.6, 0.08, 0.6] },
      { name: 'Stockist Vault', type: 'vault', pos: [1.1, 0.45], size: [0.6, 0.08, 0.6] }
    ],
    tracePaths: [
      [[-1.6, 0], [-1.3, 0], [-0.1, 0], [1.1, -0.35]],
      [[-0.1, 0], [1.1, 0.45], [1.6, 0.45]]
    ]
  },

  // 08 / AU SKINCARE — SEO & PERFORMANCE
  'au-skincare': {
    unitCode: 'WEB-VITALS // PF-08',
    systemType: 'SEO COMPLIANCE ENGINE',
    primaryChip: 'EDGE CACHE ACCELERATOR',
    flowSteps: ['STATIC ASSETS', 'SCHEMA MARKUP', 'CRITICAL CSS', 'EDGE CDN', 'GOOGLE INDEX'],
    moduleLayout: [
      { name: 'Edge Engine', type: 'core', pos: [0, 0], size: [1.0, 0.1, 1.0] },
      { name: 'Schema Cache', type: 'memory', pos: [-1.2, 0], size: [0.6, 0.06, 0.8] },
      { name: 'Performance Monitor', type: 'coprocessor', pos: [1.2, 0], size: [0.6, 0.08, 0.8] }
    ],
    tracePaths: [
      [[-1.6, 0], [-1.2, 0], [0, 0], [1.2, 0], [1.6, 0]]
    ]
  },

  // 09 / PDF SECURITY REDACTOR — COMPLIANCE TOOL
  'pdf-security-redactor': {
    unitCode: 'SEC-REDACT // CP-09',
    systemType: 'PII CRYPTO SANITIZER',
    primaryChip: 'ZERO-TRUST ENCLAVE',
    flowSteps: ['PII REGEX SCAN', 'IRREVERSIBLE MASK', 'HASH VERIFY', 'COMPLIANCE LOG', 'SECURE PDF'],
    moduleLayout: [
      { name: 'Crypto Enclave', type: 'core', pos: [0, 0], size: [1.1, 0.14, 1.1] },
      { name: 'Masking ALU', type: 'coprocessor', pos: [-1.2, 0], size: [0.65, 0.08, 0.7] },
      { name: 'Audit Vault', type: 'vault', pos: [1.2, 0], size: [0.65, 0.09, 0.7] }
    ],
    tracePaths: [
      [[-1.6, 0], [-1.2, 0], [0, 0], [1.2, 0], [1.6, 0]]
    ]
  },

  // 10 / PDF MERGER SPLITTER — DESKTOP APP
  'pdf-merger-splitter': {
    unitCode: 'DOC-SPLIT // UT-10',
    systemType: 'BATCH BUNDLE DISPATCHER',
    primaryChip: 'PYMUPDF STREAM WORKER',
    flowSteps: ['BUNDLE INGEST', 'PAGE SPLIT', 'PATTERN RENAME', 'COLLATION', 'OUTPUT DIR'],
    moduleLayout: [
      { name: 'Dispatch Unit', type: 'core', pos: [-0.3, 0], size: [1.0, 0.1, 0.9] },
      { name: 'Worker Die 1', type: 'coprocessor', pos: [0.9, -0.4], size: [0.55, 0.07, 0.55] },
      { name: 'Worker Die 2', type: 'coprocessor', pos: [0.9, 0.4], size: [0.55, 0.07, 0.55] },
      { name: 'Ingest Buffer', type: 'io', pos: [-1.3, 0], size: [0.5, 0.06, 0.7] }
    ],
    tracePaths: [
      [[-1.6, 0], [-1.3, 0], [-0.3, 0], [0.9, -0.4]],
      [[-0.3, 0], [0.9, 0.4], [1.5, 0.4]]
    ]
  },

  // 11 / SCORECARD DASHBOARD — ANALYTICS
  'scorecard-dashboard': {
    unitCode: 'ANALYTICS // SC-11',
    systemType: 'REAL-TIME KPI ENGINE',
    primaryChip: 'AGGREGATION PIPELINE',
    flowSteps: ['LOG STREAM', 'RANKING ALGO', 'GAUGE MATRIX', 'CHART ENGINE', 'PDF EXPORT'],
    moduleLayout: [
      { name: 'Metrics Hub', type: 'core', pos: [-0.1, 0], size: [1.1, 0.1, 0.95] },
      { name: 'Aggregation Unit', type: 'coprocessor', pos: [-1.2, 0], size: [0.6, 0.07, 0.7] },
      { name: 'KPI Flash Array', type: 'memory', pos: [1.1, -0.35], size: [0.55, 0.06, 0.55] },
      { name: 'Report Buffer', type: 'vault', pos: [1.1, 0.4], size: [0.55, 0.07, 0.55] }
    ],
    tracePaths: [
      [[-1.6, 0], [-1.2, 0], [-0.1, 0], [1.1, -0.35]],
      [[-0.1, 0], [1.1, 0.4]]
    ]
  },

  // 12 / E-COMMERCE STORE ENGINE — PAYMENT BACKEND
  'ecommerce-store-engine': {
    unitCode: 'LEDGER-GATE // EC-12',
    systemType: 'FINANCIAL TRANSACTION BUS',
    primaryChip: 'WOO-RAZORPAY TOKEN SEC',
    flowSteps: ['CART SYNC', 'GATEWAY API', 'LEDGER WRITE', 'STOCK DECREMENT', 'INVOICE SEND'],
    moduleLayout: [
      { name: 'Ledger Core', type: 'core', pos: [0, 0], size: [1.05, 0.11, 1.0] },
      { name: 'Inventory Unit', type: 'memory', pos: [-1.2, 0], size: [0.6, 0.06, 0.75] },
      { name: 'Gateway Auth', type: 'coprocessor', pos: [1.2, 0], size: [0.65, 0.08, 0.75] }
    ],
    tracePaths: [
      [[-1.6, 0], [-1.2, 0], [0, 0], [1.2, 0], [1.6, 0]]
    ]
  },

  // 13 / WEATHER DASHBOARD — TELEMETRY
  'weather-dashboard': {
    unitCode: 'WEATHER // CL-13',
    systemType: 'METEOROLOGY API GATEWAY',
    primaryChip: 'OPENWEATHER STREAM SOC',
    flowSteps: ['REST QUERY', 'PAYLOAD PARSER', 'GEO CACHE', 'DOM TELEMETRY', 'AUTO-REFRESH'],
    moduleLayout: [
      { name: 'Telemetry Core', type: 'core', pos: [-0.1, 0], size: [1.0, 0.1, 0.9] },
      { name: 'API Receiver', type: 'io', pos: [-1.2, 0], size: [0.5, 0.06, 0.7] },
      { name: 'Geo Cache', type: 'memory', pos: [1.1, -0.35], size: [0.55, 0.06, 0.55] },
      { name: 'Render Queue', type: 'vault', pos: [1.1, 0.4], size: [0.55, 0.07, 0.55] }
    ],
    tracePaths: [
      [[-1.5, 0], [-1.2, 0], [-0.1, 0], [1.1, -0.35]],
      [[-0.1, 0], [1.1, 0.4]]
    ]
  }
};

const DEFAULT_SPEC: ProjectArchitectureSpec = {
  unitCode: 'SYSTEM // UN-00',
  systemType: 'DISTRIBUTED ARCHITECTURE',
  primaryChip: 'HOST RUNTIME PROCESSOR',
  flowSteps: ['INGESTION', 'PROCESSING', 'VERIFICATION', 'DEPLOYMENT'],
  moduleLayout: [
    { name: 'Host Core', type: 'core', pos: [0, 0], size: [1.1, 0.1, 1.1] },
    { name: 'Memory', type: 'memory', pos: [-1.2, 0], size: [0.6, 0.06, 0.8] },
    { name: 'Vault', type: 'vault', pos: [1.2, 0], size: [0.6, 0.08, 0.8] }
  ],
  tracePaths: [
    [[-1.6, 0], [-1.2, 0], [0, 0], [1.2, 0], [1.6, 0]]
  ]
};
