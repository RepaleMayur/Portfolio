import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type Lenis from 'lenis';
import { FadeIn } from './FadeIn';
import { ArrowUpRight } from 'lucide-react';

const QUESTIONS = [
  'HAVE A PROJECT IN MIND?',
  'NEED A SCALABLE API?',
  'NEED PRODUCTION AI?',
  'NEED REAL-TIME SYSTEMS?',
  'NEED CLEAN ARCHITECTURE?',
];

export const ContactSection: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const stageRef = useRef<HTMLDivElement>(null);
  const questionWrapperRef = useRef<HTMLParagraphElement>(null);
  const answerWrapperRef = useRef<HTMLParagraphElement>(null);
  const questionTextRef = useRef<HTMLSpanElement>(null);
  const answerTextRef = useRef<HTMLSpanElement>(null);
  const cordSvgRef = useRef<SVGSVGElement>(null);
  const cordLineRef = useRef<SVGLineElement>(null);
  const cordDotRef = useRef<SVGCircleElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const grabRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const telemetryRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const container = stageRef.current;
    const qWrap = questionWrapperRef.current;
    const aWrap = answerWrapperRef.current;
    const qSpan = questionTextRef.current;
    const aSpan = answerTextRef.current;
    const cordSvg = cordSvgRef.current;
    const cordLine = cordLineRef.current;
    const cordDot = cordDotRef.current;
    const shadowEl = shadowRef.current;
    const grabEl = grabRef.current;
    const canvas = canvasRef.current;
    const telemetryEl = telemetryRef.current;

    if (
      !container ||
      !qWrap ||
      !aWrap ||
      !qSpan ||
      !aSpan ||
      !cordSvg ||
      !cordLine ||
      !cordDot ||
      !shadowEl ||
      !grabEl ||
      !canvas
    ) {
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      container.classList.add('pd-still');
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    // 1. Scene & 1:1 Screen-Space Orthographic Camera
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(0, 1, 0, -1, -2000, 2000);

    // 2. Studio Environment Scene for Realistic Clearcoat Reflections
    const envScene = new THREE.Scene();
    const envDome = new THREE.Mesh(
      new THREE.SphereGeometry(50, 32, 16),
      new THREE.MeshBasicMaterial({ color: 0x111111, side: THREE.BackSide })
    );
    envScene.add(envDome);

    const addStudioPanel = (w: number, h: number, pos: [number, number, number], intensity: number) => {
      const panel = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(0xffffff).multiplyScalar(intensity),
          side: THREE.DoubleSide,
        })
      );
      panel.position.set(...pos);
      panel.lookAt(0, 0, 0);
      envScene.add(panel);
      return panel;
    };

    addStudioPanel(30, 10, [-10, 22, 16], 5.0);
    addStudioPanel(6, 30, [24, 0, 10], 2.2);
    addStudioPanel(40, 14, [0, -20, 10], 1.1);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(envScene, 0.03);
    scene.environment = envRT.texture;

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.2);
    keyLight.position.set(-1, 2, 3);
    scene.add(keyLight);

    // 3. Extruded 3D Squircle Tile Geometry
    const squircleShape = new THREE.Shape();
    squircleShape.moveTo(-0.26, -0.5);
    squircleShape.lineTo(0.26, -0.5);
    squircleShape.quadraticCurveTo(0.5, -0.5, 0.5, -0.26);
    squircleShape.lineTo(0.5, 0.26);
    squircleShape.quadraticCurveTo(0.5, 0.5, 0.26, 0.5);
    squircleShape.lineTo(-0.26, 0.5);
    squircleShape.quadraticCurveTo(-0.5, 0.5, -0.5, 0.26);
    squircleShape.lineTo(-0.5, -0.26);
    squircleShape.quadraticCurveTo(-0.5, -0.5, -0.26, -0.5);

    const tileGeo = new THREE.ExtrudeGeometry(squircleShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.07,
      bevelSize: 0.07,
      bevelSegments: 8,
      curveSegments: 24,
    });
    tileGeo.translate(0, 0, -0.08);

    // Warm Stone Ceramic Material (#E8E2D6) matching Maison Lune palette
    const tileMat = new THREE.MeshPhysicalMaterial({
      color: 0xe8e2d6,
      roughness: 0.28,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.3,
    });

    // Crisp 512x512 Front Monogram Canvas Texture
    const faceCanvas = document.createElement('canvas');
    faceCanvas.width = 512;
    faceCanvas.height = 512;
    const faceTex = new THREE.CanvasTexture(faceCanvas);
    faceTex.colorSpace = THREE.SRGBColorSpace;
    faceTex.anisotropy = 8;

    const drawMonogram = () => {
      const ctx = faceCanvas.getContext('2d');
      if (!ctx) return;
      ctx.clearRect(0, 0, 512, 512);

      // Clean bold "MR" monogram in #111111
      ctx.fillStyle = '#111111';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 215px Kanit, system-ui, sans-serif';
      ctx.fillText('MR', 256, 264);

      faceTex.needsUpdate = true;
    };
    drawMonogram();

    const faceMat = new THREE.MeshPhysicalMaterial({
      map: faceTex,
      transparent: true,
      roughness: 0.35,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: faceTex,
      emissiveIntensity: 0.2,
    });

    const facePlaneGeo = new THREE.PlaneGeometry(0.86, 0.86);
    const faceMesh = new THREE.Mesh(facePlaneGeo, faceMat);
    faceMesh.position.z = 0.155;

    // Top Suspension Ring (warm muted stone)
    const ringGeo = new THREE.TorusGeometry(0.07, 0.022, 12, 32);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xb0a99d,
      roughness: 0.3,
      metalness: 0.6,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(0, 0.6, 0);

    const tileGroup = new THREE.Group();
    tileGroup.add(new THREE.Mesh(tileGeo, tileMat), faceMesh, ringMesh);
    scene.add(tileGroup);

    const ringAttachLocal = new THREE.Vector3(0, 0.67, 0);

    // 4. Layout & Geometry Metrics
    let width = 1;
    let height = 1;
    let isMobile = false;
    let pivot = { x: 0, y: 0 };
    let cordLength = 0;
    let maxAngle = 0;
    let tileSize = 80;
    let textBounds: { l: number; r: number; t: number; b: number } | null = null;

    const getRangeRect = (el: HTMLElement) => {
      const range = document.createRange();
      range.selectNodeContents(el);
      return range.getBoundingClientRect();
    };

    const getTileSize = () => {
      return Math.min(
        isMobile ? Math.min(0.22 * width, 88) : Math.min(Math.max(0.088 * width, 96), 146),
        0.16 * height
      );
    };

    const getPivotY = () => -height * (isMobile ? 1.85 : 1.15);

    const measureTextBounds = (): { l: number; r: number; t: number; b: number } => {
      const rect = container.getBoundingClientRect();
      const savedText = qSpan.textContent;
      let l = 1e9;
      let r = -1e9;
      let t = 1e9;
      let b = -1e9;

      const expand = (box: DOMRect) => {
        l = Math.min(l, box.left - rect.left);
        r = Math.max(r, box.right - rect.left);
        t = Math.min(t, box.top - rect.top);
        b = Math.max(b, box.bottom - rect.top);
      };

      for (const q of QUESTIONS) {
        qSpan.textContent = q;
        expand(getRangeRect(qSpan));
      }
      qSpan.textContent = savedText;
      expand(getRangeRect(aSpan));

      const measured = { l, r, t, b };
      textBounds = measured;
      return measured;
    };

    const updateLayout = (snap: boolean) => {
      tileSize = getTileSize();

      if (!textBounds) {
        let shrink = 1;
        container.style.setProperty('--pd-shrink', '1');
        for (let iter = 0; iter < 8; iter++) {
          const measured = measureTextBounds();
          const tSize = getTileSize();
          const pY = getPivotY();
          const len = measured.b + 1.05 * tSize - pY;
          const clearancePad = isMobile ? 20 : 38;
          const angleNeeded = Math.atan(
            (Math.max(width / 2 - measured.l, measured.r - width / 2) + clearancePad) /
              (measured.t - pY)
          );
          const angleLimit = Math.asin(Math.min(0.98, (width / 2 - tSize * (isMobile ? 0.5 : 0.7)) / len));
          const footTop = height - (isMobile ? 64 : 74);
          const bottomEdge = measured.b + 1.55 * tSize;

          if (angleNeeded <= angleLimit && bottomEdge <= footTop) break;

          const scaleX = angleNeeded > angleLimit ? Math.tan(angleLimit) / Math.tan(angleNeeded) : 1;
          const scaleY =
            bottomEdge > footTop
              ? Math.max(0.35, (footTop - 1.55 * tSize - measured.t) / Math.max(1, measured.b - measured.t))
              : 1;

          shrink = Math.max(0.35, shrink * Math.max(0.6, Math.min(scaleX, scaleY)) * 0.98);
          container.style.setProperty('--pd-shrink', String(shrink));
          if (shrink <= 0.35) {
            measureTextBounds();
            break;
          }
        }
      }

      const bounds = textBounds || { l: width * 0.2, r: width * 0.8, t: height * 0.25, b: height * 0.6 };
      pivot = { x: width / 2, y: getPivotY() };

      const targetLen = bounds.b + 1.05 * tileSize - pivot.y;
      const clearancePad = isMobile ? 20 : 38;
      let targetAngle = Math.atan(
        (Math.max(width / 2 - bounds.l, bounds.r - width / 2) + clearancePad) /
          (bounds.t - pivot.y)
      );
      targetAngle = Math.min(
        targetAngle,
        Math.asin(Math.min(0.98, (width / 2 - tileSize * (isMobile ? 0.45 : 0.65)) / targetLen))
      );

      cordLength = snap || !cordLength ? targetLen : cordLength + (targetLen - cordLength) * 0.15;
      maxAngle = snap || !maxAngle ? targetAngle : maxAngle + (targetAngle - maxAngle) * 0.15;
    };

    const handleResize = () => {
      width = container.clientWidth || 1;
      height = container.clientHeight || 1;
      isMobile = width < 700;
      textBounds = null;

      renderer.setSize(width, height, false);
      camera.left = 0;
      camera.right = width;
      camera.top = 0;
      camera.bottom = -height;
      camera.updateProjectionMatrix();

      cordSvg.setAttribute('viewBox', `0 0 ${width} ${height}`);
      updateLayout(true);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const onFontsLoaded = () => {
      textBounds = null;
      drawMonogram();
      handleResize();
    };
    document.fonts?.addEventListener?.('loadingdone', onFontsLoaded);
    document.fonts?.ready.then(() => {
      if (isAlive) onFontsLoaded();
    });

    // 5. Knife-Edge Polygon Clip-Path Math
    const computeHalfPlaneClip = (dirX: number, dirY: number, flipSide: boolean) => {
      const corners: [number, number][] = [
        [0, 0],
        [width, 0],
        [width, height],
        [0, height],
      ];
      const poly: [number, number][] = [];
      const sideSign = flipSide ? -1 : 1;
      const evalPlane = (px: number, py: number) =>
        (dirX * (py - pivot.y) - dirY * (px - pivot.x)) * sideSign;

      for (let i = 0; i < 4; i++) {
        const curr = corners[i];
        const next = corners[(i + 1) % 4];
        const dCurr = evalPlane(curr[0], curr[1]);
        const dNext = evalPlane(next[0], next[1]);

        if (dCurr >= 0) poly.push(curr);
        if (dCurr >= 0 !== dNext >= 0) {
          const t = dCurr / (dCurr - dNext);
          poly.push([curr[0] + (next[0] - curr[0]) * t, curr[1] + (next[1] - curr[1]) * t]);
        }
      }

      return poly.length
        ? `polygon(${poly.map(([px, py]) => `${px.toFixed(1)}px ${py.toFixed(1)}px`).join(',')})`
        : 'polygon(0 0,0 0,0 0)';
    };

    // 6. Physics & Interactive Pointer Dragging (Lenis-coupled + sub-stepped exponential smoothing)
    let phase = 0;
    let displacement = 0;
    let springVel = 0;
    let currentAngle = 0;
    let smoothedAngle = 0;
    let angularVel = 0;
    let smoothedVel = 0;
    let prevSign = 1;
    let questionIdx = 0;
    let dragState: { theta: number } | null = null;
    let dragHistory: { t: number; a: number }[] = [];

    // Frame-rate independent exponential damp (same interpolation model used by Lenis)
    const damp = (current: number, target: number, lambda: number, dt: number) =>
      current + (target - current) * (1 - Math.exp(-lambda * dt));

    // Couple Lenis scroll velocity into pendulum inertia for extra-smooth transitions
    const lenis = (window as unknown as { lenis?: Lenis }).lenis;
    const onLenisScroll = ({ velocity }: { velocity: number }) => {
      if (!dragState && isVisible && !prefersReducedMotion) {
        springVel = Math.max(-6, Math.min(6, springVel + velocity * 0.0022));
      }
    };
    lenis?.on('scroll', onLenisScroll);

    const onPointerDown = (e: PointerEvent) => {
      dragState = { theta: smoothedAngle };
      dragHistory = [];
      grabEl.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragState) return;
      const rect = container.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      dragState.theta = Math.atan2(px - pivot.x, py - pivot.y);
      dragHistory.push({ t: performance.now(), a: dragState.theta });
      if (dragHistory.length > 6) dragHistory.shift();
    };

    const onPointerUp = () => {
      if (!dragState) return;
      const releaseVel =
        dragHistory.length > 1
          ? (dragHistory[dragHistory.length - 1].a - dragHistory[0].a) /
            Math.max(0.016, (dragHistory[dragHistory.length - 1].t - dragHistory[0].t) / 1000)
          : 0;
      dragState = null;
      springVel = Math.max(-9.5, Math.min(9.5, releaseVel));
    };

    grabEl.addEventListener('pointerdown', onPointerDown);
    grabEl.addEventListener('pointermove', onPointerMove);
    grabEl.addEventListener('pointerup', onPointerUp);
    grabEl.addEventListener('pointercancel', onPointerUp);

    // 7. Render & Physics Loop
    let isVisible = true;
    let isAlive = true;
    let rafId = 0;
    let lastTime = performance.now();

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && !rafId && isAlive) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    });
    intersectionObserver.observe(container);

    const tick = (now: number) => {
      rafId = 0;
      if (!isVisible || !isAlive) return;

      const dt = Math.min(0.033, (now - lastTime) / 1000);
      lastTime = now;

      updateLayout(false);

      // Smooth harmonic oscillation with natural readable dwell at swing extremes (~4.4s period)
      phase += (2 * Math.PI * dt) / 4.4;
      const shapedWave = Math.tanh(1.65 * Math.sin(phase)) / Math.tanh(1.65);
      const baseAngle = prefersReducedMotion ? 0 : maxAngle * shapedWave;

      // 4x sub-stepped damped spring solver for deterministic, zero-jitter physics
      if (dragState) {
        displacement = dragState.theta - baseAngle;
        springVel = 0;
      } else {
        const subSteps = 4;
        const subDt = dt / subSteps;
        for (let s = 0; s < subSteps; s++) {
          springVel += (-10.5 * displacement - 0.36 * springVel) * subDt;
          displacement += springVel * subDt;
        }
      }

      const prevSmoothedAngle = smoothedAngle;
      currentAngle = Math.max(-1.2, Math.min(1.2, baseAngle + displacement));
      // Lenis-style exponential damping eliminates raw pointer & framerate jitter
      smoothedAngle = damp(smoothedAngle, currentAngle, dragState ? 26 : 16, dt);
      angularVel = (smoothedAngle - prevSmoothedAngle) / Math.max(1e-4, dt);
      smoothedVel = damp(smoothedVel, angularVel, 14, dt);

      // Position & Aerodynamic 3D Banking
      const bobX = pivot.x + Math.sin(smoothedAngle) * cordLength;
      const bobY = pivot.y + Math.cos(smoothedAngle) * cordLength;

      tileGroup.position.set(bobX, -bobY, 0);
      tileGroup.scale.setScalar(tileSize);
      tileGroup.rotation.set(
        0.1 + 0.028 * smoothedVel,
        -(0.45 * smoothedAngle) + 0.07 * smoothedVel,
        smoothedAngle
      );
      tileGroup.updateMatrixWorld();

      // Connect SVG cord to top ring in world space
      const worldRing = ringAttachLocal.clone().applyMatrix4(tileGroup.matrixWorld);
      const endX = worldRing.x;
      const endY = -worldRing.y;

      cordLine.setAttribute('x1', String(pivot.x));
      cordLine.setAttribute('y1', String(pivot.y));
      cordLine.setAttribute('x2', String(endX));
      cordLine.setAttribute('y2', String(endY));
      cordDot.setAttribute('cx', String(endX));
      cordDot.setAttribute('cy', String(endY));

      // Compute real-time knife-edge clip path along the cord vector
      const dist = Math.hypot(endX - pivot.x, endY - pivot.y) || 1;
      const dirX = (endX - pivot.x) / dist;
      const dirY = (endY - pivot.y) / dist;

      qWrap.style.clipPath = computeHalfPlaneClip(dirX, dirY, true);
      aWrap.style.clipPath = computeHalfPlaneClip(dirX, dirY, false);

      // Cycle question seamlessly at swing reversal peak
      const velSign = Math.sign(smoothedVel);
      if (velSign < 0 && prevSign > 0 && smoothedAngle > 0.55 * maxAngle && !dragState) {
        questionIdx = (questionIdx + 1) % QUESTIONS.length;
        qSpan.textContent = QUESTIONS[questionIdx];
      }
      if (velSign) prevSign = velSign;

      // Update floor shadow & pointer grab box
      shadowEl.style.width = `${1.1 * tileSize}px`;
      shadowEl.style.height = `${1.1 * tileSize}px`;
      shadowEl.style.transform = `translate(${bobX - 0.27 * tileSize}px, ${bobY - 0.13 * tileSize}px) rotate(${smoothedAngle}rad)`;

      grabEl.style.width = `${1.35 * tileSize}px`;
      grabEl.style.height = `${1.35 * tileSize}px`;
      grabEl.style.transform = `translate(${bobX - 0.675 * tileSize}px, ${bobY - 0.675 * tileSize}px)`;

      // Live physics telemetry readout (no React re-renders)
      if (telemetryEl) {
        const deg = ((smoothedAngle * 180) / Math.PI).toFixed(1);
        const signedDeg = smoothedAngle >= 0 ? `+${deg}` : deg;
        telemetryEl.textContent = `θ: ${signedDeg}° · ω: ${smoothedVel.toFixed(2)} rad/s`;
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    };

    qSpan.textContent = QUESTIONS[0];
    handleResize();
    container.classList.add('pd-on');
    rafId = requestAnimationFrame(tick);

    return () => {
      isAlive = false;
      cancelAnimationFrame(rafId);
      lenis?.off('scroll', onLenisScroll);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      document.fonts?.removeEventListener?.('loadingdone', onFontsLoaded);
      grabEl.removeEventListener('pointerdown', onPointerDown);
      grabEl.removeEventListener('pointermove', onPointerMove);
      grabEl.removeEventListener('pointerup', onPointerUp);
      grabEl.removeEventListener('pointercancel', onPointerUp);
      tileGeo.dispose();
      tileMat.dispose();
      facePlaneGeo.dispose();
      faceMat.dispose();
      faceTex.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      envDome.geometry.dispose();
      (envDome.material as THREE.Material).dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section
      id="contact"
      className="bg-[#09090B] text-[#D7E2EA] relative z-10 pb-16 section-deferred"
    >
      {/* Interactive Hanging Pendulum CTA Stage (Full-Screen #111111 + Warm Stone #E8E2D6) */}
      <div
        ref={stageRef}
        aria-label="Interactive Contact CTA with 3D Pendulum"
        className="relative w-full h-[100svh] min-h-[620px] bg-[#111111] overflow-hidden select-none border-b border-white/10"
        style={{ '--pd-shrink': '1' } as React.CSSProperties}
      >
        {/* Subtle Overhead Vignette Studio Glow */}
        <div
          className="absolute inset-0 pointer-events-none z-[1]"
          style={{
            background:
              'radial-gradient(120% 80% at 50% 40%, rgba(255, 255, 255, 0.06) 0%, rgba(17, 17, 17, 0) 55%, rgba(0, 0, 0, 0.35) 100%)',
          }}
        />

        {/* Dual-State Knife-Edge Split Typography */}
        <div className="absolute inset-0 z-[2] pointer-events-none">
          <p
            ref={questionWrapperRef}
            className="absolute inset-0 grid place-items-center text-center m-0 px-[6%] pb-[12vh] uppercase font-black tracking-[-0.04em] leading-[0.88] text-[#A1A1AA] will-change-[clip-path]"
            style={{
              fontSize: 'calc(clamp(48px, 10vw, 168px) * var(--pd-shrink, 1))',
            }}
          >
            <span ref={questionTextRef} className="block max-w-[11ch]">
              {QUESTIONS[0]}
            </span>
          </p>

          <p
            ref={answerWrapperRef}
            className="pd-a absolute inset-0 grid place-items-center text-center m-0 px-[6%] pb-[12vh] uppercase font-black tracking-[-0.04em] leading-[0.88] text-white will-change-[clip-path]"
            style={{
              fontSize: 'calc(clamp(48px, 10vw, 168px) * var(--pd-shrink, 1))',
            }}
          >
            <span ref={answerTextRef} className="block max-w-[10ch] text-white">
              LET&apos;S <span className="text-[#EF53DE]">TALK ↗</span>
            </span>
          </p>
        </div>

        {/* Clickable CTA Target */}
        <a
          href="mailto:mayurrepale55@gmail.com"
          aria-label="Let's talk — send email to Mayur Repale"
          className="absolute inset-x-[8%] top-[18%] bottom-[26%] z-[3] cursor-pointer"
        />

        {/* Ambient Shadow Under Tile */}
        <div
          ref={shadowRef}
          aria-hidden="true"
          className="absolute top-0 left-0 w-px h-px rounded-[30%] pointer-events-none z-[2] will-change-transform"
          style={{
            background: 'rgba(0, 0, 0, 0.5)',
            filter: 'blur(22px)',
          }}
        />

        {/* SVG Tension Cord */}
        <svg
          ref={cordSvgRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none z-[4] overflow-visible"
        >
          <line
            ref={cordLineRef}
            stroke="#B8B2A6"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle ref={cordDotRef} r="3.4" fill="#B8B2A6" />
        </svg>

        {/* Three.js WebGL Canvas for the Hanging 3D Tile */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full block pointer-events-none z-[5]"
        />

        {/* Interactive Pointer Grab Target */}
        <span
          ref={grabRef}
          aria-hidden="true"
          data-cursor="GRAB"
          className="absolute top-0 left-0 w-px h-px rounded-[30%] z-[6] cursor-grab active:cursor-grabbing touch-none"
        />

        {/* Bottom Engineering Telemetry & Interaction Hint */}
        <div className="absolute inset-x-0 bottom-5 sm:bottom-6 px-6 sm:px-12 z-[6] pointer-events-none flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[10px] sm:text-xs uppercase tracking-widest text-white/40 max-w-6xl mx-auto">
          <span className="hidden md:inline-block">
            THREE.JS + SPRING SOLVER
          </span>
          <span className="text-white/65 font-bold">
            GRAB &amp; FLICK THE PENDULUM · CLICK TO EMAIL
          </span>
          <span ref={telemetryRef} className="tabular-nums text-white/55 font-bold">
            θ: +0.0° · ω: 0.00 rad/s
          </span>
        </div>
      </div>

      {/* Direct Contact Links Grid & Footer */}
      <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-16 pt-12 sm:pt-16">
        <FadeIn delay={0.05} y={15} className="mb-16 sm:mb-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8 font-mono text-xs sm:text-sm uppercase tracking-widest">
            <div>
              <span className="text-white/40 block mb-2 font-bold">EMAIL</span>
              <a
                href="mailto:mayurrepale55@gmail.com"
                className="text-white hover:text-[#EF53DE] transition-colors font-bold block break-all text-[11px] sm:text-sm"
              >
                mayurrepale55@gmail.com
              </a>
            </div>

            <div>
              <span className="text-white/40 block mb-2 font-bold">PHONE</span>
              <a
                href="tel:+919834486575"
                className="text-white hover:text-[#EF53DE] transition-colors font-bold block"
              >
                +91 98344 86575
              </a>
            </div>

            <div>
              <span className="text-white/40 block mb-2 font-bold">LINKEDIN</span>
              <a
                href="https://www.linkedin.com/in/mayur-repale-969683225"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#EF53DE] transition-colors font-bold inline-flex items-center gap-1"
              >
                <span>LINKEDIN</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div>
              <span className="text-white/40 block mb-2 font-bold">GITHUB</span>
              <a
                href="https://github.com/RepaleMayur"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#EF53DE] transition-colors font-bold inline-flex items-center gap-1"
              >
                <span>GITHUB</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </FadeIn>

        {/* Minimal Editorial Footer */}
        <footer className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 font-mono text-xs uppercase tracking-widest text-white/50">
          <div>
            MAYUR REPALE — FULL STACK ENGINEER — PUNE, MAHARASHTRA, INDIA
          </div>
          <div>
            © {currentYear} ALL RIGHTS RESERVED
          </div>
        </footer>
      </div>
    </section>
  );
};
