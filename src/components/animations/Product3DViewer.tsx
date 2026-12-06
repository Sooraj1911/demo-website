"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import gsap from "gsap";
import { Rotate3d } from "lucide-react";
import { buildProductGroup } from "@/components/three/buildProductMesh";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export type CameraPreset = "front" | "three-quarter" | "top-detail" | "profile";

const CAMERA_PRESETS: Record<CameraPreset, [number, number, number]> = {
  front: [0.4, 0.55, 4.9],
  "three-quarter": [3.35, 1.35, 3.55],
  "top-detail": [-2.45, 3.1, 2.8],
  profile: [-3.35, 0.65, -3.1],
};

interface Product3DViewerProps {
  productId?: string;
  finishHex?: string;
  cameraPreset?: CameraPreset;
  className?: string;
  autoRotate?: boolean;
  showHint?: boolean;
  alt?: string;
}

/**
 * Real-time Three.js WebGL 3D product stage with PBR studio reflections,
 * 360-degree OrbitControls drag rotation, and GSAP camera preset transitions.
 */
export function Product3DViewer({
  productId = "kova-one",
  finishHex = "#18181A",
  cameraPreset = "three-quarter",
  className = "",
  autoRotate = true,
  showHint = true,
  alt = "Interactive 3D product model",
}: Product3DViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    const [cx, cy, cz] = CAMERA_PRESETS[cameraPreset];
    camera.position.set(cx, cy, cz);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    // Allow vertical page scrolling over the 3D canvas on touch devices
    renderer.domElement.style.touchAction = "pan-y";

    container.appendChild(renderer.domElement);

    // Realistic studio HDR-style reflections via RoomEnvironment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Subtle key & rim lights for crisp metal edges
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(4, 6, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xdcc39a, 0.9);
    rimLight.position.set(-4, 3, -3);
    scene.add(rimLight);

    // Build 3D product geometry
    const { group, dispose } = buildProductGroup(productId, finishHex);
    scene.add(group);

    // OrbitControls for true 360-degree user drag rotation
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false; // Keep wheel free for slide/page navigation
    controls.enablePan = false;
    controls.minPolarAngle = Math.PI * 0.18;
    controls.maxPolarAngle = Math.PI * 0.62;
    controls.autoRotate = autoRotate && !prefersReducedMotion;
    controls.autoRotateSpeed = 1.35;
    controls.target.set(0, -0.05, 0);
    controls.update();
    // Re-apply pan-y after OrbitControls initialization so touch vertical scroll works smoothly
    renderer.domElement.style.touchAction = "pan-y";
    controlsRef.current = controls;

    // ResizeObserver for responsive canvas sizing
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    // Animation loop
    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.dispose();
      dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      cameraRef.current = null;
      controlsRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId, finishHex, autoRotate, prefersReducedMotion]);

  // Smoothly transition camera angle when cameraPreset prop changes
  useEffect(() => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;

    const [tx, ty, tz] = CAMERA_PRESETS[cameraPreset];
    if (prefersReducedMotion) {
      camera.position.set(tx, ty, tz);
      controls.update();
      return;
    }

    gsap.to(camera.position, {
      x: tx,
      y: ty,
      z: tz,
      duration: 1.15,
      ease: "power3.inOut",
      onUpdate: () => {
        controls.update();
      },
    });
  }, [cameraPreset, prefersReducedMotion]);

  return (
    <div
      className={`relative select-none ${className}`}
      aria-label={alt}
    >
      <div
        ref={containerRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
      />

      {showHint && (
        <div className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-[#1D1D1F]/10 bg-white/90 px-3.5 py-1.5 text-[11px] font-medium text-[#1D1D1F] backdrop-blur-md">
          <Rotate3d className="h-3.5 w-3.5 text-[#0071E3]" />
          <span>Drag to rotate</span>
        </div>
      )}
    </div>
  );
}
