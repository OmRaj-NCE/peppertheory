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

/**
 * Builds a realistic smooth teardrop LatheGeometry profile for suspended water droplets.
 */
function createTeardropGeometry(scale = 1, segments = 48): THREE.LatheGeometry {
  const points: THREE.Vector2[] = [];
  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps; // 0 = bottom rounded pole, 1 = upper tapered crown
    const angle = t * Math.PI;
    const taper = Math.pow(Math.sin(angle), 1) * (1 - 0.38 * Math.pow(t, 1.55));
    const r = Math.max(0.001, taper * 0.62 * scale);
    const y = (t - 0.48) * 1.68 * scale;
    points.push(new THREE.Vector2(r, y));
  }
  return new THREE.LatheGeometry(points, segments);
}

/**
 * Optical floating water droplets & liquid-glass WebGL sculpture (Direct Three.js).
 * - Uses physical glass transmission (IOR 1.38–1.44), thickness, clearcoat, and soft reflections.
 * - Soft flowing silk light planes behind the droplets bend authentic Pepper Theory hues
 *   through each translucent droplet.
 * - Completely independent of scroll position — pure slow zero-gravity motion.
 * - Pauses RAF off-screen via IntersectionObserver, caps DPR <= 2, full GPU disposal.
 */
export function LiquidGlassScene({
  accentHex = "#5265F5",
  className,
}: LiquidGlassSceneProps) {
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const mountRef = useRef<HTMLDivElement>(null);
  const accentColorRef = useRef(new THREE.Color(accentHex));
  const [webglFailed, setWebglFailed] = useState(false);

  const shouldRender3D = isDesktop && !reducedMotion && !webglFailed;

  useEffect(() => {
    accentColorRef.current.set(accentHex);
  }, [accentHex]);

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

    // Soft natural studio lighting (warm cream key + cool water rim + gentle fill)
    const ambient = new THREE.AmbientLight(0xf5f0e8, 0.45);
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

    // Flowing silk-light orbs placed BEHIND the droplets so transmission refracts real brand hues
    const backdropGroup = new THREE.Group();
    backdropGroup.position.z = -3.4;
    scene.add(backdropGroup);

    const silkGeo = new THREE.SphereGeometry(2.15, 40, 40);
    const silkAccentMat = new THREE.MeshBasicMaterial({
      color: accentColorRef.current.clone(),
      transparent: true,
      opacity: 0.48,
    });
    const silkAccent = new THREE.Mesh(silkGeo, silkAccentMat);
    silkAccent.position.set(-1.3, 0.9, -0.4);
    backdropGroup.add(silkAccent);

    const silkCoralGeo = new THREE.SphereGeometry(1.9, 40, 40);
    const silkCoralMat = new THREE.MeshBasicMaterial({
      color: 0xff7357,
      transparent: true,
      opacity: 0.36,
    });
    const silkCoral = new THREE.Mesh(silkCoralGeo, silkCoralMat);
    silkCoral.position.set(1.65, -0.85, -0.6);
    backdropGroup.add(silkCoral);

    const silkLimeGeo = new THREE.SphereGeometry(1.25, 32, 32);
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

    // Shared high-realism optical liquid-glass material
    const waterGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.94,
      transparent: true,
      opacity: 1,
      roughness: 0.05,
      metalness: 0,
      ior: 1.38,
      thickness: 1.85,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      attenuationColor: new THREE.Color(0xeef4ff),
      attenuationDistance: 4.5,
      specularIntensity: 1.0,
    });

    const frostedGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xf7f2eb,
      transmission: 0.84,
      transparent: true,
      opacity: 1,
      roughness: 0.16,
      metalness: 0,
      ior: 1.44,
      thickness: 1.4,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
      attenuationColor: new THREE.Color(0xe9b8d0),
      attenuationDistance: 3.6,
    });

    const dropletMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.96,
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

    // 1. Primary organic morphing liquid-glass lens
    const heroGeo = new THREE.SphereGeometry(1.42, 72, 72);
    const heroBasePos = heroGeo.attributes.position.array.slice() as Float32Array;
    const heroMesh = new THREE.Mesh(heroGeo, waterGlassMat);
    heroMesh.position.set(0.05, 0.05, 0.25);
    cluster.add(heroMesh);

    // 2. Upper-right realistic water droplet (teardrop lathe)
    const dropAGeo = createTeardropGeometry(0.68, 48);
    const dropAMesh = new THREE.Mesh(dropAGeo, dropletMat);
    dropAMesh.position.set(2.05, 1.02, 0.72);
    dropAMesh.rotation.z = -0.22;
    cluster.add(dropAMesh);

    // 3. Lower-left smaller teardrop droplet
    const dropBGeo = createTeardropGeometry(0.46, 40);
    const dropBMesh = new THREE.Mesh(dropBGeo, dropletMat);
    dropBMesh.position.set(-2.15, -0.78, 0.92);
    dropBMesh.rotation.z = 0.28;
    cluster.add(dropBMesh);

    // 4. Sculpted frosted-glass pebble (soft organic oblate form)
    const pebbleAGeo = new THREE.SphereGeometry(0.76, 48, 48);
    const pebbleAMesh = new THREE.Mesh(pebbleAGeo, frostedGlassMat);
    pebbleAMesh.scale.set(1.22, 0.68, 0.92);
    pebbleAMesh.position.set(-1.62, 1.08, -0.55);
    pebbleAMesh.rotation.set(0.32, 0.5, -0.28);
    cluster.add(pebbleAMesh);

    // 5. Lower-right glass pebble
    const pebbleBGeo = new THREE.SphereGeometry(0.56, 40, 40);
    const pebbleBMesh = new THREE.Mesh(pebbleBGeo, frostedGlassMat);
    pebbleBMesh.scale.set(1.18, 0.72, 0.88);
    pebbleBMesh.position.set(1.68, -1.18, -0.35);
    pebbleBMesh.rotation.set(-0.22, 0.4, 0.2);
    cluster.add(pebbleBMesh);

    // 6 & 7. Micro suspended condensation droplets for subtle optical depth
    const microGeo = new THREE.SphereGeometry(0.19, 28, 28);
    const microA = new THREE.Mesh(microGeo, dropletMat);
    microA.position.set(-0.78, -1.45, 1.45);
    cluster.add(microA);

    const microB = new THREE.Mesh(microGeo, dropletMat);
    microB.scale.setScalar(0.68);
    microB.position.set(1.05, 1.56, 1.25);
    cluster.add(microB);

    // Subtle delicate orbital hairline ring (minimalist studio touch)
    const orbitGeo = new THREE.TorusGeometry(2.38, 0.009, 12, 128);
    const orbitMat = new THREE.MeshBasicMaterial({
      color: 0xf5f0e8,
      transparent: true,
      opacity: 0.16,
    });
    const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
    orbitRing.rotation.set(Math.PI * 0.42, 0.22, 0);
    cluster.add(orbitRing);

    // Pointer smoothing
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

    // Pause RAF when off-screen
    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.04 }
    );
    io.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;
    const posAttr = heroGeo.attributes.position as THREE.BufferAttribute;

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      if (!isVisible) return;

      const t = clock.getElapsedTime();

      // Smoothly tint the accent refraction plane & point light
      silkAccentMat.color.lerp(accentColorRef.current, 0.035);
      dynamicAccentLight.color.lerp(accentColorRef.current, 0.035);

      // Gentle liquid vertex breathing on the primary hero lens (slow, believable surface tension)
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

      // Zero-gravity floating drift across all translucent forms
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

      // Subtle silk backdrop flow
      silkAccent.position.x = -1.3 + Math.sin(t * 0.25) * 0.45;
      silkCoral.position.y = -0.85 + Math.cos(t * 0.22) * 0.4;
      silkLime.position.x = 0.3 + Math.cos(t * 0.3) * 0.38;

      // Calm pointer perspective tilt (never dizzying)
      cluster.rotation.y += (pointer.x * 0.26 - cluster.rotation.y) * 0.04;
      cluster.rotation.x += (pointer.y * 0.16 - cluster.rotation.x) * 0.04;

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
  }, [shouldRender3D]);

  if (!shouldRender3D) {
    return <LiquidFallback accentHex={accentHex} className={className} />;
  }

  return (
    <div
      className={cn(
        "relative aspect-[5/4] w-full overflow-hidden rounded-[2rem] border border-[#F5F0E8]/12 bg-[#121018] shadow-[0_36px_80px_-30px_rgba(0,0,0,0.75)]",
        className
      )}
    >
      {/* Subtle inner depth halo */}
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
        className="relative z-10 h-full w-full cursor-pointer"
        role="img"
        aria-label="Interactive translucent water droplets and liquid glass sculpture — move pointer to refract light"
      />
    </div>
  );
}
