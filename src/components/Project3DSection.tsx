import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { 
  RotateCw, 
  Layers, 
  Radio, 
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
    name: 'RRIMS Server Blade',
    systemName: '1U Dual-Socket Voice & Inference Server Chassis',
    badge: '1U COMPUTE BLADE',
    category: 'Full-Stack / AI Microservices',
    description: 'Hardware architecture of the RRIMS orchestrator featuring dual-socket Xeon processors with passive aluminum heatsinks, 8-channel DDR5 ECC memory banks, and dual 25GbE optical SFP28 interfaces.',
    accentColor: 0x8b5cf6, // Violet
    accentHex: '#8b5cf6',
    metrics: [
      { label: 'Host Latency', value: '<48ms' },
      { label: 'Memory Bandwidth', value: '307 GB/s' },
      { label: 'Network Interconnect', value: '2x 25GbE SFP28' },
      { label: 'Form Factor', value: '1U Rackmount' }
    ],
    hotspots: [
      {
        id: 'h1',
        label: 'DUAL PROCESSOR HEATSINKS',
        sublabel: 'Xeon Scalable Sockets',
        position: [-0.6, 0.7, 0],
        detail: 'Twin anodized aluminum fin stacks dissipating thermal load during concurrent Groq & Whisper model inference execution.'
      },
      {
        id: 'h2',
        label: 'DDR5 ECC MEMORY BANKS',
        sublabel: '8-Channel 4800MHz',
        position: [0.9, 0.5, 0.2],
        detail: 'High-speed memory channels providing zero-copy audio stream buffering for incoming WebRTC candidate sessions.'
      },
      {
        id: 'h3',
        label: 'OPTICAL I/O MEZZANINE',
        sublabel: 'Dual 25GbE Transceivers',
        position: [1.9, 0.3, -0.6],
        detail: 'Low-latency network interface card handling high-frequency WebSocket streams directly into kernel ring buffers.'
      }
    ],
    specDetails: {
      pipeline: 'NIC Ring Buffer → Audio Frame Ingest → Whisper Model Cache → Postgres WAL',
      concurrency: '2,400 concurrent bi-directional audio streams',
      latency: 'Sub-50ms end-to-end evaluation pipeline',
      faultTolerance: 'Dual redundant 80-Plus Titanium hot-swap PSUs'
    }
  },
  {
    id: 'smart-lead',
    name: 'Storage Cluster Node',
    systemName: '4-Bay Hot-Swap NVMe Extraction Node',
    badge: 'STORAGE & CRAWLER NODE',
    category: 'Backend / Asynchronous Workers',
    description: 'Distributed crawler node with 4 enterprise PCIe 5.0 U.2 NVMe SSD drive trays, central backplane high-speed interconnect, and triple high-static-pressure cooling fans for headless browser execution.',
    accentColor: 0x06b6d4, // Cyan
    accentHex: '#06b6d4',
    metrics: [
      { label: 'IOPS Capability', value: '850K IOPS' },
      { label: 'Throughput', value: '25K leads/hr' },
      { label: 'Drive Array', value: '4x Enterprise NVMe' },
      { label: 'Cooling Array', value: '3x 40mm Dual-Rotor' }
    ],
    hotspots: [
      {
        id: 'h1',
        label: 'NVMe DRIVE SLED ARRAY',
        sublabel: 'PCIe 5.0 U.2 Sleds',
        position: [-1.2, 0.5, 0.6],
        detail: 'Four tool-less hot-swappable drive trays storing deduplication bloom filters and raw HTML scrape snapshots.'
      },
      {
        id: 'h2',
        label: 'HIGH-PRESSURE FAN SHROUD',
        sublabel: 'Triple 40mm Blower Matrix',
        position: [0.4, 0.5, 0],
        detail: 'High-static-pressure cooling zone delivering 28 CFM across drive controller silicon during continuous crawler load.'
      },
      {
        id: 'h3',
        label: 'BACKPLANE INTERCONNECT',
        sublabel: 'High-Speed SAS/PCIe Plane',
        position: [1.6, 0.3, -0.4],
        detail: 'Differential trace backplane routing storage transactions into in-memory Redis cluster queues.'
      }
    ],
    specDetails: {
      pipeline: 'Worker Dispatcher → NVMe Buffer → Redis Queue → Postgres Deduplication',
      concurrency: '100+ concurrent asynchronous scraping instances',
      latency: 'Sub-second lead qualification and storage',
      faultTolerance: 'Automated disk parity failover with zero loss'
    }
  },
  {
    id: 'nexus-gateway',
    name: 'Edge Router Appliance',
    systemName: 'High-Density 100G Edge Security Switch',
    badge: '100G NETWORK APPLIANCE',
    category: 'Systems / Security & Networking',
    description: 'High-frequency rack-mount edge gateway appliance with 24 SFP28 25GbE optical port cages, dual QSFP28 100GbE uplink ports, passive top fin array, and redundant power delivery modules.',
    accentColor: 0xf59e0b, // Amber Gold
    accentHex: '#f59e0b',
    metrics: [
      { label: 'Switching Capacity', value: '3.2 Tbps' },
      { label: 'Forwarding Rate', value: '150K req/s' },
      { label: 'Optical Ports', value: '24x SFP28 + 2x QSFP' },
      { label: 'Port Latency', value: '<1.2ms' }
    ],
    hotspots: [
      {
        id: 'h1',
        label: 'SFP28 PORT CAGE MATRIX',
        sublabel: '24x 25G Optical Ports',
        position: [-1.5, 0.35, 0.7],
        detail: 'Precision shielded metallic optical port cages receiving ingress traffic from external clients with hardware TLS offload.'
      },
      {
        id: 'h2',
        label: 'ANODIZED PASSIVE FIN ARRAY',
        sublabel: 'Thermal Dissipation Block',
        position: [0.1, 0.65, 0],
        detail: 'Solid extruded aluminium heat-sink maintaining switching ASIC junction temperature below 68°C under full 100G packet load.'
      },
      {
        id: 'h3',
        label: 'REDUNDANT POWER BAYS',
        sublabel: 'Dual AC/DC Modules',
        position: [1.7, 0.4, -0.6],
        detail: 'Active-standby dual hot-swap power supplies ensuring uninterrupted rate limiting and JWT validation.'
      }
    ],
    specDetails: {
      pipeline: 'Optical SFP PHY → Hardware Filter → Token Bucket Ring → Backend Fabric',
      concurrency: '150,000+ requests per second peak throughput',
      latency: '1.2ms added gateway overhead',
      faultTolerance: 'Active-active multi-region failover with zero downtime'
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
  const [drawCalls, setDrawCalls] = useState<number>(14);
  const [triangles, setTriangles] = useState<number>(5200);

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

    // 2. Perspective Camera
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 3.4, 7.8);
    cameraRef.current = camera;

    // 3. Renderer Setup (threejs-performance rules)
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.6; // High visibility exposure
    rendererRef.current = renderer;

    // 4. OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = true;
    controls.minDistance = 4.0;
    controls.maxDistance = 14.0;
    controls.maxPolarAngle = Math.PI / 1.75;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 0.8;
    controlsRef.current = controls;

    // 5. Studio Lighting Rig (High-Contrast Industrial CAD Studio)
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x475569, 2.4);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(6, 10, 8);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe2e8f0, 2.2);
    fillLight.position.set(-7, 5, 5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xa5b4fc, 2.0);
    rimLight.position.set(0, 6, -8);
    scene.add(rimLight);

    // Subtle Ground Grid Plane
    const grid = new THREE.GridHelper(16, 24, 0x64748b, 0x334155);
    grid.position.y = -1.8;
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.35;
    scene.add(grid);

    // Soft Ground Radial Stage
    const stageGeo = new THREE.RingGeometry(2.5, 5.0, 64);
    const stageMat = new THREE.MeshBasicMaterial({
      color: 0x334155,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.15
    });
    const stage = new THREE.Mesh(stageGeo, stageMat);
    stage.rotation.x = Math.PI / 2;
    stage.position.y = -1.79;
    scene.add(stage);

    // Root Group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // ==========================================
    // PHYSICAL INDUSTRIAL HARDWARE 3D MODELS
    // ==========================================

    const createMat = (color: number, metal = 0.85, rough = 0.25, emissive = 0x000000, emissiveInt = 0) => {
      return new THREE.MeshStandardMaterial({
        color,
        metalness: metal,
        roughness: rough,
        emissive,
        emissiveIntensity: emissiveInt,
        wireframe: isWireframe
      });
    };

    // Helper for crisp visible CAD edge lines
    const addEdges = (mesh: THREE.Mesh, color = 0xe2e8f0, opacity = 0.75) => {
      const edgeGeo = new THREE.EdgesGeometry(mesh.geometry);
      const edgeLine = new THREE.LineSegments(
        edgeGeo,
        new THREE.LineBasicMaterial({ color, transparent: true, opacity })
      );
      mesh.add(edgeLine);
    };

    // Shared Materials (High Contrast & Visible Value Separation)
    const silverChassisMat = createMat(0x475569, 0.75, 0.35); // Brushed dark titanium
    const brushedAluminumMat = createMat(0xe2e8f0, 0.95, 0.18); // Bright silver aluminum
    const polishedSteelMat = createMat(0xf8fafc, 0.98, 0.12); // Polished steel cages
    const copperMat = createMat(0xd97706, 0.95, 0.2); // Copper heatpipes
    const darkCavityMat = createMat(0x0f172a, 0.3, 0.7); // Dark port cavity

    // --- MODEL 0: RRIMS 1U ENTERPRISE SERVER BLADE ---
    const rrimsBlade = new THREE.Group();
    rrimsBlade.name = 'rrims';

    // 0.A Chassis Substrate Tray
    const chassisGeo = new THREE.BoxGeometry(4.8, 0.16, 2.8);
    const chassis = new THREE.Mesh(chassisGeo, silverChassisMat);
    chassis.position.y = -0.08;
    addEdges(chassis, 0xe2e8f0, 0.85);
    rrimsBlade.add(chassis);

    // Chassis Lid (Separates vertically in exploded view)
    const lidGeo = new THREE.BoxGeometry(4.82, 0.04, 2.82);
    const lidMat = createMat(0x94a3b8, 0.9, 0.2);
    const lid = new THREE.Mesh(lidGeo, lidMat);
    lid.position.y = 0.85;
    lid.name = 'lid';
    addEdges(lid, 0xffffff, 0.9);
    rrimsBlade.add(lid);

    // 0.B Dual CPU Heatsinks with Layered Aluminum Fins
    const heatsinksGroup = new THREE.Group();
    heatsinksGroup.name = 'heatsinks';
    [-0.9, 0.1].forEach((posX) => {
      const hsGroup = new THREE.Group();
      hsGroup.position.set(posX, 0.35, 0);

      // Heatsink Copper Base
      const hsBase = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.1, 0.9), copperMat);
      addEdges(hsBase, 0xf59e0b, 0.8);
      hsGroup.add(hsBase);

      // Layered Aluminum Cooling Fins
      for (let f = 0; f < 8; f++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.02, 0.9), brushedAluminumMat);
        fin.position.y = 0.06 + f * 0.055;
        addEdges(fin, 0xffffff, 0.7);
        hsGroup.add(fin);
      }
      heatsinksGroup.add(hsGroup);
    });
    rrimsBlade.add(heatsinksGroup);

    // 0.C DDR5 ECC Memory Banks (8 Sticks with Gold Contacts)
    const ramGroup = new THREE.Group();
    ramGroup.name = 'ram';
    for (let r = 0; r < 8; r++) {
      const ramStick = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.35, 0.85), createMat(0x1e3a8a, 0.7, 0.3));
      ramStick.position.set(0.7 + r * 0.12, 0.22, 0);
      addEdges(ramStick, 0x60a5fa, 0.85);

      // Gold Edge Fingers
      const goldEdge = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.06, 0.85), createMat(0xf59e0b, 0.95, 0.1));
      goldEdge.position.y = -0.15;
      ramStick.add(goldEdge);

      ramGroup.add(ramStick);
    }
    rrimsBlade.add(ramGroup);

    // 0.D Front Optical Transceivers (Dual SFP28 cages)
    const sfpGroup = new THREE.Group();
    [-0.25, 0.25].forEach(offZ => {
      const cage = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.14, 0.28), polishedSteelMat);
      cage.position.set(2.2, 0.1, offZ);
      addEdges(cage, 0xffffff, 0.9);

      // Port Cavity
      const cavity = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.2), darkCavityMat);
      cavity.position.set(0.2, 0, 0);
      cage.add(cavity);

      sfpGroup.add(cage);
    });
    rrimsBlade.add(sfpGroup);

    // --- MODEL 1: STORAGE CLUSTER NODE (4-BAY NVMe SLED) ---
    const storageBlade = new THREE.Group();
    storageBlade.name = 'smart-lead';
    storageBlade.visible = false;

    // 1.A Base Chassis
    const stChassis = new THREE.Mesh(chassisGeo, silverChassisMat);
    stChassis.position.y = -0.08;
    addEdges(stChassis, 0xe2e8f0, 0.85);
    storageBlade.add(stChassis);

    // 1.B 4 Hot-Swap NVMe Drive Sleds (Bright Brushed Steel)
    const sledsGroup = new THREE.Group();
    sledsGroup.name = 'sleds';
    for (let s = 0; s < 4; s++) {
      const sled = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.35, 1.8), createMat(0x64748b, 0.85, 0.25));
      sled.position.set(-1.6 + s * 1.05, 0.24, 0.2);
      addEdges(sled, 0xe2e8f0, 0.85);

      // Silver Extraction Handle
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.06, 0.08), polishedSteelMat);
      handle.position.set(0, 0, 0.94);
      addEdges(handle, 0xffffff, 0.95);
      sled.add(handle);

      // Status indicator LED (Bright Emerald)
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.02), createMat(0x10b981, 0.4, 0.2, 0x10b981, 1.8));
      led.position.set(0.35, 0.1, 0.94);
      sled.add(led);

      sledsGroup.add(sled);
    }
    storageBlade.add(sledsGroup);

    // 1.C Triple Fan Cooling Array at the rear
    const fanGroup = new THREE.Group();
    fanGroup.name = 'fans';
    for (let f = 0; f < 3; f++) {
      const fanHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.32, 24), brushedAluminumMat);
      fanHousing.rotation.z = Math.PI / 2;
      fanHousing.position.set(-1.0 + f * 1.0, 0.25, -0.9);
      addEdges(fanHousing, 0xffffff, 0.8);
      fanGroup.add(fanHousing);
    }
    storageBlade.add(fanGroup);

    // --- MODEL 2: 100G EDGE ROUTER APPLIANCE ---
    const routerBlade = new THREE.Group();
    routerBlade.name = 'nexus-gateway';
    routerBlade.visible = false;

    // 2.A Switch Chassis (Titanium Slate + White Edges)
    const rtrChassis = new THREE.Mesh(chassisGeo, silverChassisMat);
    rtrChassis.position.y = -0.08;
    addEdges(rtrChassis, 0xe2e8f0, 0.85);
    routerBlade.add(rtrChassis);

    // 2.B Passive Top Extruded Aluminum Heatsink Array
    const rtrHsGroup = new THREE.Group();
    rtrHsGroup.name = 'routerHeatsink';
    rtrHsGroup.position.set(0, 0.3, -0.2);

    // Heatsink Base Plate
    const hsBase = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, 1.6), createMat(0x94a3b8, 0.9, 0.2));
    addEdges(hsBase, 0xffffff, 0.85);
    rtrHsGroup.add(hsBase);

    // 14 Individual Vertical Extrusion Cooling Fins (Brushed Aluminum)
    for (let i = 0; i < 14; i++) {
      const finX = -1.2 + i * 0.185;
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.38, 1.6), brushedAluminumMat);
      fin.position.set(finX, 0.2, 0);
      addEdges(fin, 0xffffff, 0.7);
      rtrHsGroup.add(fin);
    }
    routerBlade.add(rtrHsGroup);

    // 2.C 24x SFP28 Optical Port Cage Matrix (Nickel-Plated Steel + Dark Cavities)
    const portMatrixGroup = new THREE.Group();
    portMatrixGroup.name = 'portMatrix';
    for (let col = 0; col < 12; col++) {
      for (let row = 0; row < 2; row++) {
        const portCage = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.14, 0.4), polishedSteelMat);
        portCage.position.set(-1.8 + col * 0.32, 0.08 + row * 0.17, 1.2);
        addEdges(portCage, 0xffffff, 0.9);

        // Inner Optical Port Socket Cavity
        const portCavity = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.09, 0.05), darkCavityMat);
        portCavity.position.set(0, 0, 0.2);
        portCage.add(portCavity);

        // Green Link LED
        const linkLed = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.02), createMat(0x10b981, 0.5, 0.2, 0x10b981, 1.8));
        linkLed.position.set(0, 0.08, 0.2);
        portCage.add(linkLed);

        portMatrixGroup.add(portCage);
      }
    }
    routerBlade.add(portMatrixGroup);

    // 2.D Dual Redundant Power Supplies at rear (Brushed Platinum + Blue LED)
    const psuGroup = new THREE.Group();
    [-0.7, 0.7].forEach(posX => {
      const psu = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.38, 0.9), createMat(0x64748b, 0.85, 0.25));
      psu.position.set(posX, 0.25, -1.0);
      addEdges(psu, 0xe2e8f0, 0.85);

      // Handle
      const psuHandle = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.08, 0.08), polishedSteelMat);
      psuHandle.position.set(0, 0, -0.46);
      psu.add(psuHandle);

      // AC Power LED
      const psuLed = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.02), createMat(0x38bdf8, 0.5, 0.2, 0x38bdf8, 1.8));
      psuLed.position.set(0.3, 0.1, -0.46);
      psu.add(psuLed);

      psuGroup.add(psu);
    });
    routerBlade.add(psuGroup);

    // Add blades to root
    rootGroup.add(rrimsBlade);
    rootGroup.add(storageBlade);
    rootGroup.add(routerBlade);
    modelsGroupRef.current = [rrimsBlade, storageBlade, routerBlade];

    // ==========================================
    // RENDER LOOP & TELEMETRY OBSERVABILITY
    // ==========================================
    let animationFrameId: number;
    let lastTime = performance.now();
    let frameCount = 0;
    let isVisibleOnScreen = true;

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisibleOnScreen = entry.isIntersecting;
    });
    intersectionObserver.observe(container);

    const animate = (currentTime: number) => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisibleOnScreen) return;

      frameCount++;

      if (currentTime - lastTime >= 500) {
        setFps(Math.round((frameCount * 1000) / (currentTime - lastTime)));
        frameCount = 0;
        lastTime = currentTime;

        if (rendererRef.current) {
          setDrawCalls(rendererRef.current.info.render.calls);
          setTriangles(rendererRef.current.info.render.triangles);
        }
      }

      // Smooth CAD Explosion Lerp
      const targetExplosion = isExploded ? 1.0 : 0.0;
      explosionFactorRef.current += (targetExplosion - explosionFactorRef.current) * 0.08;
      const exp = explosionFactorRef.current;

      // Animate Model 0 (RRIMS Blade)
      if (rrimsBlade.visible) {
        lid.position.y = 0.85 + exp * 1.4;
        heatsinksGroup.position.y = exp * 0.7;
        ramGroup.position.y = exp * 0.5;
        rrimsBlade.rotation.y = Math.sin(currentTime * 0.0004) * 0.15;
      }

      // Animate Model 1 (Storage Blade)
      if (storageBlade.visible) {
        sledsGroup.children.forEach((sled, idx) => {
          sled.position.z = 0.2 + exp * (0.6 + idx * 0.2);
        });
        fanGroup.position.y = exp * 0.8;
        storageBlade.rotation.y = Math.sin(currentTime * 0.0004) * 0.15;
      }

      // Animate Model 2 (Router Appliance)
      if (routerBlade.visible) {
        rtrHsGroup.position.y = 0.3 + exp * 0.9;
        portMatrixGroup.position.z = 0 + exp * 0.4;
        routerBlade.rotation.y = Math.sin(currentTime * 0.0004) * 0.15;
      }

      controls.update();
      renderer.render(scene, camera);

      // Project 3D Hotspots to screen coords
      const currentHotspots = ARCHITECTURES[activeModelIndex].hotspots;
      const updatedProjected = currentHotspots.map(hs => {
        const v = new THREE.Vector3(...hs.position);
        v.y += exp * 0.5;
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

    // Responsive Resize Observer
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

    // Teardown
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      controls.dispose();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach(m => m.dispose());
          } else if (obj.material) {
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

    if (controlsRef.current && cameraRef.current) {
      cameraRef.current.position.set(0, 3.4, 7.8);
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
      className="relative py-28 bg-[#09090b] text-[#D7E2EA] border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <FadeIn delay={0.05} y={15} className="mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-white/40 block mb-2">
                04 // HARDWARE & RUNTIME TOPOLOGIES
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-mono uppercase tracking-tight text-white font-black">
                SYSTEM CAD INSPECTION
              </h2>
              <p className="mt-2 text-sm sm:text-base text-white/60 font-light max-w-2xl">
                Physical 3D inspection of production server blades, streaming inference engines, and high-frequency edge routers. Orbit 360°, expand chassis layers, or inspect hardware nodes.
              </p>
            </div>

            {/* Architecture Selector Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
              {ARCHITECTURES.map((arch, idx) => (
                <button
                  key={arch.id}
                  onClick={() => {
                    setActiveModelIndex(idx);
                    setActiveHotspot(null);
                  }}
                  className={`px-3.5 py-2 rounded-lg border transition-all cursor-pointer flex items-center gap-2 ${
                    activeModelIndex === idx
                      ? 'border-white/30 bg-white/10 text-white font-bold'
                      : 'border-white/10 bg-white/[0.02] text-white/50 hover:text-white/80'
                  }`}
                >
                  <span className="text-[10px] text-white/40 font-mono">0{idx + 1}</span>
                  <span>{arch.name}</span>
                </button>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* 3D Interactive Workbench Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

          {/* Left Column (8 cols): Interactive 3D Canvas Viewport */}
          <div className="lg:col-span-8 relative rounded-2xl border border-white/10 bg-[#0c0c0f] overflow-hidden flex flex-col min-h-[520px] sm:min-h-[580px]">

            {/* Radial Studio Spotlight Pedestal */}
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'radial-gradient(circle at 50% 50%, rgba(71, 85, 105, 0.28) 0%, rgba(12, 12, 15, 0.95) 80%)'
              }}
            />

            {/* Canvas Header HUD */}
            <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono text-white/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>CAD RUNTIME // PHYSICAL CHASSIS</span>
                </span>
                <span className="hidden sm:inline-flex px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono text-white/60">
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
                      className={`group relative flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-mono backdrop-blur-md transition-all cursor-pointer shadow-xl ${
                        isSelected
                          ? 'border-white bg-white text-black font-bold ring-2 ring-white/50'
                          : 'border-white/30 bg-[#1e293b]/95 text-white hover:border-white/70 hover:bg-[#334155]'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-black' : 'bg-emerald-400 animate-pulse'}`} />
                      <span className="font-semibold tracking-wider">{hs.label}</span>
                    </button>

                    {isSelected && (
                      <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-64 p-3 rounded-xl border border-white/20 bg-[#121216]/95 backdrop-blur-xl text-left shadow-2xl z-40">
                        <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-white/10">
                          <span className="font-mono text-[9px] uppercase tracking-wider text-white/50 font-bold">
                            {hs.sublabel}
                          </span>
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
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
                <button
                  onClick={() => setIsExploded(prev => !prev)}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all cursor-pointer ${
                    isExploded
                      ? 'border-white/40 bg-white/15 text-white font-bold'
                      : 'border-white/10 bg-white/[0.03] text-white/60 hover:text-white hover:border-white/20'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5 text-white/70" />
                  <span>{isExploded ? 'COLLAPSE CHASSIS' : 'EXPLODED CAD'}</span>
                </button>

                <button
                  onClick={() => setIsWireframe(prev => !prev)}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all cursor-pointer ${
                    isWireframe
                      ? 'border-white/40 bg-white/15 text-white font-bold'
                      : 'border-white/10 bg-white/[0.03] text-white/60 hover:text-white hover:border-white/20'
                  }`}
                >
                  <Radio className="w-3.5 h-3.5 text-white/70" />
                  <span>{isWireframe ? 'PBR SHADED' : 'WIREFRAME CAD'}</span>
                </button>

                <button
                  onClick={() => setAutoRotate(prev => !prev)}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all cursor-pointer ${
                    autoRotate
                      ? 'border-white/30 bg-white/10 text-white'
                      : 'border-white/10 bg-white/[0.03] text-white/60 hover:text-white hover:border-white/20'
                  }`}
                >
                  <RotateCw className="w-3.5 h-3.5 text-white/70" />
                  <span>{autoRotate ? 'ROTATE ON' : 'PAUSED'}</span>
                </button>
              </div>

              <div className="font-mono text-[10px] text-white/40 tracking-wider">
                DRAG TO ORBIT · SCROLL TO ZOOM
              </div>
            </div>

          </div>

          {/* Right Column (4 cols): System Architecture Telemetry & Specs */}
          <div className="lg:col-span-4 rounded-2xl border border-white/10 bg-[#0c0c0f] p-6 flex flex-col justify-between space-y-6">

            {/* Architecture Details */}
            <div className="space-y-5">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-white/40 font-bold block mb-1">
                  TOPOLOGY // {activeModel.category}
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
                <span className="font-mono text-[10px] uppercase tracking-widest text-white/40 font-bold block">
                  PRODUCTION TOPOLOGY
                </span>

                <div className="space-y-2 text-xs font-mono text-white/80">
                  <div className="flex items-start gap-2">
                    <span className="text-white/40 font-bold mt-0.5">◆</span>
                    <div>
                      <strong className="text-white/40 block text-[10px] uppercase">PIPELINE:</strong>
                      <span className="text-white/90 text-[11px] leading-tight">{activeModel.specDetails.pipeline}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="text-white/40 font-bold mt-0.5">◆</span>
                    <div>
                      <strong className="text-white/40 block text-[10px] uppercase">CONCURRENCY & SCALE:</strong>
                      <span className="text-white/90 text-[11px] leading-tight">{activeModel.specDetails.concurrency}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="text-white/40 font-bold mt-0.5">◆</span>
                    <div>
                      <strong className="text-white/40 block text-[10px] uppercase">LATENCY PROFILE:</strong>
                      <span className="text-white/90 text-[11px] leading-tight">{activeModel.specDetails.latency}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="text-white/40 font-bold mt-0.5">◆</span>
                    <div>
                      <strong className="text-white/40 block text-[10px] uppercase">FAILOVER PROTOCOL:</strong>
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
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white font-mono text-xs uppercase tracking-wider transition-all hover:border-white/30 cursor-pointer group"
              >
                <span>INSPECT PRODUCTION REPOSITORY</span>
                <ExternalLink className="w-3.5 h-3.5 text-white/50 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
