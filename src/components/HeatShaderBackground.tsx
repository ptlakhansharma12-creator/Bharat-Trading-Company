import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const ParticleShaderMaterial = {
  uniforms: {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
  },
  vertexShader: `
    uniform float uTime;
    uniform vec2 uMouse;
    
    attribute float aSize;
    attribute float aSpeed;
    attribute float aOffset;
    
    varying vec3 vColor;
    varying float vAlpha;

    void main() {
      vec3 pos = position;

      // Base upward movement with wrapping at constant speed
      float yOffset = uTime * aSpeed;
      pos.y = mod(pos.y + yOffset + 10.0, 20.0) - 10.0;

      // Turbulence/Heat Distortion (Simplex noise simulation via sine waves)
      float noiseX = sin(uTime * 1.0 + aOffset) * 0.3 + sin(pos.y * 0.5 + uTime) * 0.2;
      float noiseZ = cos(uTime * 1.2 + aOffset) * 0.3;
      pos.x += noiseX;
      pos.z += noiseZ;

      // Interaction with "light source" (mouse pointer)
      vec3 lightPos = vec3(uMouse.x * 10.0, uMouse.y * 10.0, 0.0);
      float distToLight = distance(pos, lightPos);
      
      float lightInteraction = smoothstep(4.0, 0.0, distToLight);
      pos.x += (lightPos.x - pos.x) * lightInteraction * 0.15;
      pos.y += (lightPos.y - pos.y) * lightInteraction * 0.15;

      vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
      
      gl_PointSize = aSize * (300.0 / -mvPosition.z) * (1.0 + lightInteraction * 1.5);
      gl_Position = projectionMatrix * mvPosition;

      // Color mixing based on height and light interaction
      vec3 baseColor = mix(vec3(0.4, 0.4, 0.45), vec3(0.84, 0.28, 0.02), (pos.y + 10.0) / 20.0);
      vec3 hotColor = vec3(0.8, 0.15, 0.05);
      vColor = mix(baseColor, hotColor, lightInteraction);
      
      vAlpha = smoothstep(-10.0, -5.0, pos.y) * smoothstep(10.0, 5.0, pos.y);
    }
  `,
  fragmentShader: `
    varying vec3 vColor;
    varying float vAlpha;
    
    void main() {
      float d = distance(gl_PointCoord, vec2(0.5));
      if (d > 0.5) discard;
      
      float glow = smoothstep(0.5, 0.0, d);
      float distortion = sin(d * 20.0) * 0.1 + 0.9;
      
      gl_FragColor = vec4(vColor, glow * vAlpha * distortion * 0.6);
    }
  `,
  transparent: true,
  blending: THREE.NormalBlending,
  depthWrite: false,
};

const Particles = ({ count = 1500 }: { count?: number }) => {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const [positions, sizes, speeds, offsets] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const siz = new Float32Array(count);
    const spd = new Float32Array(count);
    const off = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5;

      siz[i] = Math.random() * 1.5 + 0.5;
      spd[i] = Math.random() * 2.0 + 0.5;
      off[i] = Math.random() * Math.PI * 2;
    }

    return [pos, siz, spd, off];
  }, [count]);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      materialRef.current.uniforms.uMouse.value.lerp(state.pointer, 0.1);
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

export const HeatShaderBackground = () => {
  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} dpr={[1, 2]}>
        <Particles count={1500} />
      </Canvas>
    </div>
  );
};
