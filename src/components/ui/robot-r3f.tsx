"use client";

import React, { Suspense, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, PerspectiveCamera, Environment, Float, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

function RobotModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const group = useRef<THREE.Group>(null);

  // Simple floating and rotation animation
  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = Math.sin(t / 4) / 8;
    group.current.position.y = (Math.sin(t / 2) / 10) - 0.5;
  });

  return (
    <primitive 
      ref={group} 
      object={scene} 
      scale={2} 
      position={[0, -0.5, 0]} 
      rotation={[0, -Math.PI / 4, 0]} 
    />
  );
}

interface RobotR3FProps {
  modelUrl?: string; // e.g. "/robot.glb"
  className?: string;
}

export function RobotR3F({ modelUrl = "/robot.glb", className }: RobotR3FProps) {
  return (
    <div className={`w-full h-full bg-zinc-950 ${className || ""}`}>
      <Canvas shadows dpr={[1, 2]} gl={{ antialias: true, stencil: false, depth: true }}>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
        
        <Suspense fallback={null}>
          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <RobotModel url={modelUrl} />
          </Float>
          
          <Environment preset="city" intensity={0.5} />
          <ContactShadows 
            position={[0, -1.5, 0]} 
            opacity={0.4} 
            scale={10} 
            blur={2} 
            far={4.5} 
          />
        </Suspense>

        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
      </Canvas>
    </div>
  );
}

// Preload the model to avoid pop-in
// useGLTF.preload("/robot.glb");
