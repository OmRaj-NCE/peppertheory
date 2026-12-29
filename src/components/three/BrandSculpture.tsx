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
 * Abstract Pepper Theory kinetic installation built purely procedurally:
 * - Pepper Coral (#FF7357) glossy organic torus-knot core
 * - Electric Lime (#C7F36B) orbiting ribbon ring
 * - Translucent frosted glass wireframe halo
 * - Theory Blue (#5265F5) & Soft Punch (#E9B8D0) floating precision satellites
 *
 * Optimised for performance:
 * - DPR capped at 2
 * - Pauses RAF when off-screen via IntersectionObserver
 * - Disposes geometries, materials, and renderer on unmount
 * - Gracefully swaps to <SceneFallback /> on mobile, reduced-motion, or non-WebGL
 */
export function BrandSculpture({ className }: BrandSculptureProps) {
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const shouldRender3D = isDesktop && !reducedMotion && !webglFailed;

  useEffect(() => {
    if (!shouldRender3D) return;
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
      queueMicrotask(() => setWebglFailed(true));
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

    // Studio 3-point lighting matching brand palette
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

    // Core Pepper Coral sculpture
    const coreGeo = new THREE.TorusKnotGeometry(1.12, 0.34, 148, 28, 2, 3);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0xff7357,
      roughness: 0.22,
      metalness: 0.12,
      clearcoat: 0.9,
      clearcoatRoughness: 0.16,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Electric Lime orbiting accent ring
    const ringGeo = new THREE.TorusGeometry(1.92, 0.055, 20, 120);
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

    // Translucent glass halo shell
    const haloGeo = new THREE.IcosahedronGeometry(2.15, 1);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xf5f0e8,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    group.add(haloMesh);

    // Theory Blue precision cube satellite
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

    // Soft Punch sphere satellite
    const sphereGeo = new THREE.SphereGeometry(0.28, 32, 32);
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: 0xe9b8d0,
      roughness: 0.25,
      metalness: 0.08,
      clearcoat: 0.8,
    });
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    sphereMesh.position.set(1.95, 1.25, -0.35);
    group.add(sphereMesh);

    // Pointer target smoothing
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

    // Handle context loss gracefully
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    // Resize observer
    const onResize = () => {
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // Pause animation when off-screen
    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      coreMesh.rotation.y = t * 0.28;
      coreMesh.rotation.x = Math.sin(t * 0.35) * 0.22;

      ringMesh.rotation.z = t * 0.24;
      haloMesh.rotation.y = -t * 0.1;

      cubeMesh.rotation.x = t * 0.5;
      cubeMesh.rotation.y = t * 0.65;
      cubeMesh.position.y = 1.05 + Math.sin(t * 1.1) * 0.22;

      sphereMesh.position.y = 1.25 + Math.cos(t * 1.35) * 0.2;

      // Smooth pointer tilt
      group.rotation.y += (pointer.x * 0.45 - group.rotation.y) * 0.06;
      group.rotation.x += (pointer.y * 0.28 - group.rotation.x) * 0.06;

      renderer.render(scene, camera);
    };
    tick();

    return () => {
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
        className="relative z-10 h-full w-full cursor-grab active:cursor-grabbing"
        role="img"
        aria-label="Interactive 3D Pepper Theory sculptural installation — move pointer to rotate"
      />
      <span className="eyebrow pointer-events-none absolute bottom-5 left-5 z-20 text-[#F5F0E8]/60">
        Interactive 3D · Move Pointer
      </span>
    </div>
  );
}
