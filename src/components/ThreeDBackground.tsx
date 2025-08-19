import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

// Component for individual wireframe cube
const WireframeCube = ({ position, scale, rotation }: { 
  position: [number, number, number]; 
  scale: number;
  rotation: [number, number, number];
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Subtle floating animation
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.002;
      meshRef.current.rotation.y += 0.001;
      meshRef.current.position.y += Math.sin(state.clock.elapsedTime + position[0]) * 0.002;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale} rotation={rotation}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial 
        color="#00C3CC" 
        wireframe
      />
    </mesh>
  );
};

// Component for the collection of cubes
const CubeField = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  // Slow overall rotation
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.0005;
    }
  });

  const cubes = useMemo(() => {
    const cubeArray = [];
    const count = 45; // Number of cubes
    
    for (let i = 0; i < count; i++) {
      cubeArray.push({
        id: i,
        position: [
          (Math.random() - 0.5) * 28, // X position
          (Math.random() - 0.5) * 18, // Y position  
          (Math.random() - 0.5) * 22, // Z position
        ] as [number, number, number],
        scale: Math.random() * 0.7 + 0.4, // Random scale between 0.4 and 1.1
        rotation: [
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI,
        ] as [number, number, number],
      });
    }
    return cubeArray;
  }, []);

  return (
    <group ref={groupRef}>
      {cubes.map((cube) => (
        <WireframeCube
          key={cube.id}
          position={cube.position}
          scale={cube.scale}
          rotation={cube.rotation}
        />
      ))}
    </group>
  );
};

// Main 3D background component
const ThreeDBackground = () => {
  return (
    <div 
      className="fixed inset-0 pointer-events-none" 
      style={{ zIndex: 1 }}
    >
      <Canvas
        camera={{ 
          position: [0, 0, 12], 
          fov: 50,
          near: 0.1,
          far: 100
        }}
        style={{ 
          background: 'transparent',
        }}
        gl={{ alpha: true, antialias: true }}
      >
        {/* Very subtle ambient lighting */}
        <ambientLight intensity={0.2} />
        
        {/* Directional light for depth */}
        <directionalLight 
          position={[10, 10, 5]} 
          intensity={0.15}
          color="#00C3CC"
        />
        
        {/* The cube field */}
        <CubeField />
      </Canvas>
    </div>
  );
};

export default ThreeDBackground;