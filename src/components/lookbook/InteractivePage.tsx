import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Plane, Html } from '@react-three/drei';
import * as THREE from 'three';
import { ParsedPage } from '../../utils/content-parser';
import PageContentRenderer from './PageContentRenderer';

interface InteractivePageProps {
  page: ParsedPage;
  isFlipping: boolean;
  direction: 'next' | 'prev';
  progress: number; // 0 to 1
}

export default function InteractivePage({ page, isFlipping, direction, progress }: InteractivePageProps) {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame(() => {
    if (isFlipping && meshRef.current) {
      const angle = direction === 'next' ? -Math.PI * progress : Math.PI * (1 - progress);
      meshRef.current.rotation.y = angle;

      // Add a subtle bend effect
      const bend = Math.sin(Math.PI * progress) * -0.2;
      if (meshRef.current.geometry.attributes.position) {
        const positions = meshRef.current.geometry.attributes.position.array as Float32Array;
        for (let i = 0; i < positions.length; i += 3) {
          // Bend along the x-axis based on its position
          positions[i+2] = bend * (positions[i] + 0.5);
        }
        meshRef.current.geometry.attributes.position.needsUpdate = true;
      }
    }
  });

  return (
    <Plane ref={meshRef} args={[2, 2.8, 32, 32]}>
      {/* The plane itself is now just a transparent surface for the HTML to be projected onto */}
      <meshStandardMaterial color="white" side={THREE.DoubleSide} transparent opacity={0} />
      <Html
        transform
        occlude
        position={[0, 0, 0.01]} // Slightly in front to prevent z-fighting
        className="w-[800px] h-[1120px] pointer-events-none select-none" // Match the plane's aspect ratio
      >
        <div className="w-full h-full bg-white overflow-hidden">
          <PageContentRenderer page={page} />
        </div>
      </Html>
    </Plane>
  );
}