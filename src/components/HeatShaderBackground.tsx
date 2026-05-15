import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { MotionValue } from 'motion/react';

const ParticleShaderMaterial = {
  uniforms: {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uScrollY: { value: 0 },
  },
  vertexShader: `
    uniform float uTime;
    uniform vec2 uMouse;
    uniform float uScrollY;
    
    attribute float aSize;
    attribute float aSpeed;
    attribute float aOffset;
    
    varying vec3 vColor;
    varying float vAlpha;

    void main() {
      vec3 pos = position;

      // Base upward movement with wrapping
      // Add scroll velocity to speed up particles when scrolling
      float yOffset = uTime * aSpeed + (uScrollY * aSpeed * 0.5);
      pos.y = mod(pos.y + yOffset + 10.0, 20.0) - 10.0;

      // Turbulence/Heat Distortion (Simplex noise simulation via sine waves)
      float noiseX = sin(uTime * 1.0 + aOffset) * 0.3 + sin(pos.y * 0.5 + uTime) * 0.2;
      float noiseZ = cos(uTime * 1.2 + aOffset) * 0.3;
      pos.x += noiseX;
      pos.z += noiseZ;

      // Interaction with "light source" (mouse pointer)
      // Map mouse from [-1, 1] to world coordinates roughly
      vec3 lightPos = vec3(uMouse.x * 10.0, uMouse.y * 10.0, 0.0);
      float distToLight = distance(pos, lightPos);
      
      // Particles near the mouse get pulled slightly and glow brighter
      float lightInteraction = smoothstep(4.0, 0.0, distToLight);
      pos.x += (lightPos.x - pos.x) * lightInteraction * 0.15;
      pos.y += (lightPos.y - pos.y) * lightInteraction * 0.15;

      vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
      
      // Size attenuation + light interaction expansion
      gl_PointSize = aSize * (300.0 / -mvPosition.z) * (1.0 + lightInteraction * 1.5);
      gl_Position = projectionMatrix * mvPosition;

      // Color mixing based on height and light interaction
      vec3 baseColor = mix(vec3(0.91, 0.34, 0.04), vec3(0.98, 0.75, 0.14), (pos.y + 10.0) / 20.0);
      vec3 hotColor = vec3(1.0, 0.9, 0.6); // White-hot near light
      vColor = mix(baseColor, hotColor, lightInteraction);
      
      // Fade out at top and bottom to avoid hard edges
      vAlpha = smoothstep(-10.0, -5.0, pos.y) * smoothstep(10.0, 5.0, pos.y);
    }
  `,
  fragmentShader: `
    varying vec3 vColor;
    varying float vAlpha;
    
    void main() {
      // Calculate distance from center of point
      float d = distance(gl_PointCoord, vec2(0.5));
      if (d > 0.5) discard;
      
      // Soft radial gradient for glowing ember
      float glow = smoothstep(0.5, 0.0, d);
      
      // Heat distortion artifact (simulated by non-linear alpha)
      float distortion = sin(d * 20.0) * 0.1 + 0.9;
      
      gl_FragColor = vec4(vColor, glow * vAlpha * distortion);
    }
  `,
  transparent: true,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
};

const Particles = ({ count = 1500, scrollYProgress }: { count?: number, scrollYProgress?: MotionValue<number> }) => {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  // Generate random attributes for each particle
  const [positions, sizes, speeds, offsets] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const siz = new Float32Array(count);
    const spd = new Float32Array(count);
    const off = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20; // x
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20; // y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5; // z

      siz[i] = Math.random() * 1.5 + 0.5; // Random size
      spd[i] = Math.random() * 2.0 + 0.5; // Random speed
      off[i] = Math.random() * Math.PI * 2; // Random phase offset
    }

    return [pos, siz, spd, off];
  }, [count]);

  useFrame((state) => {
    if (materialRef.current) {
      // Update uniforms
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      // Smoothly interpolate mouse position for fluid interaction
      materialRef.current.uniforms.uMouse.value.lerp(state.pointer, 0.1);
      // Pass scroll progress to shader
      if (scrollYProgress) {
        materialRef.current.uniforms.uScrollY.value = scrollYProgress.get();
      }
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-aSize" count={count} array={sizes} itemSize={1} />
        <bufferAttribute attach="attributes-aSpeed" count={count} array={speeds} itemSize={1} />
        <bufferAttribute attach="attributes-aOffset" count={count} array={offsets} itemSize={1} />
      </bufferGeometry>
      <shaderMaterial 
        ref={materialRef}
        args={[ParticleShaderMaterial]}
      />
    </points>
  );
};

export const HeatShaderBackground = ({ scrollYProgress }: { scrollYProgress?: MotionValue<number> }) => {
  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} dpr={[1, 2]}>
        <Particles count={1500} scrollYProgress={scrollYProgress} />
      </Canvas>
    </div>
  );
};
