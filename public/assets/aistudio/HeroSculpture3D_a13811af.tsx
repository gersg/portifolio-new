import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";

export const HeroSculpture3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const contentY = useTransform(scrollYProgress, [0, 0.35], [0, 80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const isMobile = window.innerWidth < 768;
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      42,
      el.clientWidth / el.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, isMobile ? 11.5 : 9.8);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    const group = new THREE.Group();
    if (!isMobile) {
      group.position.x = 2.2;
    }
    scene.add(group);

    // Núcleo geométrico facetado minimalista
    const coreGeo = new THREE.IcosahedronGeometry(2.05, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0f1624,
      metalness: 0.88,
      roughness: 0.24,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Malha fina champagne envolvendo o núcleo
    const wireGeo = new THREE.IcosahedronGeometry(2.1, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xe5a93c,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    group.add(wireMesh);

    // Anel orbital elegante
    const ringGeo = new THREE.TorusGeometry(3.25, 0.014, 16, 140);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xfcd34d,
      transparent: true,
      opacity: 0.35,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.8;
    ringMesh.rotation.y = 0.22;
    group.add(ringMesh);

    // Pontos sutis de referência espacial
    const count = isMobile ? 110 : 200;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 16;
      positions[i + 1] = (Math.random() - 0.5) * 12;
      positions[i + 2] = (Math.random() - 0.5) * 10;
    }
    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pointsMat = new THREE.PointsMaterial({
      color: 0xe5a93c,
      size: 0.035,
      transparent: true,
      opacity: 0.45,
    });
    const points = new THREE.Points(pointsGeo, pointsMat);
    scene.add(points);

    // Luzes equilibradas
    const ambient = new THREE.AmbientLight(0xdbeafe, 0.45);
    const warmKey = new THREE.PointLight(0xfcd34d, 14, 24);
    warmKey.position.set(4, 4, 6);
    const coolRim = new THREE.PointLight(0x60a5fa, 9, 24);
    coolRim.position.set(-5, -3, 4);
    scene.add(ambient, warmKey, coolRim);

    let pointerX = 0;
    let pointerY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 0.9;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 0.9;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!el) return;
      const mobileNow = window.innerWidth < 768;
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.position.z = mobileNow ? 11.5 : 9.8;
      group.position.x = mobileNow ? 0 : 2.2;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();

      coreMesh.rotation.y = t * 0.12 + pointerX * 0.35;
      coreMesh.rotation.x = Math.sin(t * 0.25) * 0.15 + pointerY * 0.35;
      wireMesh.rotation.copy(coreMesh.rotation);

      ringMesh.rotation.z = t * 0.16;
      points.rotation.y = -t * 0.02;

      camera.position.x += (pointerX * 0.65 - camera.position.x) * 0.04;
      camera.position.y += (-pointerY * 0.65 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      if (renderer.domElement.parentNode === el) {
        el.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden border-b border-white/[0.05]">
      <div
        ref={containerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-85"
      />
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#07090E] via-[#07090E]/75 to-transparent" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-transparent via-transparent to-[#07090E]" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-20 mx-auto w-full max-w-6xl px-6 py-24"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="font-mono text-xs uppercase tracking-[0.2em] text-[#E5A93C]"
        >
          Estratégia B2B / B2G • Growth • Arquitetura de IA
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-3xl text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[1.06] text-[#F4F6F9]"
        >
          Negócios complexos, arquitetados com{" "}
          <span className="text-[#FCD34D]">clareza e inteligência.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#8E99AD]"
        >
          20 anos de atuação comercial em contas B2B e B2G unidos à construção de
          plataformas SaaS, agentes de IA e soluções de dados orientadas a resultado.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a
            href="#ecossistema"
            className="inline-flex items-center gap-2 rounded-full bg-[#E5A93C] px-6 py-3 text-sm font-semibold text-[#07090E] transition hover:bg-[#FCD34D]"
          >
            Explorar Projetos
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <a
            href="https://github.com/gersg"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-medium text-[#F4F6F9] transition hover:border-white/25 hover:bg-white/[0.07]"
          >
            <Github className="h-4 w-4 text-[#E5A93C]" />
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/gersg"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-medium text-[#F4F6F9] transition hover:border-white/25 hover:bg-white/[0.07]"
          >
            <Linkedin className="h-4 w-4 text-[#E5A93C]" />
            LinkedIn
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.45 }}
          className="mt-16 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/[0.07] pt-7"
        >
          <div>
            <p className="font-mono text-xl sm:text-2xl font-semibold text-[#F4F6F9]">20+ anos</p>
            <p className="mt-1 text-xs text-[#8E99AD]">Comercial B2B / B2G</p>
          </div>
          <div>
            <p className="font-mono text-xl sm:text-2xl font-semibold text-[#FCD34D]">3 pódios</p>
            <p className="mt-1 text-xs text-[#8E99AD]">NASA Apps • ENAP • IMD</p>
          </div>
          <div>
            <p className="font-mono text-xl sm:text-2xl font-semibold text-[#F4F6F9]">Full-Stack + IA</p>
            <p className="mt-1 text-xs text-[#8E99AD]">Da tese ao produto</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};
