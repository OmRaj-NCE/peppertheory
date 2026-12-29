"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import { LiquidFallback } from "./LiquidFallback";

interface LiquidGlassSceneProps {
  accentHex?: string;
  className?: string;
}

/** Smooth teardrop LatheGeometry profile for suspended water droplets. */
function createTeardropGeometry(scale = 1, segments = 32): THREE.LatheGeometry {
  const points: THREE.Vector2[] = [];
  const steps = 20;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = t * Math.PI;
    const taper = Math.sin(angle) * (1 - 0.38 * Math.pow(t, 1.55));
    const r = Math.max(0.001, taper * 0.62 * scale);
    const y = (t - 0.48) * 1.68 * scale;
    points.push(new THREE.Vector2(r, y));
  }
  return new THREE.LatheGeometry(points, segments);
}

/**
 * Optical floating water droplets & liquid-glass WebGL sculpture (Direct Three.js).
 * Performance-tuned:
 * - Lazy-initializes WebGL ONLY when scrolled near viewport (zero initial load TBT!)
 * - Clean segment counts (~4x faster CPU morphing & GPU draw calls)
 * - Uses performance.now() instead of deprecated THREE.Clock
 * - Pauses RAF when off-screen or tab is hidden + full disposal on unmount
 */
export function LiquidGlassScene({
  accentHex = "#5265F5",
  className,
}: LiquidGlassSceneProps) {
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const outerRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const accentColorRef = useRef(new THREE.Color(accentHex));

  const [inRange, setInRange] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [ready, setReady] = useState(false);

  const shouldRender3D = isDesktop && !reducedMotion && !webglFailed;

  useEffect(() => {
    accentColorRef.current.set(accentHex);
  }, [accentHex]);

  // Only allocate WebGL context once section approaches viewport
  useEffect(() => {
    if (!shouldRender3D) return;
    const el = outerRef.current;
    if (!el || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInRange(true);
          io.disconnect();
        }
      },
      { rootMargin: "220px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shouldRender3D]);

  useEffect(() => {
    if (!shouldRender3D || !inRange) return;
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

    const width = container.clientWidth || 620;
    const height = container.clientHeight || 500;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    const ambient = new THREE.AmbientLight(0xf5f0e8, 0.48);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfffaf2, 2.8);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const rimTop = new THREE.DirectionalLight(0xe9f2ff, 1.8);
    rimTop.position.set(-5, 4, 4);
    scene.add(rimTop);

    const underBounce = new THREE.PointLight(0xff7357, 16, 18);
    underBounce.position.set(-2.5, -3.2, 2.2);
    scene.add(underBounce);

    const dynamicAccentLight = new THREE.PointLight(accentColorRef.current, 24, 18);
    dynamicAccentLight.position.set(2.8, 2.0, 2.0);
    scene.add(dynamicAccentLight);

    // Flowing brand-tinted backdrop spheres refracted through the droplets
    const backdropGroup = new THREE.Group();
    backdropGroup.position.z = -3.4;
    scene.add(backdropGroup);

    const silkGeo = new THREE.SphereGeometry(2.15, 24, 24);
    const silkAccentMat = new THREE.MeshBasicMaterial({
      color: accentColorRef.current.clone(),
      transparent: true,
      opacity: 0.48,
    });
    const silkAccent = new THREE.Mesh(silkGeo, silkAccentMat);
    silkAccent.position.set(-1.3, 0.9, -0.4);
    backdropGroup.add(silkAccent);

    const silkCoralGeo = new THREE.SphereGeometry(1.9, 24, 24);
    const silkCoralMat = new THREE.MeshBasicMaterial({
      color: 0xff7357,
      transparent: true,
      opacity: 0.36,
    });
    const silkCoral = new THREE.Mesh(silkCoralGeo, silkCoralMat);
    silkCoral.position.set(1.65, -0.85, -0.6);
    backdropGroup.add(silkCoral);

    const silkLimeGeo = new THREE.SphereGeometry(1.25, 20, 20);
    const silkLimeMat = new THREE.MeshBasicMaterial({
      color: 0xc7f36b,
      transparent: true,
      opacity: 0.24,
    });
    const silkLime = new THREE.Mesh(silkLimeGeo, silkLimeMat);
    silkLime.position.set(0.3, 1.8, -1.0);
    backdropGroup.add(silkLime);

    const cluster = new THREE.Group();
    scene.add(cluster);

    const waterGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.92,
      transparent: true,
      opacity: 1,
      roughness: 0.05,
      metalness: 0,
      ior: 1.38,
      thickness: 1.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      attenuationColor: new THREE.Color(0xeef4ff),
      attenuationDistance: 4.5,
      specularIntensity: 1.0,
    });

    const frostedGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xf7f2eb,
      transmission: 0.82,
      transparent: true,
      opacity: 1,
      roughness: 0.16,
      metalness: 0,
      ior: 1.44,
      thickness: 1.35,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
      attenuationColor: new THREE.Color(0xe9b8d0),
      attenuationDistance: 3.6,
    });

    const dropletMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.95,
      transparent: true,
      opacity: 1,
      roughness: 0.03,
      metalness: 0,
      ior: 1.34,
      thickness: 1.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      attenuationColor: new THREE.Color(0xffffff),
      attenuationDistance: 5.5,
    });

    // Balanced 36x36 geometry (~4x lighter than 72x72 with silky smooth shading)
    const heroGeo = new THREE.SphereGeometry(1.42, 36, 36);
    const heroBasePos = heroGeo.attributes.position.array.slice() as Float32Array;
    const heroMesh = new THREE.Mesh(heroGeo, waterGlassMat);
    heroMesh.position.set(0.05, 0.05, 0.25);
    cluster.add(heroMesh);

    const dropAGeo = createTeardropGeometry(0.68, 32);
    const dropAMesh = new THREE.Mesh(dropAGeo, dropletMat);
    dropAMesh.position.set(2.05, 1.02, 0.72);
    dropAMesh.rotation.z = -0.22;
    cluster.add(dropAMesh);

    const dropBGeo = createTeardropGeometry(0.46, 26);
    const dropBMesh = new THREE.Mesh(dropBGeo, dropletMat);
    dropBMesh.position.set(-2.15, -0.78, 0.92);
    dropBMesh.rotation.z = 0.28;
    cluster.add(dropBMesh);

    const pebbleAGeo = new THREE.SphereGeometry(0.76, 28, 28);
    const pebbleAMesh = new THREE.Mesh(pebbleAGeo, frostedGlassMat);
    pebbleAMesh.scale.set(1.22, 0.68, 0.92);
    pebbleAMesh.position.set(-1.62, 1.08, -0.55);
    pebbleAMesh.rotation.set(0.32, 0.5, -0.28);
    cluster.add(pebbleAMesh);

    const pebbleBGeo = new THREE.SphereGeometry(0.56, 24, 24);
    const pebbleBMesh = new THREE.Mesh(pebbleBGeo, frostedGlassMat);
    pebbleBMesh.scale.set(1.18, 0.72, 0.88);
    pebbleBMesh.position.set(1.68, -1.18, -0.35);
    pebbleBMesh.rotation.set(-0.22, 0.4, 0.2);
    cluster.add(pebbleBMesh);

    const microGeo = new THREE.SphereGeometry(0.19, 18, 18);
    const microA = new THREE.Mesh(microGeo, dropletMat);
    microA.position.set(-0.78, -1.45, 1.45);
    cluster.add(microA);

    const microB = new THREE.Mesh(microGeo, dropletMat);
    microB.scale.setScalar(0.68);
    microB.position.set(1.05, 1.56, 1.25);
    cluster.add(microB);

    const orbitGeo = new THREE.TorusGeometry(2.38, 0.009, 10, 96);
    const orbitMat = new THREE.MeshBasicMaterial({
      color: 0xf5f0e8,
      transparent: true,
      opacity: 0.16,
    });
    const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
    orbitRing.rotation.set(Math.PI * 0.42, 0.22, 0);
    cluster.add(orbitRing);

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
      const w = container.clientWidth || 620;
      const h = container.clientHeight || 500;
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
      { threshold: 0.04 }
    );
    io.observe(container);

    const startTime = performance.now();
    let rafId = 0;
    let frameCount = 0;
    const posAttr = heroGeo.attributes.position as THREE.BufferAttribute;

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (!isVisible || document.hidden) return;

      const t = (now - startTime) * 0.001;
      frameCount += 1;

      silkAccentMat.color.lerp(accentColorRef.current, 0.035);
      dynamicAccentLight.color.lerp(accentColorRef.current, 0.035);

      // Smooth morphing vertex update every 2nd frame for half the CPU load
      if (frameCount % 2 === 0 || frameCount === 1) {
        for (let i = 0; i < posAttr.count; i++) {
          const ix = i * 3;
          const bx = heroBasePos[ix];
          const by = heroBasePos[ix + 1];
          const bz = heroBasePos[ix + 2];
          const wave =
            Math.sin(bx * 1.45 + t * 0.72) * 0.065 +
            Math.cos(by * 1.65 - t * 0.58) * 0.055 +
            Math.sin(bz * 1.25 + t * 0.45) * 0.045;
          const s = 1 + wave;
          posAttr.setXYZ(i, bx * s, by * s, bz * s);
        }
        posAttr.needsUpdate = true;
        heroGeo.computeVertexNormals();
      }

      heroMesh.position.y = 0.05 + Math.sin(t * 0.55) * 0.14;
      heroMesh.rotation.y = t * 0.08;

      dropAMesh.position.y = 1.02 + Math.sin(t * 0.78 + 1.1) * 0.18;
      dropAMesh.position.x = 2.05 + Math.cos(t * 0.45) * 0.08;
      dropAMesh.rotation.z = -0.22 + Math.sin(t * 0.5) * 0.06;

      dropBMesh.position.y = -0.78 + Math.cos(t * 0.68 + 0.5) * 0.16;
      dropBMesh.rotation.z = 0.28 + Math.cos(t * 0.48) * 0.06;

      pebbleAMesh.position.y = 1.08 + Math.cos(t * 0.42 + 2.0) * 0.14;
      pebbleAMesh.rotation.y = 0.5 + t * 0.06;

      pebbleBMesh.position.y = -1.18 + Math.sin(t * 0.48 + 0.8) * 0.14;
      pebbleBMesh.rotation.y = 0.4 - t * 0.05;

      microA.position.y = -1.45 + Math.sin(t * 0.9 + 0.2) * 0.15;
      microB.position.y = 1.56 + Math.cos(t * 0.82 + 1.8) * 0.14;

      orbitRing.rotation.z = t * 0.05;

      silkAccent.position.x = -1.3 + Math.sin(t * 0.25) * 0.45;
      silkCoral.position.y = -0.85 + Math.cos(t * 0.22) * 0.4;
      silkLime.position.x = 0.3 + Math.cos(t * 0.3) * 0.38;

      cluster.rotation.y += (pointer.x * 0.26 - cluster.rotation.y) * 0.04;
      cluster.rotation.x += (pointer.y * 0.16 - cluster.rotation.x) * 0.04;

      renderer.render(scene, camera);
    };
    rafId = window.requestAnimationFrame(tick);
    queueMicrotask(() => setReady(true));

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);

      [
        heroGeo,
        dropAGeo,
        dropBGeo,
        pebbleAGeo,
        pebbleBGeo,
        microGeo,
        orbitGeo,
        silkGeo,
        silkCoralGeo,
        silkLimeGeo,
      ].forEach((g) => g.dispose());
      [
        waterGlassMat,
        frostedGlassMat,
        dropletMat,
        orbitMat,
        silkAccentMat,
        silkCoralMat,
        silkLimeMat,
      ].forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [shouldRender3D, inRange]);

  if (!shouldRender3D) {
    return <LiquidFallback accentHex={accentHex} className={className} />;
  }

  return (
    <div
      ref={outerRef}
      className={cn(
        "relative aspect-[5/4] w-full overflow-hidden rounded-[2rem] border border-[#F5F0E8]/12 bg-[#121018] shadow-[0_36px_80px_-30px_rgba(0,0,0,0.75)]",
        className
      )}
    >
      {!ready && (
        <div className="absolute inset-0 z-0">
          <LiquidFallback accentHex={accentHex} className="h-full w-full rounded-none border-0" />
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -left-10 h-64 w-64 rounded-full opacity-22 blur-[95px] transition-colors duration-700"
        style={{ backgroundColor: accentHex }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-12 h-64 w-64 rounded-full bg-[#FF7357]/18 blur-[95px]"
      />
      <div
        ref={mountRef}
        className={cn(
          "relative z-10 h-full w-full cursor-pointer transition-opacity duration-500",
          ready ? "opacity-100" : "opacity-0"
        )}
        role="img"
        aria-label="Interactive translucent water droplets and liquid glass sculpture — move pointer to refract light"
      />
    </div>
  );
}
