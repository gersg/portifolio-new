import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface HeroCanvas3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

// Pre-allocated math helpers outside the render loop (zero GC churn)
const _targetEuler = new THREE.Euler();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const center = size / 2;
    const gradient = ctx.createRadialGradient(center, center, 0, center, center, center);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.28, 'rgba(254, 243, 199, 0.85)');
    gradient.addColorStop(0.6, 'rgba(217, 119, 6, 0.25)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function HeroCanvas3D({ scrollProgressRef }: HeroCanvas3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060911, 0.048);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    // Offset the core slightly to the right on wide viewports so left-aligned editorial typography stays crisp
    const updateCameraFraming = (w: number) => {
      if (w >= 1024) {
        camera.position.set(-1.35, 0.15, 7.6);
      } else {
        camera.position.set(0, -0.35, 8.6);
      }
    };
    updateCameraFraming(width);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setContextLost(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x060911, 0);

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.appendChild(canvas);

    // Procedural Studio Environment Map for metallic PBR reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Lighting Rig
    const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.45);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x060911, 0.4);
    scene.add(hemiLight);

    const amberPointLight = new THREE.PointLight(0xfbbf24, 34, 24, 1.8);
    amberPointLight.position.set(3.8, 2.6, 3.6);
    scene.add(amberPointLight);

    const bluePointLight = new THREE.PointLight(0x3b82f6, 26, 24, 1.8);
    bluePointLight.position.set(-4.2, -2.4, 2.8);
    scene.add(bluePointLight);

    // Composite Procedural 3D Group
    const assemblyGroup = new THREE.Group();
    scene.add(assemblyGroup);

    // 1. Inner dark metallic icosahedron (metalness 0.9, roughness 0.2)
    const innerGeo = new THREE.IcosahedronGeometry(1.48, 1);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x0d1526,
      metalness: 0.9,
      roughness: 0.2,
      flatShading: true,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    assemblyGroup.add(innerCore);

    // 2. Outer golden wireframe geodesic mesh (#D97706) with gentle pulsation
    const outerGeo = new THREE.IcosahedronGeometry(1.86, 1);
    const outerMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      emissive: 0xb45309,
      emissiveIntensity: 0.35,
      metalness: 0.75,
      roughness: 0.3,
      wireframe: true,
      transparent: true,
      opacity: 0.72,
    });
    const outerWireframe = new THREE.Mesh(outerGeo, outerMat);
    assemblyGroup.add(outerWireframe);

    // 2b. Geodesic vertex nodes on outer mesh for precision calibration look
    const vertexNodesMat = new THREE.PointsMaterial({
      color: 0xfbbf24,
      size: 0.085,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true,
    });
    const outerNodes = new THREE.Points(outerGeo, vertexNodesMat);
    assemblyGroup.add(outerNodes);

    // 3. Orbital Rings (TorusGeometry) tilted on opposite axes (#FBBF24 & #38BDF8)
    const ringGoldGeo = new THREE.TorusGeometry(2.58, 0.018, 16, 128);
    const ringGoldMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xd97706,
      emissiveIntensity: 0.55,
      metalness: 0.85,
      roughness: 0.2,
      transparent: true,
      opacity: 0.85,
    });
    const ringGold = new THREE.Mesh(ringGoldGeo, ringGoldMat);
    ringGold.rotation.set(Math.PI / 3.1, Math.PI / 6, 0);
    assemblyGroup.add(ringGold);

    const ringCyanGeo = new THREE.TorusGeometry(3.08, 0.015, 16, 144);
    const ringCyanMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.5,
      metalness: 0.8,
      roughness: 0.25,
      transparent: true,
      opacity: 0.75,
    });
    const ringCyan = new THREE.Mesh(ringCyanGeo, ringCyanMat);
    ringCyan.rotation.set(-Math.PI / 3.4, -Math.PI / 5, Math.PI / 4);
    assemblyGroup.add(ringCyan);

    // 4. Field of 420 volumetric gold/white particles
    const PARTICLE_COUNT = 420;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);

    const goldTone = new THREE.Color(0xfbbf24);
    const amberTone = new THREE.Color(0xd97706);
    const whiteTone = new THREE.Color(0xf8fafc);
    const cyanTone = new THREE.Color(0x38bdf8);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Deterministic-feeling spherical distribution with depth
      const radius = 3.2 + Math.random() * 8.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.78;
      positions[i * 3 + 2] = radius * Math.cos(phi) - 1.2;

      const roll = Math.random();
      const chosen =
        roll < 0.45 ? goldTone : roll < 0.72 ? whiteTone : roll < 0.9 ? amberTone : cyanTone;

      colors[i * 3] = chosen.r;
      colors[i * 3 + 1] = chosen.g;
      colors[i * 3 + 2] = chosen.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleTex = createParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.14,
      map: particleTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    const particleCloud = new THREE.Points(particleGeo, particleMat);
    scene.add(particleCloud);

    // Pre-compile shaders on GPU devices
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Mouse pointer target (normalized -1..1)
    const mouseTarget = { x: 0, y: 0 };
    const mouseSmoothed = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      mouseTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseTarget.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      updateCameraFraming(w);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    let frameId = 0;
    let isDisposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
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

    const baseCameraZDesktop = 7.6;
    const baseCameraZMobile = 8.6;

    function animate() {
      if (isDisposed) return;

      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();
      const scrollProgress = scrollProgressRef.current;

      // Smooth exponential damping for mouse interactivity
      mouseSmoothed.x = THREE.MathUtils.damp(mouseSmoothed.x, mouseTarget.x, 4.2, delta);
      mouseSmoothed.y = THREE.MathUtils.damp(mouseSmoothed.y, mouseTarget.y, 4.2, delta);

      const motionScale = prefersReducedMotion ? 0 : 1;

      // Geodesic core dual rotation + subtle pulsation
      innerCore.rotation.y += delta * 0.14 * motionScale;
      innerCore.rotation.x += delta * 0.08 * motionScale;

      outerWireframe.rotation.y -= delta * 0.11 * motionScale;
      outerWireframe.rotation.z += delta * 0.07 * motionScale;
      outerNodes.rotation.copy(outerWireframe.rotation);

      const pulse = 1 + Math.sin(elapsed * 1.35) * 0.032 * motionScale;
      outerWireframe.scale.setScalar(pulse);
      outerNodes.scale.setScalar(pulse);

      // Orbital rings opposite rotation
      ringGold.rotation.z += delta * 0.24 * motionScale;
      ringGold.rotation.x = Math.PI / 3.1 + Math.sin(elapsed * 0.4) * 0.08 * motionScale;

      ringCyan.rotation.z -= delta * 0.19 * motionScale;
      ringCyan.rotation.y = -Math.PI / 5 + Math.cos(elapsed * 0.35) * 0.08 * motionScale;

      // Particle field gentle drift
      particleCloud.rotation.y = elapsed * 0.028 * motionScale + mouseSmoothed.x * 0.12;
      particleCloud.rotation.x = mouseSmoothed.y * 0.08;

      // Assembly group mouse reaction + scroll tilt
      _targetEuler.set(
        mouseSmoothed.y * 0.22 + scrollProgress * 0.35,
        mouseSmoothed.x * 0.32 + scrollProgress * 0.45,
        0
      );
      assemblyGroup.rotation.x = THREE.MathUtils.damp(
        assemblyGroup.rotation.x,
        _targetEuler.x,
        4.5,
        delta
      );
      assemblyGroup.rotation.y = THREE.MathUtils.damp(
        assemblyGroup.rotation.y,
        _targetEuler.y,
        4.5,
        delta
      );

      // Scroll-linked zoom & camera parallax
      const w = container ? container.clientWidth : window.innerWidth;
      const baseZ = w >= 1024 ? baseCameraZDesktop : baseCameraZMobile;
      const targetCamZ = baseZ - scrollProgress * 2.2;
      const baseCamX = w >= 1024 ? -1.35 : 0;

      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamZ, 5, delta);
      camera.position.x = THREE.MathUtils.damp(
        camera.position.x,
        baseCamX + mouseSmoothed.x * 0.32,
        4,
        delta
      );
      camera.position.y = THREE.MathUtils.damp(
        camera.position.y,
        (w >= 1024 ? 0.15 : -0.35) + mouseSmoothed.y * 0.22,
        4,
        delta
      );
      camera.lookAt(w >= 1024 ? -0.45 : 0, 0, 0);

      // Smoothly attenuate opacity as hero scrolls out
      const fade = Math.max(0.08, 1 - scrollProgress * 0.85);
      outerMat.opacity = 0.72 * fade;
      vertexNodesMat.opacity = 0.85 * fade;
      ringGoldMat.opacity = 0.85 * fade;
      ringCyanMat.opacity = 0.75 * fade;
      particleMat.opacity = 0.88 * fade;

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(animate);
      } else {
        frameId = requestAnimationFrame(animate);
      }
    }

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else if (isSoftwareGl) {
      frameId = window.setTimeout(animate, 16);
    } else {
      frameId = requestAnimationFrame(animate);
    }

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);

      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);

      // Complete Three.js resource disposal
      innerGeo.dispose();
      innerMat.dispose();
      outerGeo.dispose();
      outerMat.dispose();
      vertexNodesMat.dispose();
      ringGoldGeo.dispose();
      ringGoldMat.dispose();
      ringCyanGeo.dispose();
      ringCyanMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      particleTex.dispose();
      envRT.dispose();

      scene.clear();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, [scrollProgressRef]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full pointer-events-none"
    >
      {contextLost && (
        <div
          className="h-full w-full"
          style={{
            background:
              'radial-gradient(circle at 68% 42%, rgba(217, 119, 6, 0.16), rgba(56, 189, 248, 0.08) 38%, rgba(6, 9, 17, 1) 75%)',
          }}
        />
      )}
    </div>
  );
}
