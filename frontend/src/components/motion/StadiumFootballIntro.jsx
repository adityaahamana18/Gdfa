import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

/**
 * Generates authentic black-and-white truncated-icosahedron (12 pentagons + 20 hexagons)
 * PBR textures (albedo color map, leather seam bump map, and roughness map) on offscreen canvases.
 * Runs locally in ~15-25ms with zero network requests.
 */
function createSoccerBallTextures() {
  const width = 1024;
  const height = 512;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = width;
  colorCanvas.height = height;
  const colorCtx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bumpCtx = bumpCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = width;
  roughCanvas.height = height;
  const roughCtx = roughCanvas.getContext('2d');

  const colorImg = colorCtx.createImageData(width, height);
  const bumpImg = bumpCtx.createImageData(width, height);
  const roughImg = roughCtx.createImageData(width, height);

  const cData = colorImg.data;
  const bData = bumpImg.data;
  const rData = roughImg.data;

  // Build exact dual icosahedron (12 pentagon centers) + dodecahedron (20 hexagon centers) seeds
  const phi = (1 + Math.sqrt(5)) / 2;
  const normalize = (x, y, z) => {
    const len = Math.hypot(x, y, z);
    return [x / len, y / len, z / len];
  };

  const seeds = [];
  // 0..11: Pentagon centers (icosahedron vertices)
  for (const s1 of [-1, 1]) {
    for (const s2 of [-1, 1]) {
      seeds.push(normalize(s1, s2 * phi, 0));
      seeds.push(normalize(0, s1, s2 * phi));
      seeds.push(normalize(s2 * phi, 0, s1));
    }
  }
  // 12..31: Hexagon centers (dodecahedron vertices)
  for (const s1 of [-1, 1]) {
    for (const s2 of [-1, 1]) {
      for (const s3 of [-1, 1]) {
        seeds.push(normalize(s1, s2, s3));
      }
      seeds.push(normalize(0, s1 / phi, s2 * phi));
      seeds.push(normalize(s1 / phi, s2 * phi, 0));
      seeds.push(normalize(s2 * phi, 0, s1 / phi));
    }
  }

  // Flatten seed coordinates for tight inner-loop performance
  const sx = new Float32Array(32);
  const sy = new Float32Array(32);
  const sz = new Float32Array(32);
  for (let i = 0; i < 32; i++) {
    sx[i] = seeds[i][0];
    sy[i] = seeds[i][1];
    sz[i] = seeds[i][2];
  }

  // Precompute spherical coordinate lookup per row/col
  const cosTheta = new Float32Array(height);
  const sinTheta = new Float32Array(height);
  for (let y = 0; y < height; y++) {
    const theta = ((y + 0.5) / height) * Math.PI;
    cosTheta[y] = Math.cos(theta);
    sinTheta[y] = Math.sin(theta);
  }

  const cosPhi = new Float32Array(width);
  const sinPhi = new Float32Array(width);
  for (let x = 0; x < width; x++) {
    const p = ((x + 0.5) / width) * Math.PI * 2;
    cosPhi[x] = Math.cos(p);
    sinPhi[x] = Math.sin(p);
  }

  for (let y = 0; y < height; y++) {
    const st = sinTheta[y];
    const ct = cosTheta[y];
    const rowOffset = y * width;

    for (let x = 0; x < width; x++) {
      const px = st * cosPhi[x];
      const py = ct;
      const pz = st * sinPhi[x];

      let best1 = -2;
      let best2 = -2;
      let bestIdx = 0;

      for (let i = 0; i < 32; i++) {
        const dot = px * sx[i] + py * sy[i] + pz * sz[i];
        if (dot > best1) {
          best2 = best1;
          best1 = dot;
          bestIdx = i;
        } else if (dot > best2) {
          best2 = dot;
        }
      }

      const seamDist = best1 - best2;
      const isPentagon = bestIdx < 12;

      // Deterministic fine leather micro-grain noise
      const n = ((Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1 + 1) % 1;
      const grain = (n - 0.5) * 12;

      // Seam groove & rounded leather panel pillow bevel
      let seamShade = 1.0;
      let bumpVal = 215 + grain * 1.4;
      let roughVal = isPentagon ? 82 : 72;

      if (seamDist < 0.0042) {
        // Deep stitched groove
        const t = seamDist / 0.0042;
        seamShade = 0.22 + 0.55 * t;
        bumpVal = 40 + 90 * t;
        roughVal = 205;
      } else if (seamDist < 0.015) {
        // Cushioned leather bevel curving into the seam
        const t = (seamDist - 0.0042) / (0.015 - 0.0042);
        const smooth = t * t * (3 - 2 * t);
        seamShade = 0.77 + 0.23 * smooth;
        bumpVal = 130 + 85 * smooth + grain;
        roughVal = (isPentagon ? 82 : 72) + (1 - smooth) * 45;
      }

      const idx = (rowOffset + x) * 4;
      if (isPentagon) {
        // Deep charcoal-black leather panels (retains floodlight specular)
        const baseR = (26 + grain * 0.45) * seamShade;
        const baseG = (30 + grain * 0.45) * seamShade;
        const baseB = (36 + grain * 0.45) * seamShade;
        cData[idx] = Math.max(0, Math.min(255, baseR));
        cData[idx + 1] = Math.max(0, Math.min(255, baseG));
        cData[idx + 2] = Math.max(0, Math.min(255, baseB));
      } else {
        // Crisp match-ball white leather panels
        const base = (242 + grain * 0.5) * seamShade;
        cData[idx] = Math.max(0, Math.min(255, base));
        cData[idx + 1] = Math.max(0, Math.min(255, base + 1));
        cData[idx + 2] = Math.max(0, Math.min(255, base + 3));
      }
      cData[idx + 3] = 255;

      const bClamped = Math.max(0, Math.min(255, bumpVal));
      bData[idx] = bClamped;
      bData[idx + 1] = bClamped;
      bData[idx + 2] = bClamped;
      bData[idx + 3] = 255;

      const rClamped = Math.max(0, Math.min(255, roughVal + grain * 0.6));
      rData[idx] = rClamped;
      rData[idx + 1] = rClamped;
      rData[idx + 2] = rClamped;
      rData[idx + 3] = 255;
    }
  }

  colorCtx.putImageData(colorImg, 0, 0);
  bumpCtx.putImageData(bumpImg, 0, 0);
  roughCtx.putImageData(roughImg, 0, 0);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  const roughnessMap = new THREE.CanvasTexture(roughCanvas);

  return { map, bumpMap, roughnessMap };
}

/**
 * Radial motion speed streaks + floating stadium floodlight particles in 3D space.
 */
const StadiumAtmosphere = ({ progressRef }) => {
  const pointsRef = useRef(null);
  const streaksRef = useRef(null);

  const particlePositions = useMemo(() => {
    const count = 90;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = -Math.random() * 34 + 2;
    }
    return arr;
  }, []);

  const streakPositions = useMemo(() => {
    const count = 26;
    const arr = new Float32Array(count * 6);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (i % 3) * 0.15;
      const radius = 1.85 + (i % 4) * 0.65;
      const z = -2 - (i % 5) * 3.5;
      const len = 1.6 + (i % 3) * 0.8;
      arr[i * 6] = Math.cos(angle) * radius;
      arr[i * 6 + 1] = Math.sin(angle) * radius;
      arr[i * 6 + 2] = z;
      arr[i * 6 + 3] = Math.cos(angle) * (radius * 1.15);
      arr[i * 6 + 4] = Math.sin(angle) * (radius * 1.15);
      arr[i * 6 + 5] = z + len;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    const p = progressRef.current;
    const dt = Math.min(delta, 0.05);

    if (pointsRef.current) {
      pointsRef.current.rotation.z += dt * 0.04;
      pointsRef.current.position.z = p * 5;
    }

    if (streaksRef.current) {
      const speedPhase = p > 0.42 && p < 1.0 ? Math.sin(((p - 0.42) / 0.58) * Math.PI) : 0;
      streaksRef.current.material.opacity = speedPhase * 0.52;
      streaksRef.current.position.z = ((p * 26) % 10) - 2;
    }
  });

  return (
    <>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.07}
          color="#a7f3d0"
          transparent
          opacity={0.45}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <lineSegments ref={streaksRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[streakPositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#e2e8f0" transparent opacity={0} depthWrite={false} />
      </lineSegments>
    </>
  );
};

/**
 * 3D Stadium Scene with floodlights, turf pitch plane, and hero 3D football
 * accelerating from deep stadium out toward the viewer's camera.
 */
const StadiumBallScene = ({ onImpact, onBallClear }) => {
  const ballRef = useRef(null);
  const echo1Ref = useRef(null);
  const echo2Ref = useRef(null);
  const shadowRef = useRef(null);
  const ballMatRef = useRef(null);
  const echo1MatRef = useRef(null);
  const echo2MatRef = useRef(null);
  const shadowMatRef = useRef(null);

  const progressRef = useRef(0);
  const elapsedRef = useRef(0);
  const impactedRef = useRef(false);
  const clearedRef = useRef(false);

  const { camera, size } = useThree();
  const textures = useMemo(() => createSoccerBallTextures(), []);

  useEffect(() => {
    return () => {
      textures.map.dispose();
      textures.bumpMap.dispose();
      textures.roughnessMap.dispose();
    };
  }, [textures]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    elapsedRef.current += dt;
    const t = elapsedRef.current;

    // 0.00s - 0.14s: Distant stadium reveal; 0.14s - 1.52s: Rapid 3D launch to camera
    const launchStart = 0.14;
    const launchDur = 1.38;
    const rawP = Math.max(0, Math.min(1, (t - launchStart) / launchDur));
    progressRef.current = rawP;

    // Cubic-in-out / exponential surge so it accelerates fiercely into the screen
    const zCurve = Math.pow(rawP, 2.25);

    // Responsive peak close-up Z so ball briefly fills & overlaps screen edges on mobile & desktop
    const aspect = size.width / Math.max(1, size.height);
    const peakZ = aspect < 0.85 ? 3.22 : 3.55;
    const startZ = -34;

    let currentZ = startZ + (peakZ - startZ) * zCurve;
    let currentY = -0.35 * (1 - zCurve);
    let ballOpacity = Math.min(1, t / 0.25);

    // Subtle speed-warp FOV dolly zoom as ball rushes at camera
    const targetFov = 45 + Math.sin(rawP * Math.PI * 0.7) * 16;
    if (Math.abs(camera.fov - targetFov) > 0.05) {
      camera.fov = targetFov;
      camera.updateProjectionMatrix();
    }

    // Trigger screen impact right as ball hits closest approach (~1.42s)
    if (!impactedRef.current && t >= 1.42) {
      impactedRef.current = true;
      onImpact?.();
    }

    // Brief close-up hold (1.42s - 1.58s) then pass out of frame & reveal GDFA logo
    if (t > 1.54) {
      const clearP = Math.min(1, (t - 1.54) / 0.28);
      currentZ = peakZ + clearP * 2.8;
      ballOpacity = Math.max(0, 1 - clearP * 1.15);
      if (!clearedRef.current && clearP >= 0.45) {
        clearedRef.current = true;
        onBallClear?.();
      }
    }

    // Fast realistic topspin + slight angled curl rotation
    if (ballRef.current) {
      ballRef.current.position.set(0, currentY, currentZ);
      const spinSpeed = 3.2 + rawP * 15.5;
      ballRef.current.rotation.x += dt * spinSpeed;
      ballRef.current.rotation.y += dt * (spinSpeed * 0.48);
      ballRef.current.rotation.z += dt * 1.4;
      ballRef.current.visible = ballOpacity > 0.01;
    }

    if (ballMatRef.current) {
      ballMatRef.current.opacity = ballOpacity;
    }

    // Motion blur trailing ghost shells during peak velocity
    const blurStrength = rawP > 0.4 && t <= 1.56 ? Math.sin(((rawP - 0.4) / 0.6) * Math.PI) : 0;
    if (echo1Ref.current && echo1MatRef.current && ballRef.current) {
      echo1Ref.current.position.set(0, currentY - 0.04, currentZ - 0.85);
      echo1Ref.current.rotation.copy(ballRef.current.rotation);
      echo1MatRef.current.opacity = blurStrength * 0.16 * ballOpacity;
      echo1Ref.current.visible = echo1MatRef.current.opacity > 0.01;
    }
    if (echo2Ref.current && echo2MatRef.current && ballRef.current) {
      echo2Ref.current.position.set(0, currentY - 0.08, currentZ - 1.75);
      echo2Ref.current.rotation.copy(ballRef.current.rotation);
      echo2MatRef.current.opacity = blurStrength * 0.08 * ballOpacity;
      echo2Ref.current.visible = echo2MatRef.current.opacity > 0.01;
    }

    // Pitch ground shadow beneath distant ball
    if (shadowRef.current && shadowMatRef.current) {
      const shadowVis = Math.max(0, 1 - rawP * 1.4) * ballOpacity;
      shadowRef.current.position.set(0, -1.6, currentZ);
      const s = 1.0 + (1 - zCurve) * 0.4;
      shadowRef.current.scale.set(s, s, 1);
      shadowMatRef.current.opacity = shadowVis * 0.55;
    }
  });

  return (
    <>
      <color attach="background" args={['#030a06']} />
      <fog attach="fog" args={['#030a06', 10, 44]} />

      {/* Dramatic Stadium Floodlight Rig */}
      <ambientLight intensity={0.35} color="#cbd5e1" />
      {/* Main Overhead Left & Right Stadium Floodlights */}
      <directionalLight position={[-8, 12, 8]} intensity={2.4} color="#ffffff" />
      <directionalLight position={[9, 10, 6]} intensity={1.75} color="#f8fafc" />
      {/* Rim Backlight & Emerald Turf Bounce Light */}
      <pointLight position={[0, -4.5, 2.5]} intensity={2.6} distance={16} color="#10b981" />
      <pointLight position={[0, 4, -8]} intensity={3.2} distance={28} color="#fde68a" />

      {/* Dark Emerald Turf Pitch Plane with Subtle Midfield Markings */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.65, -16]}>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#062814" roughness={0.92} metalness={0.05} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.64, -18]}>
        <ringGeometry args={[3.8, 3.92, 64]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.18} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.64, -18]}>
        <planeGeometry args={[48, 0.1]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.18} />
      </mesh>

      {/* Contact Shadow under Ball */}
      <mesh ref={shadowRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.6, -34]}>
        <circleGeometry args={[1.15, 32]} />
        <meshBasicMaterial ref={shadowMatRef} color="#000000" transparent opacity={0.5} />
      </mesh>

      {/* Atmospheric Particles & Speed Streaks */}
      <StadiumAtmosphere progressRef={progressRef} />

      {/* Hero Realistic 3D Football */}
      <mesh ref={ballRef} position={[0, -0.35, -34]}>
        <sphereGeometry args={[1.05, 64, 64]} />
        <meshPhysicalMaterial
          ref={ballMatRef}
          map={textures.map}
          bumpMap={textures.bumpMap}
          bumpScale={0.032}
          roughnessMap={textures.roughnessMap}
          roughness={0.55}
          metalness={0.05}
          clearcoat={0.38}
          clearcoatRoughness={0.22}
          transparent
          opacity={1}
        />
      </mesh>

      {/* Motion Blur Speed Echo Shells */}
      <mesh ref={echo1Ref} visible={false}>
        <sphereGeometry args={[1.05, 32, 32]} />
        <meshBasicMaterial ref={echo1MatRef} map={textures.map} transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh ref={echo2Ref} visible={false}>
        <sphereGeometry args={[1.04, 24, 24]} />
        <meshBasicMaterial ref={echo2MatRef} map={textures.map} transparent opacity={0} depthWrite={false} />
      </mesh>
    </>
  );
};

class WebGLErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

/**
 * CSS 3D Fallback if a device/browser disables WebGL.
 */
const CSS3DFallbackScene = ({ onImpact, onBallClear }) => {
  useEffect(() => {
    const t1 = setTimeout(() => onImpact?.(), 1250);
    const t2 = setTimeout(() => onBallClear?.(), 1520);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onImpact, onBallClear]);

  return (
    <div
      className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none"
      style={{ perspective: '800px' }}
    >
      <div className="w-24 h-24 animate-gdfa-css3d-ball">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <defs>
            <radialGradient id="fallbackBall" cx="32%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="65%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#0F172A" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="47" fill="url(#fallbackBall)" stroke="#090E17" strokeWidth="3" />
          <polygon points="50,29 69,43 62,65 38,65 31,43" fill="#0F172A" />
          <line x1="50" y1="29" x2="50" y2="3" stroke="#0B0F19" strokeWidth="2.6" />
          <line x1="69" y1="43" x2="95" y2="34" stroke="#0B0F19" strokeWidth="2.6" />
          <line x1="62" y1="65" x2="80" y2="92" stroke="#0B0F19" strokeWidth="2.6" />
          <line x1="38" y1="65" x2="20" y2="92" stroke="#0B0F19" strokeWidth="2.6" />
          <line x1="31" y1="43" x2="5" y2="34" stroke="#0B0F19" strokeWidth="2.6" />
        </svg>
      </div>
    </div>
  );
};

