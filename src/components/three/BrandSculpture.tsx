"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import { SceneFallback } from "./SceneFallback";

interface BrandSculptureProps {
  className?: string;
}

/**
 * System 06 — Selective 3D Brand Sculpture (Direct Three.js WebGL).
 * Performance-tuned:
 * - Defers WebGL boot to idle frame so initial hero paint stays instant (near-zero TBT)
 * - Lower clean segment count (96x18) + DPR capped at 2
 * - Uses performance.now() instead of deprecated THREE.Clock
 * - Pauses RAF when off-screen or tab is hidden + full disposal on unmount
 */
export function BrandSculpture({ className }: BrandSculptureProps) {
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [ready, setReady] = useState(false);

  const shouldRender3D = isDesktop && !reducedMotion && !webglFailed;

  useEffect(() => {
    if (!shouldRender3D) return;
    let cancelled = false;
    let cleanupFn: (() => void) | undefined;

    const boot = () => {
      if (cancelled) return;
      const container = mountRef.current;
      if (!container) return;

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
      } catch {
        setWebglFailed(true);
        return;
      }

      const width = container.clientWidth || 480;
      const height = container.clientHeight || 480;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0.25, 6.2);

      const ambient = new THREE.AmbientLight(0xf5f0e8, 0.55);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xfff5ec, 2.2);
      keyLight.position.set(4, 5, 5);
      scene.add(keyLight);

      const rimBlue = new THREE.DirectionalLight(0x5265f5, 2.4);
      rimBlue.position.set(-5, -2, 3);
      scene.add(rimBlue);

      const rimLime = new THREE.PointLight(0xc7f36b, 18, 16);
      rimLime.position.set(3.2, -2.5, 2.5);
      scene.add(rimLime);

      const group = new THREE.Group();
      scene.add(group);

      // Smooth balanced geometry (identical look, ~2.5x lighter on GPU)
      const coreGeo = new THREE.TorusKnotGeometry(1.12, 0.34, 96, 18, 2, 3);
      const coreMat = new THREE.MeshPhysicalMaterial({
        color: 0xff7357,
        roughness: 0.22,
        metalness: 0.12,
        clearcoat: 0.9,
        clearcoatRoughness: 0.16,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      group.add(coreMesh);

      const ringGeo = new THREE.TorusGeometry(1.92, 0.055, 16, 84);
      const ringMat = new THREE.MeshStandardMaterial({
        color: 0xc7f36b,
        roughness: 0.28,
        metalness: 0.45,
        emissive: 0x3b4d0c,
        emissiveIntensity: 0.25,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.set(Math.PI * 0.36, 0.28, 0);
      group.add(ringMesh);

      const haloGeo = new THREE.IcosahedronGeometry(2.15, 1);
      const haloMat = new THREE.MeshBasicMaterial({
        color: 0xf5f0e8,
        wireframe: true,
        transparent: true,
        opacity: 0.14,
      });
      const haloMesh = new THREE.Mesh(haloGeo, haloMat);
      group.add(haloMesh);

      const cubeGeo = new THREE.BoxGeometry(0.46, 0.46, 0.46);
      const cubeMat = new THREE.MeshPhysicalMaterial({
        color: 0x5265f5,
        roughness: 0.18,
        metalness: 0.35,
        clearcoat: 0.7,
      });
      const cubeMesh = new THREE.Mesh(cubeGeo, cubeMat);
      cubeMesh.position.set(-2.05, 1.05, 0.6);
      group.add(cubeMesh);

      const sphereGeo = new THREE.SphereGeometry(0.28, 24, 24);
      const sphereMat = new THREE.MeshPhysicalMaterial({
        color: 0xe9b8d0,
        roughness: 0.25,
        metalness: 0.08,
        clearcoat: 0.8,
      });
      const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
      sphereMesh.position.set(1.95, 1.25, -0.35);
      group.add(sphereMesh);

      const pointer = { x: 0, y: 0 };
      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      };
      const onPointerLeave = () => {
        pointer.x = 0;
        pointer.y = 0;
      };
      container.addEventListener("pointermove", onPointerMove);
      container.addEventListener("pointerleave", onPointerLeave);

      const onContextLost = (e: Event) => {
        e.preventDefault();
        setWebglFailed(true);
      };
      renderer.domElement.addEventListener("webglcontextlost", onContextLost);

      const onResize = () => {
        const w = container.clientWidth || 480;
        const h = container.clientHeight || 480;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", onResize);

      let isVisible = true;
      const io = new IntersectionObserver(
        (entries) => {
          isVisible = entries.some((e) => e.isIntersecting);
        },
        { threshold: 0.05 }
      );
      io.observe(container);

      const startTime = performance.now();
      let rafId = 0;

      const tick = (now: number) => {
        rafId = window.requestAnimationFrame(tick);
        if (!isVisible || document.hidden) return;

        const t = (now - startTime) * 0.001;
        coreMesh.rotation.y = t * 0.28;
        coreMesh.rotation.x = Math.sin(t * 0.35) * 0.22;

        ringMesh.rotation.z = t * 0.24;
        haloMesh.rotation.y = -t * 0.1;

        cubeMesh.rotation.x = t * 0.5;
        cubeMesh.rotation.y = t * 0.65;
        cubeMesh.position.y = 1.05 + Math.sin(t * 1.1) * 0.22;

        sphereMesh.position.y = 1.25 + Math.cos(t * 1.35) * 0.2;

        group.rotation.y += (pointer.x * 0.45 - group.rotation.y) * 0.06;
        group.rotation.x += (pointer.y * 0.28 - group.rotation.x) * 0.06;

        renderer.render(scene, camera);
      };
      rafId = window.requestAnimationFrame(tick);
      setReady(true);

      cleanupFn = () => {
        window.cancelAnimationFrame(rafId);
        io.disconnect();
        window.removeEventListener("resize", onResize);
        container.removeEventListener("pointermove", onPointerMove);
        container.removeEventListener("pointerleave", onPointerLeave);
        renderer.domElement.removeEventListener("webglcontextlost", onContextLost);

        [coreGeo, ringGeo, haloGeo, cubeGeo, sphereGeo].forEach((g) => g.dispose());
        [coreMat, ringMat, haloMat, cubeMat, sphereMat].forEach((m) => m.dispose());
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    };

    // Defer WebGL shader compile until after initial hero paint/hydration
    const timer = window.setTimeout(boot, 180);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      cleanupFn?.();
    };
  }, [shouldRender3D]);

  if (!shouldRender3D) {
    return <SceneFallback className={className} />;
  }

  return (
    <div
      className={cn(
        "relative aspect-square w-full overflow-hidden rounded-[2rem] border border-[#17151D]/12 bg-[#17151D]",
        className
      )}
    >
      {/* Instant visual placeholder until WebGL fades in */}
      {!ready && (
        <div className="absolute inset-0 z-0">
          <SceneFallback className="h-full w-full rounded-none border-0" />
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 h-56 w-56 rounded-full bg-[#FF7357]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -left-10 h-56 w-56 rounded-full bg-[#5265F5]/25 blur-3xl"
      />
      <div
        ref={mountRef}
        className={cn(
          "relative z-10 h-full w-full cursor-grab active:cursor-grabbing transition-opacity duration-500",
          ready ? "opacity-100" : "opacity-0"
        )}
        role="img"
        aria-label="Interactive 3D Pepper Theory sculptural installation — move pointer to rotate"
      />
      <span className="eyebrow pointer-events-none absolute bottom-5 left-5 z-20 text-[#F5F0E8]/60">
        Interactive 3D · Move Pointer
      </span>
    </div>
  );
}
