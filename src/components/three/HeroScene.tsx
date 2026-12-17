"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Stars, Float, OrbitControls } from "@react-three/drei";

interface HeroSceneProps {
  className?: string;
}

const COLORS = {
  primary: 0x00ff7f,
  secondary: 0x00c3ff,
  accent: 0x32cd32,
};

export function HeroScene({ className }: HeroSceneProps) {
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Only mount the 3D canvas on larger screens to keep mobile light.
  const shouldRender =
    typeof window !== "undefined" && window.innerWidth > 768;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (shouldRender) setMounted(true);
  }, [shouldRender]);

  if (!mounted || !shouldRender) {
    return (
      <div
        ref={containerRef}
        className={cn(
          "relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-panel/40 via-transparent to-panel/30 border border-line/40 shadow-[0_0_40px_rgba(0,255,127,0.06)]",
          className,
        )}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative z-10 text-center">
            <div className="w-24 h-24 rounded-full border border-primary/30 flex items-center justify-center mx-auto mb-4 animate-pulse shadow-[0_0_24px_rgba(0,255,127,0.15)]">
              <span className="text-primary font-mono font-bold text-lg">KN</span>
            </div>
            <p className="text-xs text-muted-text uppercase tracking-widest">Interactive 3D preview</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative aspect-video rounded-2xl overflow-hidden bg-deep-bg border border-line/50",
        className,
      )}
    >
      <Canvas
        shadows
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
        <ambientLight intensity={0.35} color={0xffffff} />
        <pointLight position={[5, 5, 5]} intensity={1.2} color={COLORS.primary} />
        <pointLight position={[-5, -2, 5]} intensity={0.8} color={COLORS.secondary} />

        {/* Central glowing object */}
        <mesh>
          <torusKnotGeometry args={[0.7, 0.14, 64, 8]} />
          <meshStandardMaterial
            color={COLORS.primary}
            emissive={COLORS.primary}
            emissiveIntensity={0.6}
            metalness={0.4}
            roughness={0.25}
          />
        </mesh>

        {/* Floating technical elements */}
        <mesh>
          <icosahedronGeometry args={[0.35, 0]} />
          <meshStandardMaterial color={COLORS.secondary} transparent opacity={0.55} />
        </mesh>
        <Float speed={3} rotationIntensity={2} floatIntensity={0.35}>
          <mesh position={[1.2, 0.6, -0.5]}>
            <boxGeometry args={[0.45, 0.45, 0.45]} />
            <meshStandardMaterial color={COLORS.accent} emissive={COLORS.accent} emissiveIntensity={0.4} />
          </mesh>
        </Float>
        <Float speed={4} rotationIntensity={1.5} floatIntensity={0.3}>
          <mesh position={[-1.4, -0.4, 0.6]}>
            <octahedronGeometry args={[0.32]} />
            <meshStandardMaterial color={COLORS.secondary} emissive={COLORS.secondary} emissiveIntensity={0.35} />
          </mesh>
        </Float>
        <Float speed={2.5} rotationIntensity={2.2} floatIntensity={0.28}>
          <mesh position={[0.8, -1.1, -0.9]}>
            <tetrahedronGeometry args={[0.28]} />
            <meshStandardMaterial color={COLORS.primary} emissive={COLORS.primary} emissiveIntensity={0.5} />
          </mesh>
        </Float>

        {/* Subtle particles */}
        <Stars
          radius={45}
          depth={45}
          count={220}
          factor={2}
          saturation={0}
          speed={0.5}
        />
      </Canvas>
    </div>
  );
}

function cn(...classes: (string | undefined | null | boolean)[]) {
  return classes.filter(Boolean).join(" ");
}
