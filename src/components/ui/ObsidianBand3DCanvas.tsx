import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';

export type BandCameraPreset = 'studio' | 'profile' | 'sensors' | 'free';
export type BandDisplayMode = 'silence' | 'signal';

interface ObsidianBand3DCanvasProps {
  cameraPreset: BandCameraPreset;
  displayMode: BandDisplayMode;
  onWebglError?: () => void;
}

// Module-scoped reusable vectors to avoid GC churn inside tick
const _targetCamPos = new THREE.Vector3();
const _targetLookAt = new THREE.Vector3();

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

function createMicroGrainBumpTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 4200; i++) {
      const x = (i * 73) % 256;
      const y = ((i * 137) % 256);
      const shade = 114 + (i % 28);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(x, y, 2, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 124);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
    grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.34)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function drawBandDisplayCanvas(canvas: HTMLCanvasElement, mode: BandDisplayMode) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;

  ctx.fillStyle = '#050608';
  ctx.fillRect(0, 0, w, h);

  // Ultra-subtle edge vignette
  const grad = ctx.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0, 'rgba(140, 124, 255, 0.03)');
  grad.addColorStop(0.5, 'rgba(140, 124, 255, 0.14)');
  grad.addColorStop(1, 'rgba(140, 124, 255, 0.03)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = mode === 'signal' ? '#ECEAF8' : '#7C7F8D';
  ctx.font = '600 42px "JetBrains Mono", monospace';
  ctx.textBaseline = 'middle';
  ctx.fillText('17:23', 44, h * 0.5);

  ctx.fillStyle = mode === 'signal' ? '#A99DFF' : '#505363';
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.fillText('BYRALVJ · 00', 228, h * 0.36);

  // Subtle calm horizon line or pulse wave
  ctx.strokeStyle = mode === 'signal' ? '#8C7CFF' : '#323544';
  ctx.lineWidth = mode === 'signal' ? 3.2 : 2;
  ctx.beginPath();
  const startX = 228;
  const endX = 468;
  const baseY = h * 0.68;
  for (let x = startX; x <= endX; x += 6) {
    const t = (x - startX) / (endX - startX);
    const amp = mode === 'signal' ? Math.sin(t * Math.PI) * Math.sin(t * Math.PI * 5) * 10 : 0;
    const y = baseY - amp;
    if (x === startX) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
}

export function ObsidianBand3DCanvas({ cameraPreset, displayMode, onWebglError }: ObsidianBand3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const presetRef = useRef<BandCameraPreset>(cameraPreset);
  const presetAnimatingRef = useRef<boolean>(true);
  const displayModeRef = useRef<BandDisplayMode>(displayMode);
  const displayCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const displayTexRef = useRef<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    presetRef.current = cameraPreset;
    if (cameraPreset !== 'free') {
      presetAnimatingRef.current = true;
    }
  }, [cameraPreset]);

  useEffect(() => {
    displayModeRef.current = displayMode;
    if (displayCanvasRef.current && displayTexRef.current) {
      drawBandDisplayCanvas(displayCanvasRef.current, displayMode);
      displayTexRef.current.needsUpdate = true;
    }
  }, [displayMode]);

  useEffect(() => {
    const mount = containerRef.current;
    if (!mount) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = mount.clientWidth || 720;
    const height = mount.clientHeight || 480;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: true,
      });
    } catch {
      onWebglError?.();
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#07080B');
    scene.fog = new THREE.FogExp2('#07080B', 0.055);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 45);
    camera.position.set(2.85, 1.55, 3.25);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.minDistance = 2.4;
    controls.maxDistance = 6.8;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.055;
    controls.autoRotate = !isSoftwareGl;
    controls.autoRotateSpeed = 0.55;
    controls.target.set(0, 0.05, 0);

    controls.addEventListener('start', () => {
      presetAnimatingRef.current = false;
      controls.autoRotate = false;
    });

    // Three-point studio lighting + softboxes
    const hemiLight = new THREE.HemisphereLight(0xd6d2ff, 0x0b0c10, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff6ee, 2.35);
    keyLight.position.set(3.8, 5.2, 3.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 14;
    keyLight.shadow.camera.left = -2.5;
    keyLight.shadow.camera.right = 2.5;
    keyLight.shadow.camera.top = 2.5;
    keyLight.shadow.camera.bottom = -2.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x9a8cff, 2.1);
    rimLight.position.set(-3.6, 2.2, -3.4);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const topSoftbox = new THREE.RectAreaLight(0xffffff, 2.6, 3.8, 1.4);
      topSoftbox.position.set(0, 3.6, 1.4);
      topSoftbox.lookAt(0, 0, 0);
      scene.add(topSoftbox);
    }

    // Procedural materials & textures
    const grainBump = createMicroGrainBumpTexture();
    const elastomerMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f1116,
      roughness: 0.64,
      metalness: 0.08,
      bumpMap: grainBump,
      bumpScale: 0.005,
      clearcoat: 0.14,
      clearcoatRoughness: 0.55,
    });

    const innerLinerMat = new THREE.MeshStandardMaterial({
      color: 0x090a0d,
      roughness: 0.82,
      metalness: 0.04,
      bumpMap: grainBump,
      bumpScale: 0.008,
    });

    const titaniumSpineMat = new THREE.MeshPhysicalMaterial({
      color: 0x1d2029,
      metalness: 0.92,
      roughness: 0.24,
      anisotropy: 0.85,
      anisotropyRotation: Math.PI / 2,
      clearcoat: 0.2,
    });

    const violetTrimMat = new THREE.MeshStandardMaterial({
      color: 0x7b68ee,
      metalness: 0.84,
      roughness: 0.24,
      emissive: 0x3b2c99,
      emissiveIntensity: 0.38,
    });

    const ceramicSensorMat = new THREE.MeshPhysicalMaterial({
      color: 0x13151c,
      metalness: 0.15,
      roughness: 0.14,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
    });

    const sapphireGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0c0d14,
      metalness: 0.05,
      roughness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      ior: 1.76,
      transmission: isSoftwareGl ? 0 : 0.72,
      thickness: 0.18,
      transparent: true,
      opacity: isSoftwareGl ? 0.55 : 1,
      depthWrite: false,
    });

    // Procedural micro-display canvas texture
    const displayCanvas = document.createElement('canvas');
    displayCanvas.width = 512;
    displayCanvas.height = 128;
    drawBandDisplayCanvas(displayCanvas, displayModeRef.current);
    displayCanvasRef.current = displayCanvas;

    const displayTex = new THREE.CanvasTexture(displayCanvas);
    displayTex.colorSpace = THREE.SRGBColorSpace;
    displayTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    displayTexRef.current = displayTex;

    const displayScreenMat = new THREE.MeshBasicMaterial({
      map: displayTex,
      toneMapped: false,
    });

    // Composite Ultra-Slim Smart-Band / Watch Assembly ("Manilla 00")
    const bandGroup = new THREE.Group();
    const disposables: Array<{ dispose: () => void }> = [
      grainBump,
      elastomerMat,
      innerLinerMat,
      titaniumSpineMat,
      violetTrimMat,
      ceramicSensorMat,
      sapphireGlassMat,
      displayTex,
      displayScreenMat,
    ];

    // 1. Sleek Ergonomic Wrist Strap Loop (ultra-slim 0.046 radial strap thickness — true smart-band proportions)
    const innerRx = 1.18;
    const innerRy = 0.80;
    const baseWall = 0.046; // Slim ~3mm proportional strap wall (never thick/tire-like)
    const strapDepth = 0.34;
    const segments = 108;
    const bandShape = new THREE.Shape();

    for (let i = 0; i <= segments; i++) {
      const a = (i / segments) * Math.PI * 2;
      // Gentle streamlined swell ONLY across the top watch-head span (around a = PI/2)
      const topDelta = Math.max(0, Math.sin(a));
      const headSwell = Math.pow(topDelta, 6) * 0.042;
      const rx = innerRx + baseWall + headSwell * 0.35;
      const ry = innerRy + baseWall + headSwell;
      const x = Math.cos(a) * rx;
      const y = Math.sin(a) * ry;
      if (i === 0) bandShape.moveTo(x, y);
      else bandShape.lineTo(x, y);
    }

    const innerHole = new THREE.Path();
    for (let i = 0; i <= segments; i++) {
      const a = -(i / segments) * Math.PI * 2;
      const x = Math.cos(a) * innerRx;
      const y = Math.sin(a) * innerRy;
      if (i === 0) innerHole.moveTo(x, y);
      else innerHole.lineTo(x, y);
    }
    bandShape.holes.push(innerHole);

    const chassisGeo = new THREE.ExtrudeGeometry(bandShape, {
      depth: strapDepth,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.009,
      bevelSegments: 3,
      curveSegments: 72,
    });
    chassisGeo.center();
    chassisGeo.computeTangents();
    disposables.push(chassisGeo);

    const chassisMesh = new THREE.Mesh(chassisGeo, elastomerMat);
    chassisMesh.castShadow = true;
    chassisMesh.receiveShadow = true;
    bandGroup.add(chassisMesh);

    // 2. Micro Inner Comfort Liner Layer (flush slim inner rim)
    const linerShape = new THREE.Shape();
    for (let i = 0; i <= segments; i++) {
      const a = (i / segments) * Math.PI * 2;
      linerShape.lineTo(Math.cos(a) * (innerRx + 0.016), Math.sin(a) * (innerRy + 0.016));
      if (i === 0) linerShape.moveTo(Math.cos(a) * (innerRx + 0.016), Math.sin(a) * (innerRy + 0.016));
    }
    const linerHole = new THREE.Path();
    for (let i = 0; i <= segments; i++) {
      const a = -(i / segments) * Math.PI * 2;
      const x = Math.cos(a) * (innerRx - 0.002);
      const y = Math.sin(a) * (innerRy - 0.002);
      if (i === 0) linerHole.moveTo(x, y);
      else linerHole.lineTo(x, y);
    }
    linerShape.holes.push(linerHole);

    const linerGeo = new THREE.ExtrudeGeometry(linerShape, {
      depth: strapDepth - 0.04,
      bevelEnabled: true,
      bevelThickness: 0.005,
      bevelSize: 0.005,
      bevelSegments: 2,
      curveSegments: 56,
    });
    linerGeo.center();
    disposables.push(linerGeo);
    const linerMesh = new THREE.Mesh(linerGeo, innerLinerMat);
    bandGroup.add(linerMesh);

    // 3. Low-Profile Brushed Titanium Smart-Watch Capsule Shell (follows upper crest smoothly)
    const spineArcShape = new THREE.Shape();
    const arcStart = Math.PI * 0.31;
    const arcEnd = Math.PI * 0.69;
    const arcSteps = 44;
    for (let i = 0; i <= arcSteps; i++) {
      const a = arcStart + (i / arcSteps) * (arcEnd - arcStart);
      const headSwell = Math.pow(Math.max(0, Math.sin(a)), 6) * 0.042;
      const rOutX = innerRx + baseWall + headSwell * 0.35 + 0.016;
      const rOutY = innerRy + baseWall + headSwell + 0.016;
      const x = Math.cos(a) * rOutX;
      const y = Math.sin(a) * rOutY;
      if (i === 0) spineArcShape.moveTo(x, y);
      else spineArcShape.lineTo(x, y);
    }
    for (let i = arcSteps; i >= 0; i--) {
      const a = arcStart + (i / arcSteps) * (arcEnd - arcStart);
      const rInX = innerRx + 0.012;
      const rInY = innerRy + 0.012;
      spineArcShape.lineTo(Math.cos(a) * rInX, Math.sin(a) * rInY);
    }
    spineArcShape.closePath();

    const spineGeo = new THREE.ExtrudeGeometry(spineArcShape, {
      depth: strapDepth + 0.036,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.008,
      bevelSegments: 3,
    });
    spineGeo.translate(0, 0, -(strapDepth + 0.036) * 0.5);
    spineGeo.computeTangents();
    disposables.push(spineGeo);
    const spineMesh = new THREE.Mesh(spineGeo, titaniumSpineMat);
    spineMesh.castShadow = true;
    bandGroup.add(spineMesh);

    // 4. Micro-Beveled Violet-Anodized Hairline Trim along Watch Bezel
    const trimGeo = new THREE.ExtrudeGeometry(spineArcShape, {
      depth: strapDepth + 0.046,
      bevelEnabled: false,
    });
    trimGeo.translate(0, 0, -(strapDepth + 0.046) * 0.5);
    trimGeo.scale(0.997, 0.997, 1);
    disposables.push(trimGeo);
    const trimMesh = new THREE.Mesh(trimGeo, violetTrimMat);
    bandGroup.add(trimMesh);

    // 5 & 6. Curved Flush Optical Sapphire Window + Sub-surface Micro-Display Canvas
    const glassRadius = 0.892;
    const glassThetaStart = Math.PI * 0.35;
    const glassThetaLen = Math.PI * 0.30;

    const screenGeo = new THREE.CylinderGeometry(
      glassRadius,
      glassRadius,
      strapDepth - 0.05,
      40,
      1,
      true,
      glassThetaStart - Math.PI * 0.5,
      glassThetaLen
    );
    screenGeo.rotateX(Math.PI / 2);
    screenGeo.scale(1.42, 0.988, 1);
    disposables.push(screenGeo);
    const screenMesh = new THREE.Mesh(screenGeo, displayScreenMat);
    screenMesh.position.y = 0.02;
    bandGroup.add(screenMesh);

    const glassGeo = new THREE.CylinderGeometry(
      glassRadius + 0.012,
      glassRadius + 0.012,
      strapDepth - 0.01,
      44,
      1,
      true,
      glassThetaStart - Math.PI * 0.5 - 0.02,
      glassThetaLen + 0.04
    );
    glassGeo.rotateX(Math.PI / 2);
    glassGeo.scale(1.425, 0.994, 1);
    disposables.push(glassGeo);
    const glassMesh = new THREE.Mesh(glassGeo, sapphireGlassMat);
    glassMesh.position.y = 0.022;
    glassMesh.renderOrder = 3;
    bandGroup.add(glassMesh);

    // 7. Flush Low-Profile Side Action Crown + Subtle Inner Biometric Sensor Pad
    const crownGeo = new THREE.BoxGeometry(0.11, 0.024, 0.022);
    disposables.push(crownGeo);
    const crownMesh = new THREE.Mesh(crownGeo, titaniumSpineMat);
    crownMesh.position.set(0.36, innerRy + baseWall + 0.012, (strapDepth + 0.04) * 0.5);
    bandGroup.add(crownMesh);

    const sensorPodGeo = new THREE.CylinderGeometry(0.18, 0.21, 0.022, 32);
    disposables.push(sensorPodGeo);
    const sensorPod = new THREE.Mesh(sensorPodGeo, ceramicSensorMat);
    sensorPod.position.set(0, innerRy - 0.01, 0);
    bandGroup.add(sensorPod);

    const opticalRingGeo = new THREE.TorusGeometry(0.068, 0.008, 10, 32);
    opticalRingGeo.rotateX(Math.PI / 2);
    disposables.push(opticalRingGeo);
    const opticalRing = new THREE.Mesh(opticalRingGeo, violetTrimMat);
    opticalRing.position.set(0, innerRy - 0.022, 0);
    bandGroup.add(opticalRing);

    // 8. Slim Flush Titanium Pin Clasp Plate (bottom wrist arc)
    const claspGeo = new THREE.BoxGeometry(0.30, 0.036, strapDepth + 0.02);
    disposables.push(claspGeo);
    const claspMesh = new THREE.Mesh(claspGeo, titaniumSpineMat);
    claspMesh.position.set(0, -(innerRy + baseWall * 0.6), 0);
    claspMesh.castShadow = true;
    bandGroup.add(claspMesh);

    // Ground contact shadow plane directly beneath the wristband
    const shadowTex = createContactShadowTexture();
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.68,
    });
    const shadowGeo = new THREE.PlaneGeometry(4.0, 4.0);
    shadowGeo.rotateX(-Math.PI / 2);
    disposables.push(shadowTex, shadowMat, shadowGeo);
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.position.y = -1.08;
    scene.add(shadowPlane);

    // Subtle dark architectural floor ring
    const plinthRingGeo = new THREE.RingGeometry(1.52, 1.54, 96);
    plinthRingGeo.rotateX(-Math.PI / 2);
    const plinthRingMat = new THREE.MeshBasicMaterial({
      color: 0x8c7cff,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
    });
    disposables.push(plinthRingGeo, plinthRingMat);
    const plinthRing = new THREE.Mesh(plinthRingGeo, plinthRingMat);
    plinthRing.position.y = -1.075;
    scene.add(plinthRing);

    // Tilt band slightly at presentation angle for sleek profile silhouette
    bandGroup.rotation.set(0.12, -0.38, -0.06);
    scene.add(bandGroup);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Resize observer
    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth || 720;
      const h = mount.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      onWebglError?.();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    // Animation / frame scheduling
    let frameId = 0;
    let disposed = false;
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
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.08);
      const elapsed = clock.getElapsedTime();

      // Gentle levitating micro-motion
      bandGroup.position.y = Math.sin(elapsed * 1.15) * 0.032;

      if (presetAnimatingRef.current) {
        if (presetRef.current === 'studio') {
          _targetCamPos.set(2.85, 1.55, 3.25);
          _targetLookAt.set(0, 0.05, 0);
        } else if (presetRef.current === 'profile') {
          _targetCamPos.set(0.15, 0.45, 3.85);
          _targetLookAt.set(0, 0.12, 0);
        } else if (presetRef.current === 'sensors') {
          _targetCamPos.set(0.25, -1.65, 2.75);
          _targetLookAt.set(0, 0.28, 0);
        }

        if (presetRef.current !== 'free') {
          camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, 5.5, delta);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, 5.5, delta);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, 5.5, delta);

          controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLookAt.x, 5.5, delta);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLookAt.y, 5.5, delta);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLookAt.z, 5.5, delta);

          if (camera.position.distanceTo(_targetCamPos) < 0.025) {
            presetAnimatingRef.current = false;
          }
        }
      }

      controls.update();
      renderer.render(scene, camera);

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
      controls.dispose();
      envTarget.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [onWebglError]);

  return <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />;
}
