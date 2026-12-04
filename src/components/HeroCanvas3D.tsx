import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface HeroCanvas3DProps {
  globalScrollRef: React.MutableRefObject<number>;
}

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
    gradient.addColorStop(0.24, 'rgba(243, 216, 155, 0.85)');
    gradient.addColorStop(0.58, 'rgba(226, 184, 107, 0.18)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function buildEquatorialReticleGeometry(radius: number, tickCount: number): THREE.BufferGeometry {
  const positions = new Float32Array(tickCount * 6);
  for (let i = 0; i < tickCount; i++) {
    const angle = (i / tickCount) * Math.PI * 2;
    const isMajor = i % 6 === 0;
    const innerR = radius - (isMajor ? 0.13 : 0.055);
    const outerR = radius;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);

    positions[i * 6] = cos * innerR;
    positions[i * 6 + 1] = 0;
    positions[i * 6 + 2] = sin * innerR;

    positions[i * 6 + 3] = cos * outerR;
    positions[i * 6 + 4] = 0;
    positions[i * 6 + 5] = sin * outerR;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  return geometry;
}

export default function HeroCanvas3D({ globalScrollRef }: HeroCanvas3DProps) {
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
    scene.fog = new THREE.FogExp2(0x09090b, 0.042);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, width >= 1024 ? 8.2 : 9.4);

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
    renderer.setClearColor(0x09090b, 0);

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.appendChild(canvas);

    // Studio Reflection Map for brushed carbon & champagne titanium
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Minimalist Studio Lighting Rig
    const ambientLight = new THREE.AmbientLight(0xe4e4e7, 0.42);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xe2e8f0, 0x09090b, 0.38);
    scene.add(hemiLight);

    const champagneLight = new THREE.PointLight(0xf3d89b, 38, 26, 1.75);
    champagneLight.position.set(4.2, 3.0, 4.4);
    scene.add(champagneLight);

    const platinumLight = new THREE.PointLight(0xcbd5e1, 22, 26, 1.75);
    platinumLight.position.set(-4.5, -2.6, 3.2);
    scene.add(platinumLight);

    // Composite Astrolabe Assembly
    const assemblyGroup = new THREE.Group();
    scene.add(assemblyGroup);

    // 1. Inner dark brushed carbon icosahedron (metalness 0.92, roughness 0.2)
    const innerGeo = new THREE.IcosahedronGeometry(1.44, 1);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x121216,
      metalness: 0.92,
      roughness: 0.2,
      flatShading: true,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    assemblyGroup.add(innerCore);

    // 2. Outer champagne titanium wireframe geodesic mesh
    const outerGeo = new THREE.IcosahedronGeometry(1.82, 1);
    const outerMat = new THREE.MeshStandardMaterial({
      color: 0xe2b86b,
      emissive: 0x856426,
      emissiveIntensity: 0.28,
      metalness: 0.85,
      roughness: 0.24,
      wireframe: true,
      transparent: true,
      opacity: 0.58,
    });
    const outerWireframe = new THREE.Mesh(outerGeo, outerMat);
    assemblyGroup.add(outerWireframe);

    const vertexNodesMat = new THREE.PointsMaterial({
      color: 0xf3d89b,
      size: 0.062,
      transparent: true,
      opacity: 0.82,
      sizeAttenuation: true,
    });
    const outerNodes = new THREE.Points(outerGeo, vertexNodesMat);
    assemblyGroup.add(outerNodes);

    // 3. Precision 48-tick Equatorial Calibration Reticle
    const reticleGeo = buildEquatorialReticleGeometry(2.26, 48);
    const reticleMat = new THREE.LineBasicMaterial({
      color: 0xe2b86b,
      transparent: true,
      opacity: 0.24,
    });
    const reticle = new THREE.LineSegments(reticleGeo, reticleMat);
    reticle.rotation.x = Math.PI / 14;
    assemblyGroup.add(reticle);

    // 4. Dual Opposite-Axis Orbital Rings + Beacons (Champagne + Platinum)
    const ringChampagneRadius = 2.66;
    const ringChampagneGeo = new THREE.TorusGeometry(ringChampagneRadius, 0.013, 16, 144);
    const ringChampagneMat = new THREE.MeshStandardMaterial({
      color: 0xf3d89b,
      emissive: 0xb08a42,
      emissiveIntensity: 0.45,
      metalness: 0.9,
      roughness: 0.18,
      transparent: true,
      opacity: 0.78,
    });
    const ringChampagneGroup = new THREE.Group();
    ringChampagneGroup.add(new THREE.Mesh(ringChampagneGeo, ringChampagneMat));

    const beaconGeo = new THREE.SphereGeometry(0.048, 16, 16);
    const champagneBeaconMat = new THREE.MeshBasicMaterial({ color: 0xfef3c7 });
    const champagneBeacon = new THREE.Mesh(beaconGeo, champagneBeaconMat);
    champagneBeacon.position.set(ringChampagneRadius, 0, 0);
    ringChampagneGroup.add(champagneBeacon);

    ringChampagneGroup.rotation.set(Math.PI / 3.1, Math.PI / 6, 0);
    assemblyGroup.add(ringChampagneGroup);

    const ringPlatinumRadius = 3.16;
    const ringPlatinumGeo = new THREE.TorusGeometry(ringPlatinumRadius, 0.011, 16, 160);
    const ringPlatinumMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      emissive: 0x475569,
      emissiveIntensity: 0.35,
      metalness: 0.85,
      roughness: 0.22,
      transparent: true,
      opacity: 0.52,
    });
    const ringPlatinumGroup = new THREE.Group();
    ringPlatinumGroup.add(new THREE.Mesh(ringPlatinumGeo, ringPlatinumMat));

    const platinumBeaconMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    const platinumBeacon = new THREE.Mesh(beaconGeo, platinumBeaconMat);
    platinumBeacon.position.set(-ringPlatinumRadius, 0, 0);
    ringPlatinumGroup.add(platinumBeacon);

    ringPlatinumGroup.rotation.set(-Math.PI / 3.4, -Math.PI / 5, Math.PI / 4);
    assemblyGroup.add(ringPlatinumGroup);

    // 5. Field of 420 volumetric champagne & alabaster spatial particles
    const PARTICLE_COUNT = 420;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);

    const champagneTone = new THREE.Color(0xf3d89b);
    const warmGoldTone = new THREE.Color(0xe2b86b);
    const alabasterTone = new THREE.Color(0xfafafa);
    const platinumTone = new THREE.Color(0x94a3b8);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const radius = 3.4 + Math.random() * 9.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.82;
      positions[i * 3 + 2] = radius * Math.cos(phi) - 1.5;

      const roll = Math.random();
      const chosen =
        roll < 0.38
          ? champagneTone
          : roll < 0.7
            ? alabasterTone
            : roll < 0.88
              ? warmGoldTone
              : platinumTone;

      colors[i * 3] = chosen.r;
      colors[i * 3 + 1] = chosen.g;
      colors[i * 3 + 2] = chosen.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleTex = createParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.11,
      map: particleTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    const particleCloud = new THREE.Points(particleGeo, particleMat);
    scene.add(particleCloud);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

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

    function animate() {
      if (isDisposed) return;

      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();
      const p = THREE.MathUtils.clamp(globalScrollRef.current, 0, 1);

      mouseSmoothed.x = THREE.MathUtils.damp(mouseSmoothed.x, mouseTarget.x, 4.2, delta);
      mouseSmoothed.y = THREE.MathUtils.damp(mouseSmoothed.y, mouseTarget.y, 4.2, delta);

      const motionScale = prefersReducedMotion ? 0 : 1;
      const w = container ? container.clientWidth : window.innerWidth;
      const isDesktop = w >= 1024;

      // Multi-stage scroll transitions:
      // Stage 1 (Hero: 0 -> 0.18): Right-aligned crisp hero astrolabe
      // Stage 2 (Mid-scroll: 0.18 -> 0.80): Geodesic expansion + orbital dolly behind reading sections
      // Stage 3 (Footer: 0.80 -> 1.0): Harmonic re-convergence for closing CTA
      const heroBlend = 1 - THREE.MathUtils.smoothstep(p, 0.02, 0.2);
      const midWave = Math.sin(THREE.MathUtils.clamp((p - 0.08) / 0.82, 0, 1) * Math.PI);
      const closingBlend = THREE.MathUtils.smoothstep(p, 0.78, 0.98);

      // Sculpture X position smoothly traverses from right (+1.85) -> ambient center (-0.65) -> right-center (+0.85)
      const targetGroupX = isDesktop
        ? heroBlend * 1.85 + (1 - heroBlend) * (closingBlend * 0.9 - midWave * 0.7)
        : 0;
      const targetGroupY = isDesktop ? (1 - heroBlend) * (0.2 - midWave * 0.35) : 0.35 * heroBlend;
      const targetGroupZ = -midWave * 2.4;

      assemblyGroup.position.x = THREE.MathUtils.damp(assemblyGroup.position.x, targetGroupX, 4.5, delta);
      assemblyGroup.position.y = THREE.MathUtils.damp(assemblyGroup.position.y, targetGroupY, 4.5, delta);
      assemblyGroup.position.z = THREE.MathUtils.damp(assemblyGroup.position.z, targetGroupZ, 4.5, delta);

      // Geodesic expansion during mid-scroll exploration + subtle breathing
      const pulse = 1 + Math.sin(elapsed * 1.15) * 0.024 * motionScale;
      const explodeScale = pulse + midWave * 0.36;
      outerWireframe.scale.setScalar(explodeScale);
      outerNodes.scale.setScalar(explodeScale);

      // Core & orbital rotation
      innerCore.rotation.y += delta * 0.11 * motionScale;
      innerCore.rotation.x += delta * 0.06 * motionScale;

      outerWireframe.rotation.y -= delta * 0.08 * motionScale;
      outerWireframe.rotation.z += delta * 0.05 * motionScale;
      outerNodes.rotation.copy(outerWireframe.rotation);

      reticle.rotation.y += delta * 0.045 * motionScale;
      reticle.rotation.z = midWave * 0.35;

      // Dual rings tilt gracefully with scroll stage
      ringChampagneGroup.rotation.z += delta * 0.2 * motionScale;
      ringChampagneGroup.rotation.x =
        Math.PI / 3.1 + Math.sin(elapsed * 0.35) * 0.06 * motionScale + midWave * 0.45;

      ringPlatinumGroup.rotation.z -= delta * 0.16 * motionScale;
      ringPlatinumGroup.rotation.y =
        -Math.PI / 5 + Math.cos(elapsed * 0.3) * 0.06 * motionScale - midWave * 0.4;

      // Particle field depth parallax on scroll
      particleCloud.rotation.y = elapsed * 0.02 * motionScale + mouseSmoothed.x * 0.09 + p * 0.8;
      particleCloud.rotation.x = mouseSmoothed.y * 0.06;
      particleCloud.position.z = THREE.MathUtils.damp(particleCloud.position.z, p * 2.8, 4, delta);

      // Smooth pointer orientation + scroll roll
      _targetEuler.set(
        mouseSmoothed.y * 0.18 + p * 0.9,
        mouseSmoothed.x * 0.26 + p * 1.4,
        p * 0.25
      );
      assemblyGroup.rotation.x = THREE.MathUtils.damp(
        assemblyGroup.rotation.x,
        _targetEuler.x,
        4.0,
        delta
      );
      assemblyGroup.rotation.y = THREE.MathUtils.damp(
        assemblyGroup.rotation.y,
        _targetEuler.y,
        4.0,
        delta
      );

      // Camera smooth orbital dolly
      const baseCamZ = isDesktop ? 8.2 : 9.4;
      const targetCamZ = baseCamZ - heroBlend * 0.3 + midWave * 1.4;
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamZ, 4.5, delta);
      camera.position.x = THREE.MathUtils.damp(camera.position.x, mouseSmoothed.x * 0.32, 4, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, mouseSmoothed.y * 0.22, 4, delta);
      camera.lookAt(0, 0, 0);

      // Attenuate scene opacity cleanly during dense reading sections, bloom gently in Hero & Closing CTA
      const ambientOpacity = Math.max(0.24, heroBlend * 1.0 + (1 - heroBlend) * (0.24 + closingBlend * 0.38));
      outerMat.opacity = 0.58 * ambientOpacity;
      vertexNodesMat.opacity = 0.82 * ambientOpacity;
      reticleMat.opacity = 0.24 * ambientOpacity;
      ringChampagneMat.opacity = 0.78 * ambientOpacity;
      ringPlatinumMat.opacity = 0.52 * ambientOpacity;
      particleMat.opacity = 0.78 * Math.max(0.35, ambientOpacity);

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

      innerGeo.dispose();
      innerMat.dispose();
      outerGeo.dispose();
      outerMat.dispose();
      vertexNodesMat.dispose();
      reticleGeo.dispose();
      reticleMat.dispose();
      ringChampagneGeo.dispose();
      ringChampagneMat.dispose();
      ringPlatinumGeo.dispose();
      ringPlatinumMat.dispose();
      beaconGeo.dispose();
      champagneBeaconMat.dispose();
      platinumBeaconMat.dispose();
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
  }, [globalScrollRef]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    >
      {contextLost && (
        <div
          className="h-full w-full"
          style={{
            background:
              'radial-gradient(circle at 72% 40%, rgba(226, 184, 107, 0.1), rgba(148, 163, 184, 0.05) 42%, rgba(9, 9, 11, 1) 76%)',
          }}
        />
      )}
    </div>
  );
}
