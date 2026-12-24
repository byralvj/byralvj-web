import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { useI18n } from '../../lib/i18n';
import { useSound } from '../../lib/sound';
import { PRECISION_EASE } from './Reveal';

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

/**
 * Pieza enigmática oculta en negro absoluto:
 * - Gira discretamente en una esquina del Hero sin etiquetas ni explicaciones.
 * - Al hacer hover o presionar despliega una revelación mínima tipo obsequio sellado ("Pronto." / "Más adelante."),
 *   sin revelar qué es, para qué sirve ni ningún detalle técnico.
 */
export function StealthWatchPrototype({ className = '' }: { className?: string }) {
  const { t } = useI18n();
  const { playCue } = useSound();
  const mountRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const [fallbackMode, setFallbackMode] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [unwrapped, setUnwrapped] = useState(false);

  const activeRef = useRef(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const spinPulseRef = useRef(0);

  const isRevealed = hovered || unwrapped;

  useEffect(() => {
    activeRef.current = isRevealed;
  }, [isRevealed]);

  useEffect(() => {
    if (!unwrapped) return;

    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setUnwrapped(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playCue('tap');
        setUnwrapped(false);
      }
    };

    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [unwrapped, playCue]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || fallbackMode) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = mount.clientWidth || 94;
    const height = mount.clientHeight || 94;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: true,
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(28, width / height, 0.1, 30);
    camera.position.set(4.15, 2.15, 5.15);
    camera.lookAt(0, 0.02, 0);

    const ambient = new THREE.AmbientLight(0x1b1d26, 0.72);
    scene.add(ambient);

    const rimLight = new THREE.DirectionalLight(0x6d728a, 1.55);
    rimLight.position.set(-2.8, 3.0, -2.4);
    scene.add(rimLight);

    const keyLight = new THREE.DirectionalLight(0x45495c, 1.05);
    keyLight.position.set(2.6, 2.3, 2.4);
    scene.add(keyLight);

    const strapMat = new THREE.MeshStandardMaterial({
      color: 0x050507,
      roughness: 0.88,
      metalness: 0.06,
      envMapIntensity: 0.3,
    });

    const coreHousingMat = new THREE.MeshPhysicalMaterial({
      color: 0x0a0b10,
      roughness: 0.34,
      metalness: 0.88,
      clearcoat: 0.2,
      envMapIntensity: 0.48,
    });

    const obsidianGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x020204,
      roughness: 0.05,
      metalness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      ior: 1.76,
      envMapIntensity: 0.7,
    });

    const bandGroup = new THREE.Group();
    const disposables: Array<{ dispose: () => void }> = [
      strapMat,
      coreHousingMat,
      obsidianGlassMat,
    ];

    const innerRx = 1.12;
    const innerRy = 0.76;
    const baseWall = 0.042;
    const strapDepth = 0.3;
    const segs = 92;

    const strapShape = new THREE.Shape();
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const crestSwell = Math.pow(Math.max(0, Math.sin(a)), 6) * 0.032;
      const x = Math.cos(a) * (innerRx + baseWall + crestSwell * 0.3);
      const y = Math.sin(a) * (innerRy + baseWall + crestSwell);
      if (i === 0) strapShape.moveTo(x, y);
      else strapShape.lineTo(x, y);
    }

    const innerHole = new THREE.Path();
    for (let i = 0; i <= segs; i++) {
      const a = -(i / segs) * Math.PI * 2;
      const x = Math.cos(a) * innerRx;
      const y = Math.sin(a) * innerRy;
      if (i === 0) innerHole.moveTo(x, y);
      else innerHole.lineTo(x, y);
    }
    strapShape.holes.push(innerHole);

    const strapGeo = new THREE.ExtrudeGeometry(strapShape, {
      depth: strapDepth,
      bevelEnabled: true,
      bevelThickness: 0.009,
      bevelSize: 0.008,
      bevelSegments: 3,
      curveSegments: 64,
    });
    strapGeo.center();
    disposables.push(strapGeo);
    bandGroup.add(new THREE.Mesh(strapGeo, strapMat));

    const crestShape = new THREE.Shape();
    const arcStart = Math.PI * 0.32;
    const arcEnd = Math.PI * 0.68;
    const steps = 36;
    for (let i = 0; i <= steps; i++) {
      const a = arcStart + (i / steps) * (arcEnd - arcStart);
      const crestSwell = Math.pow(Math.max(0, Math.sin(a)), 6) * 0.032;
      const x = Math.cos(a) * (innerRx + baseWall + crestSwell * 0.3 + 0.012);
      const y = Math.sin(a) * (innerRy + baseWall + crestSwell + 0.012);
      if (i === 0) crestShape.moveTo(x, y);
      else crestShape.lineTo(x, y);
    }
    for (let i = steps; i >= 0; i--) {
      const a = arcStart + (i / steps) * (arcEnd - arcStart);
      crestShape.lineTo(Math.cos(a) * (innerRx + 0.01), Math.sin(a) * (innerRy + 0.01));
    }
    crestShape.closePath();

    const crestGeo = new THREE.ExtrudeGeometry(crestShape, {
      depth: strapDepth + 0.024,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.006,
      bevelSegments: 2,
    });
    crestGeo.translate(0, 0, -(strapDepth + 0.024) * 0.5);
    disposables.push(crestGeo);
    bandGroup.add(new THREE.Mesh(crestGeo, coreHousingMat));

    const topStripGeo = new THREE.CylinderGeometry(
      0.846,
      0.846,
      strapDepth - 0.024,
      36,
      1,
      true,
      Math.PI * 0.35 - Math.PI * 0.5,
      Math.PI * 0.3
    );
    topStripGeo.rotateX(Math.PI / 2);
    topStripGeo.scale(1.42, 0.99, 1);
    disposables.push(topStripGeo);
    const topStripMesh = new THREE.Mesh(topStripGeo, obsidianGlassMat);
    topStripMesh.position.y = 0.018;
    bandGroup.add(topStripMesh);

    const claspGeo = new THREE.BoxGeometry(0.24, 0.026, strapDepth + 0.014);
    disposables.push(claspGeo);
    const claspMesh = new THREE.Mesh(claspGeo, coreHousingMat);
    claspMesh.position.set(0, -(innerRy + baseWall * 0.55), 0);
    bandGroup.add(claspMesh);

    const sensorGeo = new THREE.BoxGeometry(0.22, 0.014, strapDepth * 0.55);
    disposables.push(sensorGeo);
    const sensorMesh = new THREE.Mesh(sensorGeo, obsidianGlassMat);
    sensorMesh.position.set(0, innerRy - 0.004, 0);
    bandGroup.add(sensorMesh);

    bandGroup.rotation.set(0.16, -0.45, -0.06);
    scene.add(bandGroup);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth || 94;
      const h = mount.clientHeight || 94;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setFallbackMode(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    let frameId = 0;
    let disposed = false;
    let baseYaw = -0.45;
    let currentRim = 1.55;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 85);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.08);
      const elapsed = clock.getElapsedTime();

      if (!prefersReduced) {
        spinPulseRef.current *= Math.pow(0.08, delta);
        const speed = (activeRef.current ? 0.88 : 0.24) + spinPulseRef.current;
        baseYaw += delta * speed;

        bandGroup.position.y = Math.sin(elapsed * 1.25) * 0.022;
        const targetRotX = 0.16 + (activeRef.current ? pointerRef.current.y * 0.22 : 0);
        const targetRotZ = -0.06 + (activeRef.current ? -pointerRef.current.x * 0.16 : 0);
        bandGroup.rotation.x = THREE.MathUtils.damp(bandGroup.rotation.x, targetRotX, 5, delta);
        bandGroup.rotation.y = baseYaw + (activeRef.current ? pointerRef.current.x * 0.22 : 0);
        bandGroup.rotation.z = THREE.MathUtils.damp(bandGroup.rotation.z, targetRotZ, 5, delta);
      }

      const targetRim = activeRef.current ? 3.1 : 1.55;
      currentRim = THREE.MathUtils.damp(currentRim, targetRim, 6, delta);
      rimLight.intensity = currentRim;
      obsidianGlassMat.envMapIntensity = activeRef.current ? 1.15 : 0.65;

      renderer.render(scene, camera);

      if (prefersReduced) {
        return;
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      envTarget.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [fallbackMode, prefersReduced]);

  return (
    <div
      ref={containerRef}
      className={`relative inline-flex items-center justify-center ${className}`}
      onMouseEnter={() => {
        setHovered(true);
        playCue('hover');
      }}
      onMouseLeave={() => {
        pointerRef.current = { x: 0, y: 0 };
        setHovered(false);
      }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2,
          y: ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2,
        };
      }}
    >
      {/* Presentación mínima tipo obsequio sellado: cero detalles ni descripciones */}
      <AnimatePresence>
        {isRevealed && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 6, scale: 0.93 }}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            className="pointer-events-none absolute bottom-full right-0 pb-3 z-40"
          >
            <div className="relative w-[176px] rounded-[16px] border border-white/18 bg-[#07080C] px-4 py-4 text-center shadow-[0_28px_64px_rgba(0,0,0,0.85)] overflow-hidden">
              {/* Resplandor interior sutil tipo estuche de regalo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(120px circle at 50% 34%, rgba(169, 157, 255, 0.24), rgba(98, 70, 234, 0.05) 55%, transparent 80%)',
                }}
              />

              {/* Filos metálicos de la cinta cruzada de estuche (se abre al hacer clic) */}
              <motion.div
                aria-hidden="true"
                animate={unwrapped && !prefersReduced ? { scaleY: 0.72, opacity: 0.35 } : { scaleY: 1, opacity: 0.85 }}
                transition={{ duration: 0.35, ease: PRECISION_EASE }}
                className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-[#A99DFF]/35 to-transparent"
              />
              <motion.div
                aria-hidden="true"
                animate={unwrapped && !prefersReduced ? { scaleX: 0.65, opacity: 0.35 } : { scaleX: 1, opacity: 0.85 }}
                transition={{ duration: 0.35, ease: PRECISION_EASE }}
                className="pointer-events-none absolute inset-x-0 top-[44px] h-px bg-gradient-to-r from-transparent via-[#A99DFF]/40 to-transparent"
              />

              {/* Destello diagonal continuo */}
              {!prefersReduced && (
                <motion.div
                  aria-hidden="true"
                  initial={{ x: '-140%' }}
                  animate={{ x: '240%' }}
                  transition={{ duration: 1.5, ease: PRECISION_EASE }}
                  className="pointer-events-none absolute inset-y-0 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-white/14 to-transparent"
                />
              )}

              {/* Lazo / sello geométrico superior minimalista */}
              <div className="relative z-10 flex justify-center mb-3">
                <motion.svg
                  viewBox="0 0 44 26"
                  fill="none"
                  className="w-10 h-6"
                  aria-hidden="true"
                  animate={
                    unwrapped && !prefersReduced
                      ? { scale: [1, 1.18, 1.06], rotate: [0, -4, 0] }
                      : { scale: 1, rotate: 0 }
                  }
                  transition={{ duration: 0.45, ease: PRECISION_EASE }}
                >
                  <path
                    d="M22 15 C15 15, 7 11, 7 6.5 C7 3.2, 11 2, 14.5 4.2 C18 6.4, 21 11.5, 22 15 Z"
                    stroke="#B5A7FF"
                    strokeWidth="1.25"
                    fill="rgba(140, 124, 255, 0.14)"
                  />
                  <path
                    d="M22 15 C29 15, 37 11, 37 6.5 C37 3.2, 33 2, 29.5 4.2 C26 6.4, 23 11.5, 22 15 Z"
                    stroke="#B5A7FF"
                    strokeWidth="1.25"
                    fill="rgba(140, 124, 255, 0.14)"
                  />
                  <circle cx="22" cy="15.5" r="2.2" fill="#F4F5F7" />
                </motion.svg>
              </div>

              {/* Mensaje completamente enigmático y breve: cero detalles */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={unwrapped ? 'later' : 'soon'}
                  initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: PRECISION_EASE }}
                  className="relative z-10 font-display font-medium text-[15px] tracking-[-0.02em] bg-clip-text text-transparent"
                  style={{
                    WebkitBackgroundClip: 'text',
                    backgroundImage: 'linear-gradient(120deg, #FFFFFF 0%, #D9D2FF 55%, #9B8CFF 100%)',
                  }}
                >
                  {unwrapped ? t('En investigación.', 'In research.') : t('Exploración · 00', 'Exploration · 00')}
                </motion.p>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Silueta 3D enigmática sin texto ni marco alrededor */}
      <button
        type="button"
        onClick={() => {
          spinPulseRef.current = 6.2;
          playCue('switch');
          setUnwrapped((prev) => !prev);
        }}
        aria-expanded={isRevealed}
        aria-label={t('Concepto en investigación', 'Research concept')}
        className={`relative w-[84px] h-[84px] sm:w-[94px] sm:h-[94px] bg-transparent border-0 p-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] transition-opacity duration-500 ${
          isRevealed
            ? 'opacity-100'
            : 'opacity-[0.14] hover:opacity-100 dark:opacity-[0.3] dark:hover:opacity-100'
        }`}
      >
        {fallbackMode ? (
          <svg viewBox="0 0 96 96" className="w-full h-full" fill="none" aria-hidden="true">
            <ellipse cx="48" cy="48" rx="28" ry="19" stroke="#08090D" strokeWidth="3.2" />
            <path d="M 30 30 Q 48 22 66 30" stroke="#1E202B" strokeWidth="3.8" strokeLinecap="round" />
          </svg>
        ) : (
          <div ref={mountRef} className="w-full h-full pointer-events-none" />
        )}
      </button>
    </div>
  );
}