export const StadiumFootballIntro = ({ isAppReady = true, onComplete }) => {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [impacted, setImpacted] = useState(false);
  const [showLogoReveal, setShowLogoReveal] = useState(false);
  const [minDurationDone, setMinDurationDone] = useState(false);

  const webglSupported = useMemo(() => {
    try {
      const c = document.createElement('canvas');
      return Boolean(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    if (prefersReduced) {
      setShowLogoReveal(true);
      const t = setTimeout(() => {
        setVisible(false);
        onComplete?.();
      }, 650);
      return () => clearTimeout(t);
    }

    // Ensure logo reveal is visible briefly before fading out
    const minTimer = setTimeout(() => {
      setMinDurationDone(true);
    }, 2650);

    // Hard safety cap so loading screen can never block the website indefinitely
    const safetyTimer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 4500);

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setVisible(false);
        onComplete?.();
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      clearTimeout(minTimer);
      clearTimeout(safetyTimer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [prefersReduced]);

  // Smooth fade-out once both 3D intro sequence & website initialization complete
  useEffect(() => {
    if (minDurationDone && isAppReady) {
      setVisible(false);
    }
  }, [minDurationDone, isAppReady]);

  const handleDismiss = () => {
    setVisible(false);
  };

  return (
    <AnimatePresence onExitComplete={() => onComplete?.()}>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className={`fixed inset-0 z-[100] flex items-center justify-center select-none overflow-hidden bg-[#030a06] ${
            impacted ? 'animate-gdfa-impact-kick' : ''
          }`}
          onClick={handleDismiss}
        >
          {/* 1. Stadium Floodlight Atmospheric Glow Overlays */}
          <div
            className="absolute -top-28 -left-24 w-[65vw] h-[65vw] max-w-[750px] max-h-[750px] pointer-events-none z-10 opacity-65"
            style={{
              background:
                'radial-gradient(circle at 22% 22%, rgba(255,255,255,0.45) 0%, rgba(16,185,129,0.14) 35%, transparent 68%)',
            }}
          />
          <div
            className="absolute -top-28 -right-24 w-[65vw] h-[65vw] max-w-[750px] max-h-[750px] pointer-events-none z-10 opacity-65"
            style={{
              background:
                'radial-gradient(circle at 78% 22%, rgba(255,255,255,0.45) 0%, rgba(244,162,97,0.12) 35%, transparent 68%)',
            }}
          />

          {/* 2. WebGL 3D Stadium + Approaching Football Canvas */}
          {!prefersReduced && webglSupported ? (
            <div className="absolute inset-0 z-0 pointer-events-none">
              <WebGLErrorBoundary
                fallback={
                  <CSS3DFallbackScene
                    onImpact={() => setImpacted(true)}
                    onBallClear={() => setShowLogoReveal(true)}
                  />
                }
              >
                <Canvas
                  dpr={[1, 1.75]}
                  camera={{ position: [0, 0, 5], fov: 45, near: 0.1, far: 100 }}
                  gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
                >
                  <StadiumBallScene
                    onImpact={() => setImpacted(true)}
                    onBallClear={() => setShowLogoReveal(true)}
                  />
                </Canvas>
              </WebGLErrorBoundary>
            </div>
          ) : (
            !prefersReduced && (
              <CSS3DFallbackScene
                onImpact={() => setImpacted(true)}
                onBallClear={() => setShowLogoReveal(true)}
              />
            )
          )}

          {/* 3. Subtle Screen Impact Flash & Expanding Shockwave Ring */}
          {impacted && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
              <div className="absolute inset-0 bg-white/20 animate-gdfa-impact-flash" />
              <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full border-2 border-emerald-400/75 animate-gdfa-impact-ring" />
            </div>
          )}

          {/* 4. GDFA Official Crest Logo & Website Loading Indicator Reveal */}
          {showLogoReveal && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-30 flex flex-col items-center text-center px-5 max-w-md w-full pointer-events-none"
            >
              {/* Official GDFA Emblem */}
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white p-2 shadow-[0_0_40px_rgba(16,185,129,0.4)] ring-4 ring-emerald-400/35 flex items-center justify-center mb-5">
                <img
                  src="/logo.png"
                  alt="Gwalior District Football Association Logo"
                  className="w-full h-full object-contain"
                />
              </div>

              <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-[0.24em] text-emerald-300 mb-1.5">
                Official Federation Portal • Estd. 1952
              </span>

              <h1 className="font-heading font-black text-xl sm:text-3xl text-white tracking-tight uppercase leading-tight">
                Gwalior District Football Association
              </h1>

              <p className="text-[11px] sm:text-xs font-semibold text-amber-300/90 tracking-widest uppercase mt-1.5">
                Affiliated to MPFA &amp; AIFF
              </p>

              {/* Sleek Loading Indicator */}
              <div className="w-56 sm:w-64 mt-6 space-y-2">
                <div className="w-full h-1 rounded-full bg-white/15 overflow-hidden">
                  <div className="w-full h-full origin-left rounded-full bg-gradient-to-r from-emerald-400 via-amber-400 to-gdfa-red animate-gdfa-reveal-bar" />
                </div>
                <span className="block text-[10px] font-mono uppercase tracking-[0.2em] text-slate-300">
                  {isAppReady ? 'Kickoff Ready...' : 'Loading Match Center...'}
                </span>
              </div>
            </motion.div>
          )}

          {/* Skip Control */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleDismiss();
            }}
            className="absolute bottom-6 right-6 z-40 text-[10px] font-mono uppercase tracking-widest text-white/75 hover:text-white bg-black/45 hover:bg-black/75 px-4 py-2 rounded-full border border-white/20 transition pointer-events-auto"
          >
            Skip [Esc]
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
