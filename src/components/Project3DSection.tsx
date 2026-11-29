import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { 
  RotateCw, 
  Layers, 
  Radio, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { FadeIn } from './FadeIn';

// Project 3D Model Metadata & Telemetry Specs
interface ArchitectureModel {
  id: string;
  name: string;
  systemName: string;
  badge: string;
  category: string;
  description: string;
  accentColor: number;
  accentHex: string;
  metrics: { label: string; value: string }[];
  hotspots: {
    id: string;
    label: string;
    sublabel: string;
    position: [number, number, number];
    detail: string;
  }[];
  specDetails: {
    pipeline: string;
    concurrency: string;
    latency: string;
    faultTolerance: string;
  };
}

const ARCHITECTURES: ArchitectureModel[] = [
  {
    id: 'rrims',
    name: 'RRIMS Neural Core',
    systemName: 'Real-Time Audio & Interview Assessment Engine',
    badge: 'AI & AUDIO MESH',
    category: 'Full-Stack / AI Microservices',
    description: 'Bi-directional audio streaming telemetry cluster with sub-50ms latency, dynamic Whisper ASR inference, and Groq LLaMA-3 rubric evaluation nodes.',
    accentColor: 0x8b5cf6, // Violet
    accentHex: '#8b5cf6',
    metrics: [
      { label: 'Audio Latency', value: '<48ms' },
      { label: 'Transcription Accuracy', value: '99.4%' },
      { label: 'Evaluation Pipeline', value: 'Groq LLaMA 3' },
      { label: 'Active Conduits', value: '8 Stereo Ch' }
    ],
    hotspots: [
      {
        id: 'h1',
        label: 'NEURAL INFERENCE CORE',
        sublabel: 'Groq LLaMA 3 70B',
        position: [0, 1.7, 0],
        detail: 'Dynamic evaluation engine assessing candidate technical responses in real-time against calibrated scoring rubrics.'
      },
      {
        id: 'h2',
        label: 'AUDIO SPECTRUM BUS',
        sublabel: 'Whisper Stream V3',
        position: [2.2, 0.4, 0.8],
        detail: 'Dual-channel FFT audio streaming bus with automated noise reduction and voice-activity detection.'
      },
      {
        id: 'h3',
        label: 'ORBITAL CANDIDATE SATELLITES',
        sublabel: 'Distributed WebRTC Pods',
        position: [-1.8, -0.6, 1.4],
        detail: 'Low-latency candidate stream ingestion with adaptive bitrate handling and TLS 1.3 encryption.'
      }
    ],
    specDetails: {
      pipeline: 'FFmpeg WebSocket → Whisper V3 → Groq LLaMA 3 → PostgreSQL',
      concurrency: '2,400 simultaneous interview streams',
      latency: '48ms end-to-end evaluation pipeline',
      faultTolerance: 'Automated pod failover with Redis session checkpoints'
    }
  },
  {
    id: 'smart-lead',
    name: 'Distributed Lead Mesh',
    systemName: 'High-Throughput Web Extraction & Deduplication Cluster',
    badge: 'DISTRIBUTED CRAWLER',
    category: 'Backend / Asynchronous Workers',
    description: 'Multi-threaded worker pool orchestrating 100+ concurrent headless browser workers, automated fingerprint rotation, and Redis queue deduplication.',
    accentColor: 0x06b6d4, // Cyan
    accentHex: '#06b6d4',
    metrics: [
      { label: 'Worker Threads', value: '100+' },
      { label: 'Throughput', value: '25K leads/hr' },
      { label: 'Queue Engine', value: 'Redis Async' },
      { label: 'Deduplication Rate', value: '99.98%' }
    ],
    hotspots: [
      {
        id: 'h1',
        label: 'WORKER INGESTION RING',
        sublabel: 'Hexagonal Crawler Array',
        position: [2.4, 1.1, 0],
        detail: '100+ asynchronous worker nodes executing smart DOM parsing with rotating proxy pools.'
      },
      {
        id: 'h2',
        label: 'DEDUPLICATION VAULT',
        sublabel: 'Tiered PostgreSQL / Redis',
        position: [0, -1.2, 0],
        detail: 'Indexed hash-matching database tier preventing cross-campaign record duplication.'
      },
      {
        id: 'h3',
        label: 'ENRICHMENT CONDUIT',
        sublabel: 'Domain & MX Verification',
        position: [-2.0, 0.8, -1.0],
        detail: 'Real-time SMTP handshake and SPF/DKIM verification for scraped corporate emails.'
      }
    ],
    specDetails: {
      pipeline: 'FastAPI Dispatcher → Celery Worker Pool → Redis Cache → PostgreSQL',
      concurrency: '100+ concurrent asynchronous scraping instances',
      latency: 'Sub-second lead qualification & enrichment',
      faultTolerance: 'Automatic exponential backoff with dead-letter queue'
    }
  },
  {
    id: 'nexus-gateway',
    name: 'Nexus Microservice Core',
    systemName: 'High-Frequency API Gateway & Security Firewall',
    badge: 'ZERO-TRUST GATEWAY',
    category: 'Systems / Security & Networking',
    description: 'Interlocking quantum gateway core with token-bucket rate limiting, distributed JWT token revocation, and Prometheus real-time telemetry tracing.',
    accentColor: 0xf59e0b, // Amber Gold
    accentHex: '#f59e0b',
    metrics: [
      { label: 'Peak Capacity', value: '150K req/s' },
      { label: 'Auth Revocation', value: '<5ms' },
      { label: 'Rate Limiter', value: 'Token Bucket' },
      { label: 'Observability', value: 'Prometheus' }
    ],
    hotspots: [
      {
        id: 'h1',
        label: 'TOKEN BUCKET CORE',
        sublabel: 'Distributed In-Memory Shards',
        position: [0, 1.4, 0],
        detail: 'Ultra-low-latency Redis token-bucket algorithm preventing DDoS and API quota exhaustion.'
      },
      {
        id: 'h2',
        label: 'GIMBAL SHIELDING RINGS',
        sublabel: 'Multi-Zone Zero-Trust Auth',
        position: [2.1, 0.2, 1.3],
        detail: 'Concentric rotating security perimeters verifying cryptographic JWT signatures in <2ms.'
      },
      {
        id: 'h3',
        label: 'TELEMETRY LASER MATRIX',
        sublabel: 'Distributed OpenTelemetry',
        position: [-1.6, -1.2, -1.2],
        detail: 'High-frequency trace aggregation feeding Prometheus metrics and Grafana live dashboards.'
      }
    ],
    specDetails: {
      pipeline: 'Client SSL Handshake → Token Bucket Filter → JWT Validator → Internal Mesh',
      concurrency: '150,000+ requests per second peak throughput',
      latency: '1.2ms added gateway overhead',
      faultTolerance: 'Active-active multi-region clustering with zero downtime'
    }
  }
];

export const Project3DSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Active state
  const [activeModelIndex, setActiveModelIndex] = useState<number>(0);
  const [isExploded, setIsExploded] = useState<boolean>(false);
  const [isWireframe, setIsWireframe] = useState<boolean>(false);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);

  // Telemetry HUD stats
  const [fps, setFps] = useState<number>(60);
  const [drawCalls, setDrawCalls] = useState<number>(12);
  const [triangles, setTriangles] = useState<number>(4820);

  // Hotspot 2D projected coordinates
  const [projectedHotspots, setProjectedHotspots] = useState<{
    id: string;
    label: string;
    sublabel: string;
    detail: string;
    x: number;
    y: number;
    visible: boolean;
  }[]>([]);

  const activeModel = ARCHITECTURES[activeModelIndex];

  // References for scene synchronization
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const modelsGroupRef = useRef<THREE.Group[]>([]);
  const modelRootGroupRef = useRef<THREE.Group | null>(null);

  // Exploded lerp tracking
  const explosionFactorRef = useRef<number>(0);

  // Initialize Three.js Scene
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let width = container.clientWidth || 800;
    let height = container.clientHeight || 550;

    // 1. Scene Setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Dark technical background gradient emulation
    scene.fog = new THREE.FogExp2(0x09090b, 0.04);

    // 2. Camera Setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 3.2, 8.5);
    cameraRef.current = camera;

    // 3. Renderer Setup (threejs-performance rules: clamped DPR, linear color)
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    rendererRef.current = renderer;

    // 4. OrbitControls (threejs-interaction)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = true;
    controls.minDistance = 4.0;
    controls.maxDistance = 14.0;
    controls.maxPolarAngle = Math.PI / 1.75; // Stay above ground plane
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 1.0;
    controlsRef.current = controls;

    // 5. Studio Lighting Rig (threejs-lighting)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(6, 9, 7);
    scene.add(keyLight);

    const rimLightViolet = new THREE.DirectionalLight(0x8b5cf6, 2.0);
    rimLightViolet.position.set(-6, -3, -5);
    scene.add(rimLightViolet);

    const rimLightCyan = new THREE.DirectionalLight(0x06b6d4, 1.4);
    rimLightCyan.position.set(0, -6, 6);
    scene.add(rimLightCyan);

    // 6. Ground Radar Grid Plane
    const gridHelper = new THREE.GridHelper(16, 24, 0x3b82f6, 0x1f2937);
    gridHelper.position.y = -2.2;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.22;
    scene.add(gridHelper);

    // Subtle Ground Glow Ring
    const groundRingGeo = new THREE.RingGeometry(3.5, 3.55, 64);
    const groundRingMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.25
    });
    const groundRing = new THREE.Mesh(groundRingGeo, groundRingMat);
    groundRing.rotation.x = Math.PI / 2;
    groundRing.position.y = -2.19;
    scene.add(groundRing);

    // 7. Root Group for Model Swapping
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);
    modelRootGroupRef.current = rootGroup;

    // ==========================================
    // BUILD 3D ARCHITECTURAL MODELS
    // ==========================================

    // Helper: Shared Materials Maker
    const createPBRMat = (color: number, metal = 0.85, rough = 0.25, emissive = 0x000000, emissiveInt = 0) => {
      return new THREE.MeshStandardMaterial({
        color,
        metalness: metal,
        roughness: rough,
        emissive,
        emissiveIntensity: emissiveInt,
        wireframe: isWireframe
      });
    };

    // --- MODEL 0: RRIMS NEURAL CORE ---
    const rrimsGroup = new THREE.Group();
    rrimsGroup.name = 'rrims';

    // 0.A Inner Glowing Sphere
    const innerSphereGeo = new THREE.SphereGeometry(0.85, 32, 32);
    const innerSphereMat = createPBRMat(0x8b5cf6, 0.4, 0.1, 0x8b5cf6, 1.2);
    const innerSphere = new THREE.Mesh(innerSphereGeo, innerSphereMat);
    innerSphere.name = 'core';
    rrimsGroup.add(innerSphere);

    // 0.B Outer Faceted Icosahedron Cage
    const outerCageGeo = new THREE.IcosahedronGeometry(1.5, 1);
    const outerCageMat = createPBRMat(0x27272a, 0.9, 0.2, 0x8b5cf6, 0.15);
    outerCageMat.transparent = true;
    outerCageMat.opacity = 0.82;
    const outerCage = new THREE.Mesh(outerCageGeo, outerCageMat);
    outerCage.name = 'cage';
    rrimsGroup.add(outerCage);

    // Cage Wireframe Edges
    const cageEdges = new THREE.EdgesGeometry(outerCageGeo);
    const cageEdgeLines = new THREE.LineSegments(
      cageEdges,
      new THREE.LineBasicMaterial({ color: 0xa78bfa, transparent: true, opacity: 0.65 })
    );
    outerCage.add(cageEdgeLines);

    // 0.C Concentric Orbiting Telemetry Rings
    const ring1Geo = new THREE.TorusGeometry(2.2, 0.025, 16, 100);
    const ring1Mat = createPBRMat(0xa78bfa, 0.9, 0.1, 0x8b5cf6, 0.8);
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.name = 'ring1';
    ring1.rotation.x = Math.PI / 3;
    rrimsGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.8, 0.025, 16, 100);
    const ring2Mat = createPBRMat(0x06b6d4, 0.9, 0.1, 0x06b6d4, 0.6);
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.name = 'ring2';
    ring2.rotation.y = Math.PI / 4;
    rrimsGroup.add(ring2);

    // 0.D Satellite Candidate Assessment Pods
    const podGeo = new THREE.OctahedronGeometry(0.22);
    const podMat = createPBRMat(0x10b981, 0.8, 0.2, 0x10b981, 1.0);
    const podsGroup = new THREE.Group();
    podsGroup.name = 'pods';
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2;
      const pod = new THREE.Mesh(podGeo, podMat);
      pod.position.set(Math.cos(angle) * 2.8, Math.sin(angle) * 0.4, Math.sin(angle) * 2.8);
      podsGroup.add(pod);
    }
    rrimsGroup.add(podsGroup);

    // 0.E Audio Spectrum Vertical FFT Conduits
    const fftGroup = new THREE.Group();
    fftGroup.name = 'fft';
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4;
      const barGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.2, 12);
      const barMat = createPBRMat(0xc084fc, 0.7, 0.3, 0x8b5cf6, 0.4);
      const bar = new THREE.Mesh(barGeo, barMat);
      bar.position.set(Math.cos(angle) * 1.9, 0, Math.sin(angle) * 1.9);
      fftGroup.add(bar);
    }
    rrimsGroup.add(fftGroup);

    // --- MODEL 1: DISTRIBUTED LEAD MESH ---
    const leadGroup = new THREE.Group();
    leadGroup.name = 'smart-lead';
    leadGroup.visible = false;

    // 1.A Multi-Tier Database Foundation Cylinder
    const dbBaseGeo1 = new THREE.CylinderGeometry(2.3, 2.4, 0.35, 32);
    const dbBaseMat = createPBRMat(0x27272a, 0.85, 0.3);
    const dbBase1 = new THREE.Mesh(dbBaseGeo1, dbBaseMat);
    dbBase1.position.y = -1.5;
    dbBase1.name = 'db1';
    leadGroup.add(dbBase1);

    const dbBaseGeo2 = new THREE.CylinderGeometry(1.8, 1.8, 0.35, 32);
    const dbBase2 = new THREE.Mesh(dbBaseGeo2, dbBaseMat);
    dbBase2.position.y = -1.1;
    dbBase2.name = 'db2';
    leadGroup.add(dbBase2);

    const dbBaseGeo3 = new THREE.CylinderGeometry(1.3, 1.3, 0.45, 32);
    const dbBaseMat3 = createPBRMat(0x06b6d4, 0.9, 0.2, 0x06b6d4, 0.6);
    const dbBase3 = new THREE.Mesh(dbBaseGeo3, dbBaseMat3);
    dbBase3.position.y = -0.65;
    dbBase3.name = 'db3';
    leadGroup.add(dbBase3);

    // 1.B Hexagonal Worker Pipeline (Crawler Nodes)
    const workersGroup = new THREE.Group();
    workersGroup.name = 'workers';
    const workerGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.5, 6);
    const workerMat = createPBRMat(0x3f3f46, 0.9, 0.2, 0x06b6d4, 0.3);
    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI) / 3;
      const worker = new THREE.Mesh(workerGeo, workerMat);
      worker.position.set(Math.cos(angle) * 2.5, 0.5, Math.sin(angle) * 2.5);

      // Data Conduit connecting to center
      const conduitGeo = new THREE.CylinderGeometry(0.02, 0.02, 2.5, 8);
      const conduitMat = createPBRMat(0x22d3ee, 0.5, 0.2, 0x06b6d4, 1.0);
      const conduit = new THREE.Mesh(conduitGeo, conduitMat);
      conduit.rotation.z = Math.PI / 2;
      conduit.rotation.y = -angle;
      conduit.position.set((Math.cos(angle) * 2.5) / 2, 0.5, (Math.sin(angle) * 2.5) / 2);
      leadGroup.add(conduit);

      workersGroup.add(worker);
    }
    leadGroup.add(workersGroup);

    // 1.C Central Ingestion Prism
    const ingestGeo = new THREE.OctahedronGeometry(0.85);
    const ingestMat = createPBRMat(0x06b6d4, 0.7, 0.15, 0x06b6d4, 1.2);
    const ingestCore = new THREE.Mesh(ingestGeo, ingestMat);
    ingestCore.position.y = 0.5;
    ingestCore.name = 'ingestCore';
    leadGroup.add(ingestCore);

    // --- MODEL 2: NEXUS HIGH-THROUGHPUT API GATEWAY ---
    const nexusGroup = new THREE.Group();
    nexusGroup.name = 'nexus-gateway';
    nexusGroup.visible = false;

    // 2.A Interlocking Gimbal Rings (Security Perimeters)
    const gimbal1Geo = new THREE.TorusGeometry(2.8, 0.07, 16, 100);
    const gimbal1Mat = createPBRMat(0xf59e0b, 0.9, 0.15, 0xf59e0b, 0.7);
    const gimbal1 = new THREE.Mesh(gimbal1Geo, gimbal1Mat);
    gimbal1.name = 'gimbal1';
    nexusGroup.add(gimbal1);

    const gimbal2Geo = new THREE.TorusGeometry(2.2, 0.06, 16, 100);
    const gimbal2Mat = createPBRMat(0xa855f7, 0.9, 0.15, 0xa855f7, 0.7);
    const gimbal2 = new THREE.Mesh(gimbal2Geo, gimbal2Mat);
    gimbal2.rotation.x = Math.PI / 2;
    gimbal2.name = 'gimbal2';
    nexusGroup.add(gimbal2);

    const gimbal3Geo = new THREE.TorusGeometry(1.6, 0.05, 16, 100);
    const gimbal3Mat = createPBRMat(0x10b981, 0.9, 0.15, 0x10b981, 0.7);
    const gimbal3 = new THREE.Mesh(gimbal3Geo, gimbal3Mat);
    gimbal3.rotation.y = Math.PI / 2;
    gimbal3.name = 'gimbal3';
    nexusGroup.add(gimbal3);

    // 2.B Central Cylindrical Rate-Limiter Core
    const coreCylGeo = new THREE.CylinderGeometry(0.85, 0.85, 1.8, 32);
    const coreCylMat = createPBRMat(0x18181b, 0.95, 0.1, 0xf59e0b, 0.2);
    const coreCyl = new THREE.Mesh(coreCylGeo, coreCylMat);
    coreCyl.name = 'gatewayCore';
    nexusGroup.add(coreCyl);

    // 2.C Laser Telemetry Portals (4 Cardinal Directions)
    const portalsGroup = new THREE.Group();
    portalsGroup.name = 'portals';
    const portalGeo = new THREE.BoxGeometry(0.25, 0.25, 1.2);
    const portalMat = createPBRMat(0xfbbf24, 0.8, 0.2, 0xf59e0b, 1.0);
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2;
      const portal = new THREE.Mesh(portalGeo, portalMat);
      portal.position.set(Math.cos(angle) * 1.8, 0, Math.sin(angle) * 1.8);
      portal.rotation.y = -angle;
      portalsGroup.add(portal);
    }
    nexusGroup.add(portalsGroup);

    // Add all models to root
    rootGroup.add(rrimsGroup);
    rootGroup.add(leadGroup);
    rootGroup.add(nexusGroup);
    modelsGroupRef.current = [rrimsGroup, leadGroup, nexusGroup];

    // ==========================================
    // RENDER LOOP & TELEMETRY OBSERVABILITY
    // ==========================================
    let animationFrameId: number;
    let lastTime = performance.now();
    let frameCount = 0;
    let isVisibleOnScreen = true;

    // IntersectionObserver to pause when offscreen (threejs-performance rule)
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisibleOnScreen = entry.isIntersecting;
    });
    intersectionObserver.observe(container);

    const animate = (currentTime: number) => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisibleOnScreen) return;

      frameCount++;

      // FPS calculation every 500ms
      if (currentTime - lastTime >= 500) {
        setFps(Math.round((frameCount * 1000) / (currentTime - lastTime)));
        frameCount = 0;
        lastTime = currentTime;

        // Collect real GPU draw calls and triangle budget
        if (rendererRef.current) {
          setDrawCalls(rendererRef.current.info.render.calls);
          setTriangles(rendererRef.current.info.render.triangles);
        }
      }

      // Smooth Explosion Interpolation
      const targetExplosion = isExploded ? 1.0 : 0.0;
      explosionFactorRef.current += (targetExplosion - explosionFactorRef.current) * 0.08;
      const exp = explosionFactorRef.current;

      // Animate Model 0 (RRIMS)
      if (rrimsGroup.visible) {
        innerSphere.rotation.y += 0.015;
        outerCage.rotation.y -= 0.008;
        outerCage.rotation.x += 0.004;

        ring1.rotation.z += 0.012;
        ring2.rotation.z -= 0.009;

        // Exploded View Offsets
        outerCage.scale.setScalar(1.0 + exp * 0.45);
        ring1.scale.setScalar(1.0 + exp * 0.35);
        ring2.scale.setScalar(1.0 + exp * 0.4);

        // Animate Audio Spectrum Conduits (pulsing height)
        fftGroup.children.forEach((bar, idx) => {
          const pulse = Math.sin(currentTime * 0.006 + idx * 0.8) * 0.4 + 0.8;
          bar.scale.y = pulse * (1 + exp * 0.5);
          bar.position.y = (exp * 0.8 * (idx % 2 === 0 ? 1 : -1));
        });
      }

      // Animate Model 1 (Smart Lead)
      if (leadGroup.visible) {
        ingestCore.rotation.y += 0.02;
        ingestCore.rotation.z += 0.01;

        // Exploded offsets
        dbBase1.position.y = -1.5 - exp * 0.5;
        dbBase2.position.y = -1.1 - exp * 0.25;
        dbBase3.position.y = -0.65 + exp * 0.3;
        ingestCore.position.y = 0.5 + exp * 0.8;

        workersGroup.children.forEach((worker, idx) => {
          const angle = (idx * Math.PI) / 3;
          const radialDist = 2.5 + exp * 1.2;
          worker.position.x = Math.cos(angle) * radialDist;
          worker.position.z = Math.sin(angle) * radialDist;
          worker.position.y = 0.5 + (exp * 0.4 * (idx % 2 === 0 ? 1 : -1));
          worker.rotation.y += 0.01;
        });
      }

      // Animate Model 2 (Nexus Gateway)
      if (nexusGroup.visible) {
        gimbal1.rotation.y += 0.012;
        gimbal2.rotation.z += 0.018;
        gimbal3.rotation.x += 0.015;
        coreCyl.rotation.y -= 0.006;

        // Exploded offsets
        gimbal1.scale.setScalar(1.0 + exp * 0.3);
        gimbal2.scale.setScalar(1.0 + exp * 0.45);
        gimbal3.scale.setScalar(1.0 + exp * 0.6);
        portalsGroup.children.forEach((p, idx) => {
          const angle = (idx * Math.PI) / 2;
          const dist = 1.8 + exp * 1.0;
          p.position.x = Math.cos(angle) * dist;
          p.position.z = Math.sin(angle) * dist;
        });
      }

      // Update Controls
      controls.update();

      // Render Scene
      renderer.render(scene, camera);

      // ==========================================
      // PROJECT 3D HOTSPOTS TO 2D CANVAS COORDS
      // ==========================================
      const currentHotspots = ARCHITECTURES[activeModelIndex].hotspots;
      const updatedProjected = currentHotspots.map(hs => {
        const v = new THREE.Vector3(...hs.position);
        // Apply explosion factor to hotspot positions
        v.multiplyScalar(1 + exp * 0.35);
        v.project(camera);

        const isBehindCamera = v.z > 1.0;
        const screenX = (v.x * 0.5 + 0.5) * width;
        const screenY = (-(v.y * 0.5) + 0.5) * height;

        return {
          id: hs.id,
          label: hs.label,
          sublabel: hs.sublabel,
          detail: hs.detail,
          x: screenX,
          y: screenY,
          visible: !isBehindCamera && screenX > 20 && screenX < width - 20 && screenY > 20 && screenY < height - 20
        };
      });

      setProjectedHotspots(updatedProjected);
    };

    animationFrameId = requestAnimationFrame(animate);

    // 8. Responsive Resize Observer (threejs-scene rule)
    const resizeObserver = new ResizeObserver(() => {
      if (!container || !renderer || !camera) return;
      width = container.clientWidth;
      height = container.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });
    resizeObserver.observe(container);

    // Cleanup & Resource Disposal (threejs-performance & threejs-scene rules)
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      controls.dispose();

      // Recursively dispose geometries & materials
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach(m => m.dispose());
          } else if (obj.material) {
            obj.material.dispose();
          }
        } else if (obj instanceof THREE.LineSegments) {
          obj.geometry?.dispose();
          if (obj.material instanceof THREE.Material) {
            obj.material.dispose();
          }
        }
      });

      renderer.dispose();
    };
  }, [activeModelIndex]);

  // Synchronize Active Model Visibility
  useEffect(() => {
    modelsGroupRef.current.forEach((grp, idx) => {
      grp.visible = idx === activeModelIndex;
    });

    // Reset camera position smoothly
    if (controlsRef.current && cameraRef.current) {
      cameraRef.current.position.set(0, 3.2, 8.5);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  }, [activeModelIndex]);

  // Synchronize Wireframe Mode
  useEffect(() => {
    if (!sceneRef.current) return;
    sceneRef.current.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshStandardMaterial) {
        obj.material.wireframe = isWireframe;
      }
    });
  }, [isWireframe]);

  // Synchronize Auto Rotate
  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  return (
    <section 
      id="systems-lab"
      className="relative py-28 bg-[#09090b] text-[#D7E2EA] border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <FadeIn delay={0.05} y={15} className="mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-950/20 text-purple-400 font-mono text-[10px] uppercase tracking-widest mb-3">
                <Sparkles className="w-3 h-3" />
                <span>HARDWARE & SYSTEM CAD LAB · THREE.JS ENGINE</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-mono uppercase tracking-tight text-white font-black">
                3D SYSTEM ARCHITECTURES
              </h2>
              <p className="mt-2 text-sm sm:text-base text-white/60 font-light max-w-2xl">
                Real-time physical inspection of backend microservices, neural pipelines, and high-throughput gateways. Drag to orbit 360°, expand layer shells, or inspect live telemetry nodes.
              </p>
            </div>

            {/* Architecture Selector Tabs */}
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              {ARCHITECTURES.map((arch, idx) => (
                <button
                  key={arch.id}
                  onClick={() => {
                    setActiveModelIndex(idx);
                    setActiveHotspot(null);
                  }}
                  className={`px-3.5 py-2 rounded-lg border transition-all cursor-pointer flex items-center gap-2 ${
                    activeModelIndex === idx
                      ? 'border-purple-500/60 bg-white/10 text-white font-bold shadow-lg shadow-purple-500/10'
                      : 'border-white/10 bg-white/[0.02] text-white/50 hover:text-white/80 hover:border-white/20'
                  }`}
                >
                  <span className="text-[10px] text-purple-400 font-mono">0{idx + 1}</span>
                  <span>{arch.name}</span>
                </button>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* 3D Interactive Workbench Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

          {/* Left Column (8 cols): Interactive 3D Canvas Viewport */}
          <div className="lg:col-span-8 relative rounded-2xl border border-white/10 bg-[#0d0d11] overflow-hidden flex flex-col min-h-[520px] sm:min-h-[580px]">

            {/* Canvas Header HUD */}
            <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono text-white/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>WEBGL 2.0 // ACTIVE</span>
                </span>
                <span className="hidden sm:inline-flex px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono text-purple-400">
                  {activeModel.badge}
                </span>
              </div>

              {/* Viewport Diagnostic Counters */}
              <div className="flex items-center gap-2 font-mono text-[10px] text-white/50">
                <span className="px-2 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10">
                  FPS: <strong className="text-white">{fps}</strong>
                </span>
                <span className="hidden sm:inline-block px-2 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10">
                  CALLS: <strong className="text-white">{drawCalls}</strong>
                </span>
                <span className="hidden sm:inline-block px-2 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10">
                  TRIS: <strong className="text-white">{triangles.toLocaleString()}</strong>
                </span>
              </div>
            </div>

            {/* 3D Three.js Canvas Container */}
            <div 
              ref={containerRef} 
              className="relative w-full flex-1 cursor-grab active:cursor-grabbing select-none"
            >
              <canvas ref={canvasRef} className="w-full h-full block" />

              {/* 3D Hotspot Overlays */}
              {projectedHotspots.map((hs) => {
                if (!hs.visible) return null;
                const isSelected = activeHotspot === hs.id;

                return (
                  <div
                    key={hs.id}
                    style={{
                      transform: `translate(${hs.x}px, ${hs.y}px)`
                    }}
                    className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-auto z-30 transition-transform duration-75"
                  >
                    <button
                      onClick={() => setActiveHotspot(isSelected ? null : hs.id)}
                      className={`group relative flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-mono backdrop-blur-md transition-all cursor-pointer ${
                        isSelected
                          ? 'border-purple-400 bg-purple-950/80 text-white ring-2 ring-purple-500/40 shadow-lg'
                          : 'border-white/20 bg-black/70 text-white/80 hover:border-purple-400/60 hover:text-white'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-purple-400' : 'bg-emerald-400'}`} />
                      <span className="font-bold tracking-wider">{hs.label}</span>
                    </button>

                    {/* Expanded Hotspot Card on Click */}
                    {isSelected && (
                      <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-64 p-3 rounded-xl border border-purple-500/40 bg-[#121217]/95 backdrop-blur-xl text-left shadow-2xl z-40 animate-in fade-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-white/10">
                          <span className="font-mono text-[9px] uppercase tracking-wider text-purple-400 font-bold">
                            {hs.sublabel}
                          </span>
                          <span className="w-2 h-2 rounded-full bg-emerald-400" />
                        </div>
                        <p className="text-[11px] text-white/80 leading-relaxed font-light">
                          {hs.detail}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Viewport Floating Action Controls */}
            <div className="p-4 border-t border-white/10 bg-black/40 backdrop-blur-md flex flex-wrap items-center justify-between gap-3 z-20">
              <div className="flex items-center gap-2">
                {/* Deconstruct / Explode Layers Toggle */}
                <button
                  onClick={() => setIsExploded(prev => !prev)}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all cursor-pointer ${
                    isExploded
                      ? 'border-purple-500/70 bg-purple-950/40 text-purple-200 font-bold'
                      : 'border-white/10 bg-white/[0.03] text-white/60 hover:text-white hover:border-white/20'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5 text-purple-400" />
                  <span>{isExploded ? 'COLLAPSE CORE' : 'EXPLODED VIEW'}</span>
                </button>

                {/* Wireframe / Hologram Mode */}
                <button
                  onClick={() => setIsWireframe(prev => !prev)}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all cursor-pointer ${
                    isWireframe
                      ? 'border-cyan-500/70 bg-cyan-950/40 text-cyan-200 font-bold'
                      : 'border-white/10 bg-white/[0.03] text-white/60 hover:text-white hover:border-white/20'
                  }`}
                >
                  <Radio className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{isWireframe ? 'PBR SHADED' : 'HOLOGRAM WIREFRAME'}</span>
                </button>

                {/* Auto Rotate Toggle */}
                <button
                  onClick={() => setAutoRotate(prev => !prev)}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all cursor-pointer ${
                    autoRotate
                      ? 'border-emerald-500/50 bg-emerald-950/30 text-emerald-300'
                      : 'border-white/10 bg-white/[0.03] text-white/60 hover:text-white hover:border-white/20'
                  }`}
                >
                  <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
                  <span>{autoRotate ? 'ROTATE ON' : 'PAUSED'}</span>
                </button>
              </div>

              <div className="font-mono text-[10px] text-white/40 tracking-wider">
                DRAG TO ORBIT · SCROLL TO ZOOM
              </div>
            </div>

          </div>

          {/* Right Column (4 cols): System Architecture Telemetry & Specs */}
          <div className="lg:col-span-4 rounded-2xl border border-white/10 bg-[#0d0d11] p-6 flex flex-col justify-between space-y-6">

            {/* Architecture Details */}
            <div className="space-y-5">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-purple-400 font-bold block mb-1">
                  SYSTEM BLUEPRINT // {activeModel.category}
                </span>
                <h3 className="text-xl sm:text-2xl font-mono font-bold text-white uppercase tracking-tight">
                  {activeModel.systemName}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-white/70 leading-relaxed font-light">
                  {activeModel.description}
                </p>
              </div>

              {/* 4-Box Telemetry Metrics Grid */}
              <div className="grid grid-cols-2 gap-2.5 pt-2">
                {activeModel.metrics.map((metric, mIdx) => (
                  <div 
                    key={mIdx}
                    className="p-3 rounded-xl border border-white/10 bg-white/[0.02] flex flex-col justify-between"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-wider text-white/40">
                      {metric.label}
                    </span>
                    <span className="font-mono text-sm sm:text-base font-bold text-white mt-1">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Engineering Specification Breakdown */}
              <div className="space-y-3 pt-3 border-t border-white/10">
                <span className="font-mono text-[10px] uppercase tracking-widest text-white/50 font-bold block">
                  PRODUCTION TOPOLOGY
                </span>

                <div className="space-y-2 text-xs font-mono text-white/80">
                  <div className="flex items-start gap-2">
                    <span className="text-purple-400 font-bold mt-0.5">◆</span>
                    <div>
                      <strong className="text-white/50 block text-[10px] uppercase">PIPELINE:</strong>
                      <span className="text-white/90 text-[11px] leading-tight">{activeModel.specDetails.pipeline}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="text-purple-400 font-bold mt-0.5">◆</span>
                    <div>
                      <strong className="text-white/50 block text-[10px] uppercase">CONCURRENCY & SCALE:</strong>
                      <span className="text-white/90 text-[11px] leading-tight">{activeModel.specDetails.concurrency}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="text-purple-400 font-bold mt-0.5">◆</span>
                    <div>
                      <strong className="text-white/50 block text-[10px] uppercase">LATENCY PROFILE:</strong>
                      <span className="text-white/90 text-[11px] leading-tight">{activeModel.specDetails.latency}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="text-purple-400 font-bold mt-0.5">◆</span>
                    <div>
                      <strong className="text-white/50 block text-[10px] uppercase">FAILOVER PROTOCOL:</strong>
                      <span className="text-white/90 text-[11px] leading-tight">{activeModel.specDetails.faultTolerance}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Jump to Project Code CTA */}
            <div className="pt-4 border-t border-white/10">
              <a
                href={
                  activeModel.id === 'rrims' 
                    ? 'https://github.com/RepaleMayur/rrims' 
                    : activeModel.id === 'smart-lead'
                    ? 'https://github.com/RepaleMayur'
                    : 'https://github.com/RepaleMayur'
                }
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-purple-500/40 bg-purple-950/20 hover:bg-purple-900/30 text-white font-mono text-xs uppercase tracking-wider transition-all hover:border-purple-400 cursor-pointer shadow-lg shadow-purple-500/10 group"
              >
                <span>INSPECT PRODUCTION REPOSITORY</span>
                <ExternalLink className="w-3.5 h-3.5 text-purple-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
