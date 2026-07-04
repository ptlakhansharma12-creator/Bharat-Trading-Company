import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion, useSpring, useMotionValue, useMotionTemplate } from 'motion/react';
import { 
  Flame, 
  Settings, 
  ShieldCheck, 
  Clock, 
  Mail, 
  Phone, 
  MapPin, 
  ChevronRight,
  ChevronLeft,
  Menu, 
  X,
  Factory,
  Zap,
  Thermometer,
  ChevronDown,
  CheckCircle2,
  RefreshCw,
  Copy,
  ArrowUp,
  Activity,
  Award,
  AlertTriangle
} from 'lucide-react';
import { 
  PRODUCTS, 
  COMPANY_DETAILS, 
  PRODUCT_CATEGORIES,
  INDUSTRIES,
  WHY_CHOOSE_US,
  PROCESS_STEPS
} from './constants';

import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Environment, ContactShadows, AccumulativeShadows, RandomizedLight, Html } from '@react-three/drei';
import * as THREE from 'three';
import ProductDetails from './pages/ProductDetails';
import OhmsCalculator from './components/OhmsCalculator';
import { HeatShaderBackground } from './components/HeatShaderBackground';

// ----------------------------------------------------------------------
// SHARED PBR MATERIAL FACTORY
// ----------------------------------------------------------------------
const useHeaterMaterials = (power: number) => {
  const emissiveColor = useMemo(() => {
    if (power === 0) return new THREE.Color("#18181b");
    if (power < 30) return new THREE.Color("#7f1d1d");
    if (power < 60) return new THREE.Color("#dc2626");
    if (power < 85) return new THREE.Color("#ea580c");
    return new THREE.Color("#f59e0b");
  }, [power]);

  // Quadratic ramp for more realistic heat glow
  const emissiveIntensity = useMemo(() => {
    if (power === 0) return 0;
    const t = power / 100;
    return t * t * 18.0;
  }, [power]);

  const polishedMetal = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#e4e4e7",
    metalness: 0.97,
    roughness: 0.06,
    clearcoat: 0.4,
    clearcoatRoughness: 0.15,
    envMapIntensity: 1.8,
  }), []);

  const brushedSteel = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#d4d4d8",
    metalness: 0.92,
    roughness: 0.22,
    clearcoat: 0.2,
    clearcoatRoughness: 0.3,
    envMapIntensity: 1.4,
  }), []);

  const darkSteel = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#3f3f46",
    metalness: 0.85,
    roughness: 0.35,
    clearcoat: 0.15,
    clearcoatRoughness: 0.4,
    envMapIntensity: 1.2,
  }), []);

  const brass = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#d97706",
    metalness: 0.88,
    roughness: 0.18,
    clearcoat: 0.3,
    clearcoatRoughness: 0.2,
    envMapIntensity: 1.6,
  }), []);

  const ceramic = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#f5f5f4",
    metalness: 0,
    roughness: 0.85,
    clearcoat: 0.05,
    envMapIntensity: 0.6,
  }), []);

  const rubber = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#27272a",
    metalness: 0,
    roughness: 0.92,
  }), []);

  const terminalCopper = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#b45309",
    metalness: 0.92,
    roughness: 0.14,
    clearcoat: 0.5,
    clearcoatRoughness: 0.1,
    envMapIntensity: 2.0,
  }), []);

  const glowing = useMemo(() => new THREE.MeshStandardMaterial({
    color: emissiveColor,
    emissive: emissiveColor,
    emissiveIntensity,
    roughness: 0.15,
    toneMapped: false,
  }), [emissiveColor, emissiveIntensity]);

  const glowingDoubleSide = useMemo(() => new THREE.MeshStandardMaterial({
    color: emissiveColor,
    emissive: emissiveColor,
    emissiveIntensity,
    roughness: 0.2,
    side: THREE.DoubleSide,
    toneMapped: false,
  }), [emissiveColor, emissiveIntensity]);

  return { polishedMetal, brushedSteel, darkSteel, brass, ceramic, rubber, terminalCopper, glowing, glowingDoubleSide, emissiveColor, emissiveIntensity };
};

// ----------------------------------------------------------------------
// HEX BOLT HELPER
// ----------------------------------------------------------------------
const HexBolt = ({ position, material, height = 0.35, radius = 0.09 }: { position: [number, number, number]; material: THREE.Material; height?: number; radius?: number }) => (
  <group position={position}>
    <mesh material={material} castShadow>
      <cylinderGeometry args={[radius, radius, height, 6]} />
    </mesh>
    {/* Bolt head top face bevel */}
    <mesh position={[0, height / 2, 0]} material={material}>
      <cylinderGeometry args={[radius * 0.7, radius, 0.04, 6]} />
    </mesh>
  </group>
);

// ----------------------------------------------------------------------
// 3D INTERACTIVE TUBULAR HEATER BUNDLE (ENHANCED)
// ----------------------------------------------------------------------
interface TubularHeaterProps {
  power: number;
  exploded?: boolean;
}

const TubularHeater = ({ power, exploded = false }: TubularHeaterProps) => {
  const meshRef = useRef<THREE.Group>(null);
  const { polishedMetal, darkSteel, terminalCopper, glowing, brushedSteel } = useHeaterMaterials(power);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.12;
    }
  });

  const tubeRadius = 0.085;
  const tubeLength = 4.2;
  const bendRadius = 0.23;
  const explodeOffset = exploded ? 1.2 : 0;

  // Gasket ring material
  const gasketMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#1a1a2e",
    roughness: 0.95,
    metalness: 0,
  }), []);

  const renderUTube = (xOffset: number, zOffset: number, rotationY: number, key: string) => (
    <group key={key} position={[xOffset, explodeOffset * 0.5, zOffset]} rotation={[0, rotationY, 0]}>
      {/* Left leg */}
      <mesh position={[0, tubeLength / 2, bendRadius]} material={polishedMetal} castShadow receiveShadow>
        <cylinderGeometry args={[tubeRadius, tubeRadius, tubeLength, 32]} />
      </mesh>
      {/* Right leg */}
      <mesh position={[0, tubeLength / 2, -bendRadius]} material={polishedMetal} castShadow receiveShadow>
        <cylinderGeometry args={[tubeRadius, tubeRadius, tubeLength, 32]} />
      </mesh>
      {/* Glowing U-bend */}
      <mesh position={[0, tubeLength, 0]} rotation={[0, Math.PI / 2, 0]} material={glowing}>
        <torusGeometry args={[bendRadius, tubeRadius, 32, 64, Math.PI]} />
      </mesh>
      {/* Welded fillet at bend base (both sides) */}
      <mesh position={[0, tubeLength - 0.05, bendRadius]} material={brushedSteel}>
        <torusGeometry args={[tubeRadius + 0.02, 0.025, 12, 24]} />
      </mesh>
      <mesh position={[0, tubeLength - 0.05, -bendRadius]} material={brushedSteel}>
        <torusGeometry args={[tubeRadius + 0.02, 0.025, 12, 24]} />
      </mesh>
    </group>
  );

  return (
    <group ref={meshRef} position={[0, -1.2, 0]} scale={0.9}>
      {/* Main cylindrical housing */}
      <mesh position={[0, -0.8, 0]} material={darkSteel} castShadow receiveShadow>
        <cylinderGeometry args={[1.2, 1.2, 1.4, 64]} />
      </mesh>
      {/* Thread grooves on housing */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <mesh key={`groove-${i}`} position={[0, -0.15 + i * 0.12, 0]} material={darkSteel}>
          <torusGeometry args={[1.21, 0.008, 8, 64]} />
        </mesh>
      ))}

      {/* Mounting flange plate */}
      <group position={[0, exploded ? 0.6 : 0, 0]}>
        <mesh material={darkSteel} castShadow receiveShadow>
          <cylinderGeometry args={[1.8, 1.8, 0.25, 64]} />
        </mesh>
        {/* Flange edge bevel */}
        <mesh position={[0, 0.125, 0]} material={darkSteel}>
          <cylinderGeometry args={[1.75, 1.8, 0.06, 64]} />
        </mesh>
        {/* Gasket ring */}
        <mesh position={[0, -0.14, 0]} material={gasketMaterial}>
          <torusGeometry args={[1.3, 0.06, 8, 64]} />
        </mesh>
      </group>

      {/* Hex bolts (proper hex geometry + head bevel) */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const angle = i * (Math.PI / 4);
        return (
          <HexBolt
            key={`bolt-${i}`}
            position={[Math.cos(angle) * 1.5, exploded ? 0.8 : 0.15, Math.sin(angle) * 1.5]}
            material={polishedMetal}
            height={0.35}
            radius={0.09}
          />
        );
      })}

      {/* U-tube heating elements */}
      {renderUTube(0, 0, 0, 'center')}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = i * (Math.PI / 3);
        const radius = 0.8;
        return renderUTube(Math.cos(angle) * radius, Math.sin(angle) * radius, angle + Math.PI / 2, `outer-${i}`);
      })}

      {/* Bottom closure plate */}
      <mesh position={[0, -1.55 - explodeOffset * 0.3, 0]} material={darkSteel} castShadow>
        <cylinderGeometry args={[0.9, 0.9, 0.1, 32]} />
      </mesh>

      {/* Terminal pins */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = i * (Math.PI / 3);
        const radius = 0.65;
        return (
          <group key={`pin-group-${i}`} position={[Math.cos(angle) * radius, -1.8 - explodeOffset * 0.5, Math.sin(angle) * radius]}>
            <mesh material={terminalCopper} castShadow>
              <cylinderGeometry args={[0.05, 0.05, 0.45, 16]} />
            </mesh>
            {/* Threaded tip */}
            <mesh position={[0, -0.25, 0]} material={terminalCopper}>
              <cylinderGeometry args={[0.04, 0.055, 0.12, 16]} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

// ----------------------------------------------------------------------
// 3D CARTRIDGE HEATER MODEL (ENHANCED)
// ----------------------------------------------------------------------
const CartridgeHeaterModel = ({ power, exploded = false }: { power: number; exploded?: boolean }) => {
  const meshRef = useRef<THREE.Group>(null);
  const { polishedMetal, brushedSteel, ceramic, rubber, glowing } = useHeaterMaterials(power);
  const explodeOffset = exploded ? 0.8 : 0;

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;
    }
  });

  // Spiral groove marks along sheath
  const groovePositions = useMemo(() => {
    const positions: number[] = [];
    for (let i = 0; i < 28; i++) {
      positions.push(-1.0 + i * 0.1);
    }
    return positions;
  }, []);

  return (
    <group ref={meshRef} position={[0, -0.2, 0]} scale={1.1}>
      {/* Main cylindrical sheath body */}
      <mesh position={[0, 0.4, 0]} material={polishedMetal} castShadow receiveShadow>
        <cylinderGeometry args={[0.32, 0.32, 3.0, 48]} />
      </mesh>

      {/* Spiral groove rings along sheath */}
      {groovePositions.map((yPos, i) => (
        <mesh key={`groove-${i}`} position={[0, yPos, 0]} material={brushedSteel}>
          <torusGeometry args={[0.321, 0.005, 6, 48]} />
        </mesh>
      ))}

      {/* Tapered bullet nose tip */}
      <mesh position={[0, 1.95 + explodeOffset * 0.4, 0]} material={polishedMetal} castShadow>
        <coneGeometry args={[0.32, 0.35, 48]} />
      </mesh>

      {/* Glowing heat zone */}
      <mesh position={[0, 1.1 + explodeOffset * 0.2, 0]} material={glowing} castShadow>
        <cylinderGeometry args={[0.324, 0.324, 1.4, 48]} />
      </mesh>

      {/* Ceramic insulator collar */}
      <group position={[0, -1.15 - explodeOffset * 0.3, 0]}>
        <mesh material={ceramic} castShadow>
          <cylinderGeometry args={[0.36, 0.36, 0.3, 32]} />
        </mesh>
        {/* Chamfered top edge */}
        <mesh position={[0, 0.15, 0]} material={ceramic}>
          <cylinderGeometry args={[0.32, 0.36, 0.06, 32]} />
        </mesh>
        {/* Chamfered bottom edge */}
        <mesh position={[0, -0.15, 0]} material={ceramic}>
          <cylinderGeometry args={[0.36, 0.32, 0.06, 32]} />
        </mesh>
      </group>

      {/* Strain-relief rubber grommet */}
      <mesh position={[0, -1.45 - explodeOffset * 0.5, 0]} material={rubber} castShadow>
        <cylinderGeometry args={[0.26, 0.30, 0.18, 24]} />
      </mesh>

      {/* Lead wires */}
      <group position={[0, -1.55 - explodeOffset * 0.6, 0]}>
        {/* Wire 1 - red */}
        <mesh position={[-0.08, -0.6, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 1.2, 16]} />
          <meshStandardMaterial color="#991b1b" roughness={0.7} />
        </mesh>
        {/* Wire 2 - blue */}
        <mesh position={[0.08, -0.6, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 1.2, 16]} />
          <meshStandardMaterial color="#1e3a5f" roughness={0.7} />
        </mesh>
      </group>
    </group>
  );
};

// ----------------------------------------------------------------------
// 3D CERAMIC BAND HEATER MODEL (ENHANCED)
// ----------------------------------------------------------------------
const BandHeaterModel = ({ power, exploded = false }: { power: number; exploded?: boolean }) => {
  const meshRef = useRef<THREE.Group>(null);
  const { polishedMetal, brushedSteel, darkSteel, terminalCopper, ceramic, glowingDoubleSide } = useHeaterMaterials(power);
  const explodeOffset = exploded ? 0.6 : 0;

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
      meshRef.current.rotation.x = 0.25;
    }
  });

  return (
    <group ref={meshRef} scale={1.25} position={[0, 0, 0]}>
      {/* Outer metal sheath */}
      <mesh material={polishedMetal} castShadow receiveShadow>
        <cylinderGeometry args={[1.0, 1.0, 1.2, 64, 1, true]} />
      </mesh>

      {/* Ventilation slot cutouts (visual rings) */}
      {[-0.35, 0, 0.35].map((yPos, i) => (
        <mesh key={`vent-${i}`} position={[0, yPos, 0]} material={darkSteel}>
          <torusGeometry args={[1.005, 0.012, 6, 64]} />
        </mesh>
      ))}

      {/* Inner glowing ceramic layer */}
      <mesh material={glowingDoubleSide} position={[0, exploded ? -explodeOffset : 0, 0]}>
        <cylinderGeometry args={[0.94, 0.94, 1.1, 64, 1, true]} />
      </mesh>

      {/* Steatite tile segments (inner ring) */}
      {!exploded && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const angle = i * (Math.PI / 4);
        return (
          <mesh key={`tile-${i}`} position={[Math.cos(angle) * 0.92, 0, Math.sin(angle) * 0.92]} rotation={[0, -angle, 0]} material={ceramic}>
            <boxGeometry args={[0.04, 1.0, 0.35]} />
          </mesh>
        );
      })}

      {/* Spring-steel clamp with thumb-screw */}
      <group position={[1.0 + (exploded ? 0.5 : 0), 0, 0]}>
        <mesh material={darkSteel} castShadow>
          <boxGeometry args={[0.18, 1.0, 0.35]} />
        </mesh>
        {/* Clamp bolts */}
        <mesh position={[0, 0.25, 0]} rotation={[Math.PI / 2, 0, 0]} material={polishedMetal}>
          <cylinderGeometry args={[0.03, 0.03, 0.6, 16]} />
        </mesh>
        <mesh position={[0, -0.25, 0]} rotation={[Math.PI / 2, 0, 0]} material={polishedMetal}>
          <cylinderGeometry args={[0.03, 0.03, 0.6, 16]} />
        </mesh>
        {/* Thumb-screw knobs */}
        <mesh position={[0.32, 0.25, 0]} rotation={[Math.PI / 2, 0, 0]} material={darkSteel}>
          <cylinderGeometry args={[0.06, 0.06, 0.08, 16]} />
        </mesh>
        <mesh position={[0.32, -0.25, 0]} rotation={[Math.PI / 2, 0, 0]} material={darkSteel}>
          <cylinderGeometry args={[0.06, 0.06, 0.08, 16]} />
        </mesh>
      </group>

      {/* Top edge ring */}
      <mesh position={[0, 0.6, 0]} material={brushedSteel}>
        <torusGeometry args={[1.0, 0.025, 12, 64]} />
      </mesh>
      {/* Bottom edge ring */}
      <mesh position={[0, -0.6, 0]} material={brushedSteel}>
        <torusGeometry args={[1.0, 0.025, 12, 64]} />
      </mesh>

      {/* Wiring junction box */}
      <group position={[0, 0.6 + (exploded ? explodeOffset : 0), -0.4]}>
        {/* Box body */}
        <mesh position={[0, 0.22, 0]} material={darkSteel} castShadow>
          <boxGeometry args={[0.5, 0.3, 0.25]} />
        </mesh>
        {/* Box lid */}
        <mesh position={[0, 0.38, 0]} material={brushedSteel}>
          <boxGeometry args={[0.52, 0.04, 0.27]} />
        </mesh>
        {/* Terminal posts */}
        <mesh position={[-0.12, 0.12, 0]} material={terminalCopper} castShadow>
          <cylinderGeometry args={[0.035, 0.035, 0.35, 16]} />
        </mesh>
        <mesh position={[0.12, 0.12, 0]} material={terminalCopper} castShadow>
          <cylinderGeometry args={[0.035, 0.035, 0.35, 16]} />
        </mesh>
        {/* Terminal nuts */}
        <mesh position={[-0.12, 0.3, 0]} material={terminalCopper}>
          <cylinderGeometry args={[0.05, 0.05, 0.04, 6]} />
        </mesh>
        <mesh position={[0.12, 0.3, 0]} material={terminalCopper}>
          <cylinderGeometry args={[0.05, 0.05, 0.04, 6]} />
        </mesh>
      </group>
    </group>
  );
};

// ----------------------------------------------------------------------
// 3D IMMERSION HEATER MODEL (ENHANCED)
// ----------------------------------------------------------------------
const ImmersionHeaterModel = ({ power, exploded = false }: { power: number; exploded?: boolean }) => {
  const meshRef = useRef<THREE.Group>(null);
  const { polishedMetal, brass, darkSteel, rubber, glowing, brushedSteel, terminalCopper } = useHeaterMaterials(power);
  const explodeOffset = exploded ? 0.8 : 0;

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.12;
    }
  });

  const tubeRadius = 0.075;
  const tubeLength = 3.4;
  const bendRadius = 0.18;

  const renderSingleLoop = (xOffset: number, rotationZ: number, key: string) => (
    <group key={key} position={[xOffset, explodeOffset * 0.3, 0]} rotation={[0, 0, rotationZ]}>
      {/* Left tube leg */}
      <mesh position={[-bendRadius, tubeLength / 2, 0]} material={polishedMetal} castShadow>
        <cylinderGeometry args={[tubeRadius, tubeRadius, tubeLength, 24]} />
      </mesh>
      {/* Right tube leg */}
      <mesh position={[bendRadius, tubeLength / 2, 0]} material={polishedMetal} castShadow>
        <cylinderGeometry args={[tubeRadius, tubeRadius, tubeLength, 24]} />
      </mesh>
      {/* Glowing U-bend */}
      <mesh position={[0, tubeLength, 0]} rotation={[Math.PI / 2, 0, 0]} material={glowing}>
        <torusGeometry args={[bendRadius, tubeRadius, 24, 48]} />
      </mesh>
      {/* Weld saddle at bend base */}
      <mesh position={[-bendRadius, tubeLength - 0.02, 0]} material={brushedSteel}>
        <torusGeometry args={[tubeRadius + 0.015, 0.018, 8, 24]} />
      </mesh>
      <mesh position={[bendRadius, tubeLength - 0.02, 0]} material={brushedSteel}>
        <torusGeometry args={[tubeRadius + 0.015, 0.018, 8, 24]} />
      </mesh>
    </group>
  );

  return (
    <group ref={meshRef} position={[0, -0.9, 0]} scale={0.95}>
      {/* Hex plug body (proper 6-sided) */}
      <mesh position={[0, -0.2, 0]} material={brass} castShadow receiveShadow>
        <cylinderGeometry args={[0.9, 0.9, 0.35, 6]} />
      </mesh>
      {/* Thread grooves on hex plug */}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={`hex-thread-${i}`} position={[0, -0.08 + i * 0.06, 0]} material={brass}>
          <torusGeometry args={[0.78, 0.006, 6, 48]} />
        </mesh>
      ))}

      {/* Upper mounting flange disc */}
      <mesh position={[0, 0.1, 0]} material={brass} castShadow>
        <cylinderGeometry args={[0.8, 0.8, 0.25, 48]} />
      </mesh>

      {/* Thermowell pocket tube (between elements) */}
      <mesh position={[0, tubeLength * 0.4, 0]} material={brushedSteel} castShadow>
        <cylinderGeometry args={[0.04, 0.04, tubeLength * 0.7, 16]} />
      </mesh>
      <mesh position={[0, tubeLength * 0.7, 0]} material={polishedMetal}>
        <sphereGeometry args={[0.045, 16, 16]} />
      </mesh>

      {/* U-tube heating loops */}
      {renderSingleLoop(-0.3, 0, 'loop1')}
      {renderSingleLoop(0, 0.04, 'loop2')}
      {renderSingleLoop(0.3, -0.04, 'loop3')}

      {/* Terminal box housing */}
      <group position={[0, -0.55 - explodeOffset * 0.4, 0]}>
        <mesh material={darkSteel} castShadow>
          <cylinderGeometry args={[0.7, 0.7, 0.45, 48]} />
        </mesh>
        {/* Terminal box lid */}
        <mesh position={[0, -0.25, 0]} material={brushedSteel}>
          <cylinderGeometry args={[0.72, 0.72, 0.05, 48]} />
        </mesh>
        {/* Terminal screws */}
        {[0, 1, 2, 3].map((i) => {
          const angle = i * (Math.PI / 2) + Math.PI / 4;
          return (
            <mesh key={`term-screw-${i}`} position={[Math.cos(angle) * 0.5, -0.28, Math.sin(angle) * 0.5]} material={terminalCopper}>
              <cylinderGeometry args={[0.035, 0.035, 0.08, 8]} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
};

// ----------------------------------------------------------------------
// 3D THERMOCOUPLE SENSOR MODEL (NEW)
// ----------------------------------------------------------------------
const ThermocoupleModel = ({ power, exploded = false }: { power: number; exploded?: boolean }) => {
  const meshRef = useRef<THREE.Group>(null);
  const { polishedMetal, ceramic, darkSteel, brushedSteel, terminalCopper, glowing } = useHeaterMaterials(power);
  const explodeOffset = exploded ? 0.7 : 0;

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.14;
    }
  });

  return (
    <group ref={meshRef} position={[0, -0.5, 0]} scale={1.2}>
      {/* Probe shaft */}
      <mesh position={[0, 1.2, 0]} material={polishedMetal} castShadow receiveShadow>
        <cylinderGeometry args={[0.08, 0.08, 3.5, 32]} />
      </mesh>

      {/* Probe tip (exposed sensing junction) */}
      <mesh position={[0, 3.0 + explodeOffset * 0.3, 0]} material={glowing}>
        <sphereGeometry args={[0.09, 24, 24]} />
      </mesh>
      <mesh position={[0, 2.85 + explodeOffset * 0.3, 0]} material={polishedMetal}>
        <coneGeometry args={[0.08, 0.2, 24]} />
      </mesh>

      {/* Ceramic sheath section */}
      <mesh position={[0, 2.2 + explodeOffset * 0.15, 0]} material={ceramic} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 1.2, 24]} />
      </mesh>

      {/* Bayonet mount spring housing */}
      <group position={[0, -0.6 - explodeOffset * 0.2, 0]}>
        <mesh material={darkSteel} castShadow>
          <cylinderGeometry args={[0.18, 0.18, 0.5, 32]} />
        </mesh>
        {/* Spring grooves */}
        {[0, 1, 2].map((i) => (
          <mesh key={`spring-${i}`} position={[0, -0.15 + i * 0.12, 0]} material={brushedSteel}>
            <torusGeometry args={[0.185, 0.012, 8, 32]} />
          </mesh>
        ))}
        {/* Bayonet tab */}
        <mesh position={[0.18, 0.1, 0]} material={darkSteel}>
          <boxGeometry args={[0.08, 0.15, 0.06]} />
        </mesh>
      </group>

      {/* Terminal head (round cap) */}
      <group position={[0, -1.1 - explodeOffset * 0.4, 0]}>
        <mesh material={darkSteel} castShadow>
          <cylinderGeometry args={[0.35, 0.35, 0.4, 32]} />
        </mesh>
        {/* Screw-cap lid */}
        <mesh position={[0, 0.22, 0]} material={brushedSteel}>
          <cylinderGeometry args={[0.37, 0.37, 0.06, 32]} />
        </mesh>
        {/* Lid knurl texture rings */}
        {[0, 1, 2].map((i) => (
          <mesh key={`knurl-${i}`} position={[0, 0.22, 0]} material={darkSteel}>
            <torusGeometry args={[0.37, 0.008, 6, 32 + i * 4]} />
          </mesh>
        ))}
      </group>

      {/* Color-coded lead wires (Type K: Yellow + Red) */}
      <group position={[0, -1.5 - explodeOffset * 0.6, 0]}>
        <mesh position={[-0.1, -0.5, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 1.0, 12]} />
          <meshStandardMaterial color="#eab308" roughness={0.7} />
        </mesh>
        <mesh position={[0.1, -0.5, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 1.0, 12]} />
          <meshStandardMaterial color="#dc2626" roughness={0.7} />
        </mesh>
      </group>
    </group>
  );
};

// ----------------------------------------------------------------------
// 3D SCR POWER CONTROLLER MODEL (NEW)
// ----------------------------------------------------------------------
const SCRControllerModel = ({ power, exploded = false }: { power: number; exploded?: boolean }) => {
  const meshRef = useRef<THREE.Group>(null);
  const { darkSteel, brushedSteel, terminalCopper, polishedMetal } = useHeaterMaterials(power);
  const explodeOffset = exploded ? 0.6 : 0;

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
    }
  });

  // LED material - green when power > 0, red when off
  const ledGreenMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: power > 0 ? "#22c55e" : "#1a1a1a",
    emissive: power > 0 ? new THREE.Color("#22c55e") : new THREE.Color("#000000"),
    emissiveIntensity: power > 0 ? 4.0 : 0,
    toneMapped: false,
  }), [power]);

  const ledRedMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: power > 80 ? "#ef4444" : "#1a1a1a",
    emissive: power > 80 ? new THREE.Color("#ef4444") : new THREE.Color("#000000"),
    emissiveIntensity: power > 80 ? 5.0 : 0,
    toneMapped: false,
  }), [power]);

  const plasticDark = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#1c1c1e",
    roughness: 0.75,
    metalness: 0.05,
  }), []);

  return (
    <group ref={meshRef} position={[0, 0, 0]} scale={1.0}>
      {/* Main enclosure body */}
      <mesh material={plasticDark} castShadow receiveShadow>
        <boxGeometry args={[2.0, 2.8, 1.2]} />
      </mesh>

      {/* Front panel face plate */}
      <mesh position={[0, 0, 0.61]} material={darkSteel}>
        <boxGeometry args={[1.96, 2.76, 0.03]} />
      </mesh>

      {/* Status label area (embossed rectangle) */}
      <mesh position={[0, 0.6, 0.63]} material={brushedSteel}>
        <boxGeometry args={[1.2, 0.5, 0.01]} />
      </mesh>

      {/* LED indicators */}
      <group position={[-0.35, -0.1, 0.64]}>
        {/* Green = RUN */}
        <mesh material={ledGreenMaterial}>
          <sphereGeometry args={[0.06, 16, 16]} />
        </mesh>
        {/* LED housing ring */}
        <mesh material={darkSteel}>
          <torusGeometry args={[0.07, 0.015, 8, 24]} />
        </mesh>
      </group>
      <group position={[0.35, -0.1, 0.64]}>
        {/* Red = FAULT */}
        <mesh material={ledRedMaterial}>
          <sphereGeometry args={[0.06, 16, 16]} />
        </mesh>
        <mesh material={darkSteel}>
          <torusGeometry args={[0.07, 0.015, 8, 24]} />
        </mesh>
      </group>

      {/* Heatsink fins on back panel */}
      <group position={[0, 0, -0.6 - (exploded ? explodeOffset : 0)]}>
        {Array.from({ length: 10 }).map((_, i) => (
          <mesh key={`fin-${i}`} position={[-0.72 + i * 0.16, 0, -0.1]} material={brushedSteel} castShadow>
            <boxGeometry args={[0.04, 2.4, 0.5]} />
          </mesh>
        ))}
        {/* Heatsink base plate */}
        <mesh position={[0, 0, 0.12]} material={darkSteel}>
          <boxGeometry args={[1.96, 2.76, 0.06]} />
        </mesh>
      </group>

      {/* Top terminal block */}
      <group position={[0, 1.4 + (exploded ? explodeOffset * 0.5 : 0), 0.2]}>
        <mesh material={darkSteel} castShadow>
          <boxGeometry args={[1.5, 0.25, 0.5]} />
        </mesh>
        {/* Screw connectors */}
        {[-0.5, -0.17, 0.17, 0.5].map((xPos, i) => (
          <group key={`top-term-${i}`} position={[xPos, 0.15, 0]}>
            <mesh material={terminalCopper}>
              <cylinderGeometry args={[0.06, 0.06, 0.12, 8]} />
            </mesh>
            <mesh position={[0, 0.08, 0]} material={polishedMetal}>
              <cylinderGeometry args={[0.045, 0.045, 0.04, 16]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Bottom terminal block */}
      <group position={[0, -1.4 - (exploded ? explodeOffset * 0.5 : 0), 0.2]}>
        <mesh material={darkSteel} castShadow>
          <boxGeometry args={[1.5, 0.25, 0.5]} />
        </mesh>
        {[-0.5, -0.17, 0.17, 0.5].map((xPos, i) => (
          <group key={`bot-term-${i}`} position={[xPos, -0.15, 0]}>
            <mesh material={terminalCopper}>
              <cylinderGeometry args={[0.06, 0.06, 0.12, 8]} />
            </mesh>
            <mesh position={[0, -0.08, 0]} material={polishedMetal}>
              <cylinderGeometry args={[0.045, 0.045, 0.04, 16]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* DIN-rail mount clips at bottom */}
      <group position={[0, -1.3, -0.5]}>
        <mesh position={[-0.5, 0, 0]} material={darkSteel}>
          <boxGeometry args={[0.15, 0.35, 0.3]} />
        </mesh>
        <mesh position={[0.5, 0, 0]} material={darkSteel}>
          <boxGeometry args={[0.15, 0.35, 0.3]} />
        </mesh>
      </group>
    </group>
  );
};

// ----------------------------------------------------------------------
// HEAT PULSE ANIMATION (subtle glow pulsation)
// ----------------------------------------------------------------------
const HeatPulse = ({ power }: { power: number }) => {
  const lightRef = useRef<THREE.PointLight>(null);
  useFrame((state) => {
    if (lightRef.current && power > 0) {
      const pulse = Math.sin(state.clock.getElapsedTime() * 3) * 0.3 + 0.7;
      lightRef.current.intensity = (power / 100) * 4.0 * pulse;
    }
  });

  if (power === 0) return null;

  return (
    <pointLight
      ref={lightRef}
      position={[0, 1.5, 0]}
      color="#ea580c"
      intensity={0}
      distance={8}
      decay={2}
    />
  );
};

// ----------------------------------------------------------------------
// INTERACTIVE 3D VISUALIZER STAGE (ENHANCED)
// ----------------------------------------------------------------------
interface Interactive3DVisualizerProps {
  power: number;
  productType: string;
  image: string;
}

const Interactive3DVisualizer = ({ power, productType, image }: Interactive3DVisualizerProps) => {
  const [viewMode, setViewMode] = useState<'3d' | 'image'>('3d');
  const [exploded, setExploded] = useState(false);

  return (
    <div className="w-full h-[360px] md:h-[480px] relative rounded-3xl overflow-hidden border border-zinc-200 bg-zinc-50/50 backdrop-blur-sm shadow-[inset_0_0_20px_rgba(0,0,0,0.03)] group">
      {/* Left Top Status */}
      <div className="absolute top-3 left-3 z-20 flex items-center gap-2 bg-white/95 border border-zinc-200 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-mono text-zinc-500 tracking-wider shadow-sm">
        <div className={`w-2 h-2 rounded-full ${power > 0 ? 'bg-orange-600 animate-ping' : 'bg-zinc-300'}`} />
        <span className="hidden sm:inline">
          {viewMode === '3d' ? `3D_SIM: ${power > 0 ? 'ACTIVE' : 'STANDBY'}` : 'PHOTO'}
        </span>
        <span className="sm:hidden">
          {viewMode === '3d' ? (power > 0 ? 'ACTIVE' : 'IDLE') : 'PHOTO'}
        </span>
      </div>

      {/* Right Top Mode Switcher + Explode Toggle */}
      <div className="absolute top-3 right-3 z-20 flex gap-1 bg-white/95 border border-zinc-200 backdrop-blur-md p-1 rounded-xl text-[9px] font-mono shadow-sm">
        <button
          onClick={() => setViewMode('3d')}
          className={`px-2 py-1 rounded-lg transition-all duration-300 cursor-pointer font-bold ${
            viewMode === '3d' ? 'bg-orange-600 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-800'
          }`}
        >
          3D
        </button>
        <button
          onClick={() => setViewMode('image')}
          className={`px-2 py-1 rounded-lg transition-all duration-300 cursor-pointer font-bold ${
            viewMode === 'image' ? 'bg-orange-600 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-800'
          }`}
        >
          PHOTO
        </button>
        {viewMode === '3d' && (
          <button
            onClick={() => setExploded(!exploded)}
            className={`px-2 py-1 rounded-lg transition-all duration-300 cursor-pointer font-bold ${
              exploded ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-800'
            }`}
          >
            EXPLODE
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {viewMode === '3d' ? (
          <motion.div
            key="3d-canvas"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-full relative"
          >
            <Canvas
              camera={{ position: [0, 1.2, 6], fov: 48 }}
              dpr={[1, 2]}
              gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1 }}
            >
              <Environment preset="studio" />

              {/* 3-Point Lighting Rig */}
              {/* Key Light — warm, from upper-right */}
              <directionalLight position={[8, 12, 8]} intensity={3.0} color="#fff5e6" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
              {/* Fill Light — cool blue, from left */}
              <directionalLight position={[-6, 4, 4]} intensity={1.2} color="#e0eaff" />
              {/* Rim/Back Light — orange accent from behind-below */}
              <directionalLight position={[0, -4, -6]} intensity={1.8} color="#ea580c" />
              {/* Ambient fill */}
              <ambientLight intensity={0.6} />

              {/* Heat glow pulse */}
              <HeatPulse power={power} />

              <Float speed={1.0} rotationIntensity={0.3} floatIntensity={0.8}>
                {productType === 'tubular' && <TubularHeater power={power} exploded={exploded} />}
                {productType === 'cartridge' && <CartridgeHeaterModel power={power} exploded={exploded} />}
                {productType === 'band' && <BandHeaterModel power={power} exploded={exploded} />}
                {productType === 'immersion' && <ImmersionHeaterModel power={power} exploded={exploded} />}
                {productType === 'thermocouple' && <ThermocoupleModel power={power} exploded={exploded} />}
                {productType === 'scr' && <SCRControllerModel power={power} exploded={exploded} />}
              </Float>

              {/* Soft accumulated ground shadows */}
              <ContactShadows position={[0, -2.4, 0]} opacity={0.35} scale={10} blur={2.5} far={5} color="#000000" />

              {/* OrbitControls — zoom enabled, touch enabled */}
              <OrbitControls
                enableZoom={true}
                minDistance={3.5}
                maxDistance={12}
                autoRotate={power === 0}
                autoRotateSpeed={0.5}
                enablePan={false}
                maxPolarAngle={Math.PI * 0.85}
                minPolarAngle={Math.PI * 0.1}
              />
            </Canvas>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[9px] font-mono text-zinc-400 tracking-widest uppercase pointer-events-none group-hover:text-zinc-600 transition-colors z-10">
              <span className="hidden md:inline">◀ DRAG TO ROTATE • SCROLL TO ZOOM ▶</span>
              <span className="md:hidden">SWIPE TO ROTATE • PINCH TO ZOOM</span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="photo-preview"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="absolute inset-0 flex items-center justify-center p-6 bg-zinc-100/10"
          >
            <div className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
              <img
                src={image}
                alt={`${productType} heater`}
                className="max-w-full max-h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.1)] transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_55%,rgba(0,0,0,0.03)_100%)]" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ----------------------------------------------------------------------
// HELPER COMPONENTS
// ----------------------------------------------------------------------

const Magnetic = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.18, y: middleY * 0.18 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 180, damping: 14, mass: 0.1 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          whileHover={{ y: -4, backgroundColor: "#ea580c" }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'auto' })}
          className="fixed bottom-8 left-8 z-[90] bg-white border border-zinc-200 text-zinc-800 hover:text-white p-4 rounded-full shadow-lg cursor-pointer transition-colors"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

const Counter = ({ value, suffix = "" }: { value: number, suffix?: string }) => {
  const shouldReduceMotion = useReducedMotion();
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { damping: 25, stiffness: 90 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplay(value);
    } else {
      motionValue.set(value);
    }
  }, [value, motionValue, shouldReduceMotion]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      setDisplay(Math.floor(latest));
    });
  }, [springValue]);

  return <span>{display}{suffix}</span>;
};

// ----------------------------------------------------------------------
// MAIN NAVIGATION BAR
// ----------------------------------------------------------------------
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Home', 'Products', 'Calculator', 'About', 'Contact'];

  return (
    <>
      <nav className={`fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 transition-all duration-300 py-3.5 px-6 rounded-2xl border ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-lg border-zinc-200/80 shadow-[0_12px_40px_rgba(0,0,0,0.06)]' 
          : 'bg-white/60 backdrop-blur-md border-zinc-200/40 shadow-sm'
      }`}>
        <div className="flex justify-between items-center">
          <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <Magnetic>
              <Link to="/" className="flex items-center gap-3.5 group">
                <div className="relative flex items-center justify-center w-10.5 h-10.5 rounded-xl bg-gradient-to-br from-orange-500 to-red-650 shadow-md shadow-orange-500/10 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                  <Flame className="text-white w-6 h-6 relative z-10 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500 ease-out" />
                </div>
                <div className="flex flex-col justify-center">
                  <span className="font-bold text-[17px] leading-none tracking-wide text-zinc-900 group-hover:text-orange-600 transition-colors">
                    BHARAT
                  </span>
                  <span className="text-[9px] leading-none tracking-widest text-zinc-500 uppercase mt-1 font-semibold">
                    TRADING CORPORATION
                  </span>
                </div>
              </Link>
            </Magnetic>
          </motion.div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-7">
            {navItems.map((item, idx) => (
              <Magnetic key={item}>
                <motion.a 
                  href={item === 'Home' ? '/' : `/#${item.toLowerCase()}`}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  onMouseEnter={() => setHoveredItem(item)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className={`relative text-xs font-bold uppercase tracking-widest transition-colors text-zinc-650 hover:text-black px-3 py-1.5`}
                >
                  {item}
                  {hoveredItem === item && !shouldReduceMotion && (
                    <motion.span 
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-3 right-3 h-[2px] bg-orange-600 rounded-full"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    />
                  )}
                </motion.a>
              </Magnetic>
            ))}
            
            <Magnetic>
              <motion.a 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: navItems.length * 0.08 }}
                href="/#contact" 
                className="bg-orange-600 hover:bg-orange-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all shadow-md hover:shadow-orange-500/10 cursor-pointer"
              >
                Get Quote
              </motion.a>
            </Magnetic>
          </div>

          {/* Mobile Toggle */}
          <Magnetic>
            <button 
              className="md:hidden p-2 text-zinc-600 hover:text-black transition-colors cursor-pointer"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </Magnetic>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="absolute top-full mt-3.5 left-0 right-0 bg-white border border-zinc-200 rounded-2xl p-6 flex flex-col gap-4 md:hidden shadow-[0_20px_40px_rgba(0,0,0,0.1)]"
            >
              {navItems.map((item) => (
                <a 
                  key={item} 
                  href={item === 'Home' ? '/' : `/#${item.toLowerCase()}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-bold uppercase tracking-widest text-zinc-650 hover:text-orange-600 transition-colors py-2 border-b border-zinc-100"
                >
                  {item}
                </a>
              ))}
              <a 
                href="/#contact" 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="bg-orange-600 hover:bg-orange-500 text-white py-3 rounded-xl font-bold uppercase tracking-widest mt-2 text-center transition-all shadow-md cursor-pointer"
              >
                Get Quote
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

// ----------------------------------------------------------------------
// HERO SECTION WITH 3D THERMAL BENCH
// ----------------------------------------------------------------------
const heroSlides = [
  {
    id: 'tubular-heaters',
    type: 'tubular',
    title: 'Precision Tubular Elements',
    subtitle: 'Custom Formed Geometries',
    desc: 'Heavy-duty tubular heating loops insulated with compacted high-purity MgO. Engineered for direct contact heating of fluids, high-temperature air ovens, and industrial platen plates.',
    maxPower: 4000,
    voltage: '230V',
    voltageVal: 230,
    area: 110,
    resistance: 13.2,
    phase: '1-Phase',
    material: 'Incoloy 800',
    image: '/images/tubular-heater.png'
  },
  {
    id: 'cartridge-heaters',
    type: 'cartridge',
    title: 'Swaged Cartridge Rods',
    subtitle: 'High-Density Localized Heat',
    desc: 'Precision-ground swaged cartridge heaters designed for tight-tolerance insertion in industrial molds, dies, and sealing bars. Offers extreme watt density and mechanical durability.',
    maxPower: 1200,
    voltage: '230V',
    voltageVal: 230,
    area: 8.5,
    resistance: 44.0,
    phase: '1-Phase',
    material: 'Stainless Steel 316',
    image: '/images/cartridge-heater.png'
  },
  {
    id: 'ceramic-band-heater',
    type: 'band',
    title: 'Ceramic Cylinder Bands',
    subtitle: 'High-Temp Barrel Heat',
    desc: 'Energy-saving cylinder band elements containing interlocking steatite tiles and ceramic fiber backings. Custom-clamped to minimize radiant losses on plastic extruder barrels.',
    maxPower: 2800,
    voltage: '230V',
    voltageVal: 230,
    area: 65,
    resistance: 18.9,
    phase: '1-Phase',
    material: 'Aluminized Shell',
    image: '/images/band-heater.png'
  },
  {
    id: 'immersion-heaters',
    type: 'immersion',
    title: 'Flanged Immersion Heaters',
    subtitle: 'Multi-Kilowatt Fluid Boiling',
    desc: 'Heavy-duty screw-plug or flange bundles welding multiple U-shaped elements. Designed for extreme process thermal loads, boilers, aggressive chemicals, and fuel oils.',
    maxPower: 15000,
    voltage: '415V',
    voltageVal: 415,
    area: 280,
    resistance: 11.5,
    phase: '3-Phase',
    material: 'SS 316L / Titanium',
    image: '/images/immersion-heater.png'
  },
  {
    id: 'thermocouple-sensors',
    type: 'thermocouple',
    title: 'Type K Thermocouple Probes',
    subtitle: 'Precision Sensing',
    desc: 'Industrial-grade Type K thermocouple sensors with bayonet mount, ceramic sheath protection, and spring-loaded assemblies for accurate process temperature measurement up to 1200°C.',
    maxPower: 0,
    voltage: 'Signal',
    voltageVal: 0,
    area: 0.5,
    resistance: 0,
    phase: 'Sensor',
    material: 'Inconel 600',
    image: '/images/thermocouple.png'
  },
  {
    id: 'scr-power-controllers',
    type: 'scr',
    title: 'SCR Power Controllers',
    subtitle: 'Digital Phase Control',
    desc: 'Solid-state SCR thyristor controllers for precise power regulation of resistive heating loads. DIN-rail mount with heatsink, LED status, and terminal block connectors rated up to 100A.',
    maxPower: 23000,
    voltage: '415V',
    voltageVal: 415,
    area: 0,
    resistance: 0,
    phase: '3-Phase',
    material: 'Industrial Grade',
    image: '/images/scr-controller.png'
  }
];

const Hero = () => {
  const [activeSlideIdx, setActiveSlideIdx] = useState<number>(0);
  const [power, setPower] = useState<number>(45);

  const slide = heroSlides[activeSlideIdx];

  const activePower = Math.floor((power / 100) * slide.maxPower);
  
  let currentVal = 0;
  if (power > 0 && slide.voltageVal > 0) {
    if (slide.phase === '3-Phase') {
      currentVal = activePower / (slide.voltageVal * 1.732);
    } else {
      currentVal = activePower / slide.voltageVal;
    }
  }
  const current = currentVal.toFixed(2);

  const wattDensity = (power === 0) ? 0 : (activePower / slide.area);

  let tempVal = 25;
  if (power > 0) {
    if (slide.type === 'tubular') tempVal = 25 + (power * 7.25);
    else if (slide.type === 'cartridge') tempVal = 25 + (power * 7.75);
    else if (slide.type === 'band') tempVal = 25 + (power * 6.25);
    else if (slide.type === 'immersion') tempVal = 25 + (power * 4.25);
    else if (slide.type === 'thermocouple') tempVal = 25 + (power * 11.75);
    else if (slide.type === 'scr') tempVal = 25 + (power * 5.5);
  }
  const temperature = Math.floor(tempVal);

  const maxSafeDensity = slide.type === 'cartridge' ? 120 : 35;
  const isCritical = wattDensity > maxSafeDensity;
  const loadStatus = power === 0 ? 'STANDBY' : isCritical ? 'OVERLOAD_WARN' : 'SECURE_HEAT';

  const nextSlide = () => {
    setActiveSlideIdx((prev) => (prev + 1) % heroSlides.length);
  };
  const prevSlide = () => {
    setActiveSlideIdx((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const sliderSetOne = [
    "Tubular Heaters", "Band Heaters", "Cartridge Heaters", "Coil Elements", "Silicone Banding", "Alkaline Immersion"
  ];
  
  const sliderSetTwo = [
    "MSME Registered", "Make In India", "Dielectric Strength Tested", "Established 1995", "100% Quality Guaranteed"
  ];

  return (
    <section id="home" className="relative w-full min-h-screen bg-white text-zinc-900 overflow-hidden pt-28 pb-16 px-6 md:px-12 flex flex-col justify-between">
      
      <div className="absolute inset-0 tech-grid opacity-[0.05] pointer-events-none" />
      
      <div className="relative z-10 flex justify-between items-center w-full border-b border-zinc-200 pb-4 mb-6 text-[11px] font-mono text-zinc-500 tracking-[0.2em] uppercase font-bold">
        <span>SYS_MODEL: SIM_SERIES_V4</span>
        <span>LOCATION: GREATER NOIDA, IN</span>
        <span className="hidden sm:inline text-orange-600/80 animate-pulse">● LIVE_ELEMENT_SIMULATOR</span>
      </div>

      {/* Product Slide Selector Tabs */}
      <div className="relative z-20 flex flex-wrap gap-2 mb-6 bg-zinc-50 p-1.5 border border-zinc-200 rounded-2xl w-fit shadow-sm">
        {heroSlides.map((s, idx) => {
          const shortNames = ["Tubular", "Cartridge", "Band", "Immersion", "Sensor", "SCR"];
          return (
            <button
              key={s.id}
              onClick={() => { setActiveSlideIdx(idx); }}
              className={`px-3.5 sm:px-4 py-2 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeSlideIdx === idx 
                  ? 'bg-orange-600 text-white shadow-md shadow-orange-500/10' 
                  : 'text-zinc-650 hover:text-black hover:bg-zinc-200/50'
              }`}
            >
              <span className="sm:hidden">{shortNames[idx]}</span>
              <span className="hidden sm:inline">{s.subtitle}</span>
            </button>
          );
        })}
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex-grow grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center my-auto">
        
        {/* Block 1: Text Header */}
        <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1 flex flex-col justify-center min-h-[140px]">
          <div className="space-y-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="space-y-2.5"
              >
                <span className="text-[10px] font-mono font-extrabold tracking-[0.25em] text-orange-600 uppercase">
                  {slide.subtitle}
                </span>
                <h2 className="text-3xl md:text-4xl font-black text-black tracking-tight uppercase leading-tight font-sans">
                  {slide.title}
                </h2>
                <p className="text-xs md:text-sm text-zinc-600 leading-relaxed max-w-md">
                  {slide.desc}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Block 2: 3D Elements Slider Workbench Viewer (Mobile: 2nd, Desktop: Right side spanned) */}
        <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2 flex flex-col items-center justify-center relative w-full group">
          <div className="relative w-full">
            <Interactive3DVisualizer power={power} productType={slide.type} image={slide.image} />

            {/* Slider Navigation Arrows */}
            <button 
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-orange-600 border border-zinc-200 text-zinc-800 hover:text-white p-3 rounded-full transition-all duration-300 z-20 opacity-40 group-hover:opacity-100 shadow-lg cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-orange-600 border border-zinc-200 text-zinc-800 hover:text-white p-3 rounded-full transition-all duration-300 z-20 opacity-40 group-hover:opacity-100 shadow-lg cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Indicator Bullets */}
          <div className="flex gap-2 mt-4">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlideIdx(idx)}
                className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                  activeSlideIdx === idx ? 'w-8 bg-orange-500' : 'w-2 bg-zinc-200 hover:bg-zinc-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Block 3: Curved TV Screen / Control Console (Mobile: 3rd, Desktop: Left side row 2) */}
        <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative w-full aspect-[4/3] sm:aspect-[1.35] bg-zinc-50 border border-zinc-200 rounded-[2.5rem] p-4 shadow-xl overflow-hidden"
            style={{
              clipPath: 'polygon(5% 0%, 95% 0%, 100% 7%, 100% 93%, 95% 100%, 5% 100%, 0% 93%, 0% 7%)',
            }}
          >
            {/* Curved Screen Glass Reflections and Scanlines - CRT Screen is dark for laboratory instrument aesthetic */}
            <div className="absolute inset-0 pointer-events-none crt-screen-overlay z-30 opacity-20" />
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.85)_100%)] z-20" />

            <div className="relative w-full h-full bg-zinc-950 rounded-[1.6rem] overflow-hidden flex flex-col justify-between p-5 border border-zinc-900/60 shadow-inner z-10">
              
              <div className="flex justify-between items-center text-[9px] font-mono text-zinc-500 tracking-wider">
                <div className="flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${isCritical ? 'bg-red-500 animate-ping' : 'bg-green-500 animate-pulse'}`} />
                  BTC_MONITOR // CORE_{slide.type.toUpperCase()}
                </div>
                <div>SHEATH: {slide.material}</div>
              </div>

              <div className="my-auto space-y-3.5">
                <div className="flex justify-between items-baseline font-mono">
                  <span className="text-[10px] text-zinc-500">THERMAL_LEVEL:</span>
                  <span className="text-2xl font-bold tracking-tight text-zinc-100">
                    {temperature} <span className="text-sm font-semibold text-orange-500">°C</span>
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-3 border-y border-zinc-900/80 py-3">
                  <div className="space-y-0.5 font-mono">
                    <div className="text-[8px] text-zinc-500 uppercase">ACTIVE_LOAD</div>
                    <div className="text-sm font-bold text-zinc-200">
                      {activePower} <span className="text-[10px] text-zinc-400">W</span>
                    </div>
                  </div>
                  <div className="space-y-0.5 font-mono">
                    <div className="text-[8px] text-zinc-500 uppercase">LINE_CURRENT</div>
                    <div className="text-sm font-bold text-zinc-200">
                      {current} <span className="text-[10px] text-zinc-400">A</span>
                    </div>
                  </div>
                  <div className="space-y-0.5 font-mono">
                    <div className="text-[8px] text-zinc-500 uppercase">WATT_DENSITY</div>
                    <div className={`text-sm font-bold ${isCritical ? 'text-red-400' : 'text-zinc-200'}`}>
                      {wattDensity.toFixed(1)} <span className="text-[10px] text-zinc-400">W/in²</span>
                    </div>
                  </div>
                  <div className="space-y-0.5 font-mono">
                    <div className="text-[8px] text-zinc-500 uppercase">CIRCUIT_SETUP</div>
                    <div className="text-[11px] font-bold text-zinc-350 mt-0.5">
                      {slide.voltage} // {slide.phase}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center font-mono text-[9px]">
                  <span className="text-zinc-500">QC_STATUS_RATING:</span>
                  <span className={`px-2 py-0.5 rounded text-[8px] font-bold ${
                    power === 0 ? 'bg-zinc-800 text-zinc-400' :
                    isCritical ? 'bg-red-950 text-red-500 border border-red-800/40 animate-pulse' :
                    'bg-green-950 text-green-400 border border-green-800/40'
                  }`}>
                    {loadStatus}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5 mt-1">
                <div className="flex justify-between text-[9px] font-mono text-zinc-500">
                  <span>ELEMENT_LOAD_LEVEL</span>
                  <span className="text-orange-500 font-bold">{power}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={power} 
                  onChange={(e) => setPower(parseInt(e.target.value))}
                  className="w-full h-1 bg-zinc-850 rounded-lg appearance-none cursor-pointer accent-orange-500 focus:outline-none"
                />
              </div>

            </div>
          </motion.div>

          <div className="flex gap-4 pt-2">
            <Link to={`/product/${slide.id}`} className="bg-zinc-900 border border-zinc-800 hover:border-orange-500 hover:bg-orange-950/20 text-white px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all text-center flex-1">
              Configure Specs
            </Link>
            <a href="#contact" className="bg-orange-600 hover:bg-orange-500 text-white px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all cursor-pointer text-center flex-1">
              Request Quote
            </a>
          </div>
        </div>
      </div>

      {/* Background Marquee Cross Sliders with Industrial Copy */}
      <div className="absolute inset-0 flex flex-col justify-center gap-16 pointer-events-none overflow-hidden select-none opacity-[0.06] mix-blend-multiply z-0">
        
        {/* Left-to-Right Loop */}
        <div className="flex whitespace-nowrap rotate-[-3deg] scale-105">
          <motion.div 
            initial={{ x: 0 }}
            animate={{ x: "-50%" }}
            transition={{ ease: "linear", duration: 30, repeat: Infinity }}
            className="flex gap-16 pr-16 text-5xl md:text-7xl font-black uppercase tracking-tighter stroke-text-amber"
          >
            {[...sliderSetOne, ...sliderSetOne].map((text, idx) => (
              <span key={idx} className="block">{text} —</span>
            ))}
          </motion.div>
        </div>

        {/* Right-to-Left Loop */}
        <div className="flex whitespace-nowrap rotate-[2deg] scale-105">
          <motion.div 
            initial={{ x: "-50%" }}
            animate={{ x: 0 }}
            transition={{ ease: "linear", duration: 35, repeat: Infinity }}
            className="flex gap-16 pr-16 text-5xl md:text-7xl font-black uppercase tracking-tighter text-zinc-100"
          >
            {[...sliderSetTwo, ...sliderSetTwo].map((text, idx) => (
              <span key={idx} className="block text-zinc-200/50">{text} //</span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Screen Footer Metrics */}
      <footer className="relative z-10 w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-mono text-zinc-500 border-t border-zinc-200 pt-4 mt-8">
        <div className="flex gap-6">
          <div><span className="text-zinc-800 font-bold">INSULATION:</span> 99.98% MgO</div>
          <div><span className="text-zinc-800 font-bold">ALLOY:</span> INCOLOY_800</div>
          <div><span className="text-zinc-800 font-bold">DIELECTRIC:</span> 1.5 kV</div>
        </div>
        <p className="max-w-xs sm:text-right text-[11px] leading-normal text-zinc-500">
          BHARAT TRADING CORPORATION. ESTD 1995.
        </p>
      </footer>
    </section>
  );
};

// ----------------------------------------------------------------------
// TRUST METRICS BAR
// ----------------------------------------------------------------------
const TrustBar = () => {
  const stats = [
    { value: 30, label: 'Years Experience', suffix: '+' },
    { value: 1000, label: 'B2B Clients Served', suffix: '+' },
    { value: 26, label: 'Product Lines Developed', suffix: '+' },
    { value: 100, label: 'Quality Testing Pass', suffix: '%' },
  ];
  
  return (
    <div className="bg-zinc-50 border-y border-zinc-250 py-10 relative z-20 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-3xl md:text-4xl font-black text-black tracking-tight">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-xs uppercase tracking-widest text-zinc-500 mt-2 font-semibold">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------
// SPOTLIGHT CARD COMPONENT FOR BENTO LAYOUTS
// ----------------------------------------------------------------------
const SpotlightCard = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const shouldReduceMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const background = useMotionTemplate`radial-gradient(350px circle at ${mouseX}px ${mouseY}px, rgba(249, 115, 22, 0.05), transparent 80%)`;

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden ${className}`}
    >
      {!shouldReduceMotion && (
        <motion.div
          className="pointer-events-none absolute -inset-px opacity-0 transition duration-500 group-hover:opacity-100"
          style={{ background }}
        />
      )}
      {children}
    </motion.div>
  );
};

// ----------------------------------------------------------------------
// BENTO GRID PRODUCT CATALOG
// ----------------------------------------------------------------------
const Products = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, [activeCategory, searchQuery]);

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="products" className="py-32 relative border-t border-zinc-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-xs font-semibold uppercase tracking-wider text-orange-600 mb-4 shadow-sm">
            <Award className="w-3.5 h-3.5" /> High-Performance Catalog
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-black uppercase tracking-tight mb-6">
            Industrial Heating Elements
          </h2>
          <p className="text-zinc-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Discover our comprehensive range of custom-engineered elements built for extreme environments and validated through strict insulation diagnostics.
          </p>

          {/* Filtering Console Panel */}
          <div className="mt-12 flex flex-col lg:flex-row gap-6 items-center justify-between bg-zinc-50 border border-zinc-200 p-4 rounded-3xl shadow-sm">
            <div className="flex flex-wrap gap-2 items-center">
              {PRODUCT_CATEGORIES.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border cursor-pointer ${
                    activeCategory === category 
                      ? 'bg-orange-600 text-white border-orange-500 shadow-md shadow-orange-600/10' 
                      : 'bg-white text-zinc-600 border-zinc-200 hover:bg-zinc-100 hover:text-black shadow-sm'
                  }`}
                >
                  {category}
                </button>
              ))}
              <div className="ml-2 px-3 py-1.5 bg-orange-50 text-orange-600 rounded-full text-xs font-bold border border-orange-200 shadow-sm">
                <Counter value={filteredProducts.length} /> products
              </div>
            </div>
            
            <div className="relative w-full lg:w-72">
              <input
                type="text"
                placeholder="Search element catalog..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-xl px-5 py-3 text-xs text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/5 transition-all font-mono"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400">
                <Settings className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        {/* Bento Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            [...Array(6)].map((_, i) => (
              <div key={i} className="bg-zinc-50 rounded-3xl overflow-hidden border border-zinc-200 flex flex-col h-[480px] animate-pulse">
                <div className="h-56 bg-zinc-200 w-full" />
                <div className="p-8 flex flex-col flex-grow space-y-4">
                  <div className="h-6 bg-zinc-200 rounded w-3/4" />
                  <div className="h-4 bg-zinc-200 rounded w-full" />
                  <div className="h-4 bg-zinc-200 rounded w-5/6" />
                </div>
              </div>
            ))
          ) : (
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4 }}
                >
                  <SpotlightCard className="group bg-zinc-50 hover:bg-white rounded-3xl overflow-hidden border border-zinc-200 hover:border-orange-500/30 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full relative">
                    
                    <div className="h-56 overflow-hidden relative">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-[0.22,1,0.36,1]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                      <div className="absolute top-4 left-4 bg-white/90 border border-zinc-200/85 text-zinc-700 px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider shadow-sm">
                        {product.category}
                      </div>
                    </div>

                    <div className="p-7 flex flex-col flex-grow relative z-10">
                      <h4 className="text-base font-bold text-zinc-900 mb-2 tracking-wide uppercase font-mono">{product.name}</h4>
                      <p className="text-zinc-650 mb-6 line-clamp-2 text-xs leading-relaxed">
                        {product.description}
                      </p>
                      
                      <ul className="space-y-2.5 mb-7 flex-grow border-t border-zinc-200/80 pt-4">
                        {product.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-center gap-2.5 text-xs text-zinc-600">
                            <ChevronRight className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex gap-3.5 mt-auto">
                        <Link 
                          to={`/product/${product.id}`}
                          className="flex-1 text-center py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-orange-600/10 flex items-center justify-center gap-2 cursor-pointer"
                        >
                          View Specs
                        </Link>
                        <a 
                          href={`https://wa.me/${COMPANY_DETAILS.phone.replace(/[\s-]/g, '')}?text=Hi, I have a professional query regarding the ${encodeURIComponent(product.name)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 text-center py-3 rounded-xl bg-white hover:bg-zinc-50 text-zinc-750 border border-zinc-200 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm"
                        >
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 border border-dashed border-zinc-200 rounded-3xl mt-8 bg-zinc-50/50">
            <div className="text-zinc-500 text-sm mb-4">No matching heating elements found.</div>
            <button 
              onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
              className="text-orange-600 font-bold text-xs uppercase tracking-widest hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// FEATURED PRODUCTS MARQUEE STRIP
// ----------------------------------------------------------------------
const ProductMarquee = () => {
  return (
    <section className="py-20 bg-zinc-50/50 border-t border-zinc-200 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <div className="text-[10px] tracking-[0.22em] text-orange-600 uppercase mb-2 font-mono font-bold">Continuous Flow</div>
        <h3 className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight">Featured Manufacturing Range</h3>
      </div>
      
      <div className="relative flex overflow-x-hidden">
        {/* Mirror edge fades */}
        <div className="absolute top-0 left-0 w-16 md:w-56 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-16 md:w-56 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
        
        <motion.div 
          className="flex gap-8 whitespace-nowrap px-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 45, repeat: Infinity }}
        >
          {[...PRODUCTS, ...PRODUCTS].map((product, idx) => (
            <Link 
              to={`/product/${product.id}`} 
              key={`${product.id}-${idx}`}
              className="group flex flex-col w-56 md:w-72 shrink-0 border border-zinc-200 bg-white rounded-2xl p-4 hover:border-orange-550/30 transition-colors shadow-sm"
            >
              <div className="w-full h-40 rounded-xl overflow-hidden mb-4 border border-zinc-150 shadow-sm">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[0.22,1,0.36,1]" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-xs font-bold text-zinc-750 text-center truncate group-hover:text-orange-600 transition-colors font-mono">
                {product.name}
              </h3>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// INDUSTRIES WE SERVE
// ----------------------------------------------------------------------
const Industries = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="industries" className="py-32 border-t border-zinc-200 bg-white relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/[0.01] blur-[150px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="mb-20 text-center lg:text-left">
          <div className="text-xs font-mono font-bold tracking-widest text-orange-600 uppercase mb-3">Sectors & Applications</div>
          <h2 className="text-3xl md:text-5xl font-black text-black uppercase tracking-tight mb-6">Industries We Serve</h2>
          <p className="text-zinc-655 text-sm md:text-base max-w-2xl leading-relaxed">
            {COMPANY_DETAILS.name} custom elements supply heavy industries with safe thermal loads across {COMPANY_DETAILS.serviceArea}.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          
          {/* Tabs Column */}
          <div className="lg:col-span-5 flex flex-col gap-3 w-full">
            {INDUSTRIES.map((industry, idx) => (
              <div 
                key={industry.id}
                onClick={() => setActiveIdx(idx)}
                className={`p-5.5 cursor-pointer transition-all border-l-2 rounded-r-2xl backdrop-blur-sm ${
                  activeIdx === idx 
                    ? 'border-orange-600 bg-zinc-50 shadow-md' 
                    : 'border-transparent bg-transparent hover:bg-zinc-50/50'
                }`}
              >
                <div className="flex items-center gap-4.5">
                  <span className="text-2xl filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.05)]">{industry.icon}</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-800 font-mono">{industry.name}</span>
                </div>
                
                <AnimatePresence>
                  {activeIdx === idx && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 pl-11 text-xs text-zinc-600 leading-relaxed overflow-hidden"
                    >
                      {industry.detail}
                      <div className="mt-5">
                        <div className="flex justify-between text-[9px] uppercase tracking-wider text-zinc-500 mb-1.5 font-bold font-mono">
                          <span>Sector Capacity Coverage</span>
                          <span className="text-orange-600 font-bold">{[85, 72, 90, 65][idx]}%</span>
                        </div>
                        <div className="h-1 bg-zinc-200 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${[85, 72, 90, 65][idx]}%` }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-orange-600 to-orange-400"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Details Column */}
          <div className="lg:col-span-7 w-full">
            <SpotlightCard className="bg-zinc-50 border border-zinc-200 rounded-3xl p-8 md:p-10 shadow-md relative">
              <h3 className="font-bold text-sm text-zinc-900 mb-6 uppercase tracking-wider border-b border-zinc-200 pb-3 font-mono">Key Technical Applications</h3>
              <div className="flex flex-col gap-3 relative z-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIdx}
                    className="flex flex-col gap-3.5"
                  >
                    {INDUSTRIES[activeIdx].applications.map((app: any, idx) => (
                      <motion.div 
                        key={idx} 
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -12 }}
                        transition={{ duration: 0.25, delay: idx * 0.05 }}
                        className="flex items-center gap-4.5 p-4.5 bg-white border border-zinc-200 rounded-2xl text-zinc-700 text-xs font-semibold shadow-sm hover:border-zinc-300 transition-colors font-mono"
                      >
                        <span className="text-2xl filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.03)]">{app.icon}</span>
                        <span className="tracking-wide uppercase text-[10px] text-zinc-700">{app.label}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </SpotlightCard>
          </div>

        </div>
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// CORPORATE PROFILE / ABOUT
// ----------------------------------------------------------------------
const About = () => {
  return (
    <section id="about" className="py-32 bg-zinc-50/30 relative overflow-hidden border-t border-zinc-200">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-500/[0.01] via-transparent to-transparent opacity-60"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="text-xs font-mono font-bold tracking-widest text-orange-600 uppercase mb-3 flex items-center justify-center gap-3">
              <span className="w-8 h-px bg-orange-600"></span>
              Corporate Profile
              <span className="w-8 h-px bg-orange-600"></span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-black uppercase tracking-tight mb-6">
              Pioneering Industrial Heat Since 1995
            </h2>
            <p className="text-zinc-600 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
              Founded by Lakhan Sharma, Bharat Trading Corporation has evolved from a specialized heating element provider to a premier B2B manufacturing authority, supplying robust thermal solutions nationwide.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            
            {/* QA Certification Bento Block */}
            <div className="lg:col-span-7 bg-zinc-50 p-8 md:p-12 rounded-[2.2rem] border border-zinc-200 shadow-md relative overflow-hidden group hover:border-zinc-350 transition-all duration-500">
               <div className="relative z-10">
                 <ShieldCheck className="w-12 h-12 text-orange-600 mb-6 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.05)]" />
                 <h3 className="text-lg md:text-xl font-bold text-zinc-900 uppercase tracking-wide mb-4 font-mono">Certified MSME Facility</h3>
                 <p className="text-zinc-650 text-xs sm:text-sm mb-8 leading-relaxed font-mono">
                   BTC is an officially registered MSME manufacturing authority. Every single heating element we produce undergoes diagnostic electrical tests—including high-voltage dielectric strength, insulation parameters, and hot state leakage current—before shipment. Under our commitment to "Make in India", we construct robust systems built for industrial scales.
                 </p>
                 
                 <div className="flex flex-wrap gap-3">
                   <div className="flex items-center gap-2.5 bg-white border border-zinc-200 px-4 py-2.5 rounded-xl text-[9px] font-bold uppercase tracking-wider text-zinc-700 shadow-sm font-mono">
                      <CheckCircle2 className="w-4 h-4 text-orange-605" /> MSME Registered
                   </div>
                   <div className="flex items-center gap-2.5 bg-white border border-zinc-200 px-4 py-2.5 rounded-xl text-[9px] font-bold uppercase tracking-wider text-zinc-700 shadow-sm font-mono">
                      <Factory className="w-4 h-4 text-orange-605" /> Make in India
                   </div>
                   <div className="flex items-center gap-2.5 bg-white border border-zinc-200 px-4 py-2.5 rounded-xl text-[9px] font-bold uppercase tracking-wider text-zinc-700 shadow-sm font-mono">
                      <Zap className="w-4 h-4 text-orange-605" /> Dielectric Checked
                   </div>
                 </div>
               </div>
            </div>

            {/* Reach Bento Block */}
            <div className="lg:col-span-5 bg-zinc-50 p-8 md:p-12 rounded-[2.2rem] border border-zinc-200 relative overflow-hidden shadow-md flex flex-col justify-between group">
               <div className="absolute top-0 right-0 w-80 h-80 bg-orange-600/[0.01] blur-[80px] rounded-full pointer-events-none transition-colors duration-700"></div>
               
               <div className="relative z-10">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-8 border-b border-zinc-200 pb-3 font-mono">
                    Industrial Scale & Reach
                  </h3>
                  
                  <div className="space-y-8">
                    <div className="border-l-2 border-orange-500 pl-4.5">
                      <div className="text-4xl md:text-5xl font-black text-black tracking-tight">1000+</div>
                      <div className="text-[10px] uppercase tracking-wider font-bold text-zinc-500 mt-1 font-mono">B2B Clients Served</div>
                    </div>
                    <div className="border-l-2 border-orange-500 pl-4.5">
                      <div className="text-4xl md:text-5xl font-black text-black tracking-tight">30+</div>
                      <div className="text-[10px] uppercase tracking-wider font-bold text-zinc-500 mt-1 font-mono">Years Engineering Heritage</div>
                    </div>
                  </div>
               </div>

               <div className="pt-10 relative z-10">
                  <Magnetic>
                    <a href="#contact" className="inline-flex items-center justify-center w-full sm:w-auto gap-3.5 bg-orange-600 hover:bg-orange-500 text-white px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest shadow-lg shadow-orange-600/10 group/btn cursor-pointer">
                      Request Consultation
                      <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                  </Magnetic>
               </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// WHY CHOOSE US
// ----------------------------------------------------------------------
const WhyUs = () => {
  return (
    <section id="why-us" className="py-32 bg-white text-zinc-900 border-t border-zinc-200 relative">
      <div className="absolute top-0 left-0 w-80 h-full bg-orange-500/[0.01] blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="text-center mb-20">
          <div className="text-xs font-mono font-bold tracking-widest text-orange-600 uppercase mb-3">Service Advantages</div>
          <h2 className="text-3xl md:text-5xl font-black uppercase text-black tracking-tight">The Bharat Advantage</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => (
            <SpotlightCard key={idx} className="bg-zinc-50 hover:bg-zinc-100/50 border border-zinc-200 hover:border-orange-500/20 p-9 group rounded-3xl shadow-md overflow-hidden">
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="relative z-10 h-full flex flex-col"
              >
                <div className="font-mono text-[90px] leading-[0.8] font-black text-zinc-300/15 absolute bottom-0 right-0 transition-all duration-700 group-hover:scale-105 group-hover:text-orange-500/5 group-hover:-rotate-3 origin-bottom-right pointer-events-none">
                  {item.num}
                </div>
                <div className="text-3xl mb-6 inline-block origin-left filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.05)]">
                  {item.icon}
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900 mb-3.5 relative z-10 font-mono">{item.title}</h3>
                <p className="text-xs text-zinc-650 leading-relaxed relative z-10">{item.desc}</p>
              </motion.div>
            </SpotlightCard>
          ))}
        </div>

        {/* Quality Certifications row */}
        <div className="mt-24 pt-16 border-t border-zinc-200">
          <div className="text-center mb-10">
            <h3 className="text-lg font-bold uppercase tracking-wider text-zinc-900 font-mono">National MSME Accreditation</h3>
            <p className="text-zinc-550 text-xs mt-1">Proudly engineered locally in compliance with strict B2B standard protocols.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-10">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-5 bg-zinc-50 p-6 rounded-2xl border border-zinc-200 w-full sm:w-auto shadow-sm"
            >
              <div className="w-14 h-14 bg-white border border-zinc-200 rounded-xl flex items-center justify-center font-bold text-orange-600 text-sm tracking-tighter shadow-sm">
                🇮🇳
              </div>
              <div>
                <span className="font-bold text-zinc-900 text-sm uppercase tracking-wider block font-mono">Make in India</span>
                <span className="text-[9px] text-zinc-500 uppercase tracking-widest block mt-0.5 font-mono">Local B2B support</span>
              </div>
            </motion.div>
            
            <motion.a 
              href="/msme-certificate.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-5 bg-zinc-50 p-6 rounded-2xl border border-zinc-200 w-full sm:w-auto hover:border-orange-500/30 transition-all cursor-pointer group shadow-sm"
            >
              <div className="w-14 h-14 bg-white border border-zinc-200 rounded-xl flex items-center justify-center font-black text-orange-600 text-xs shadow-sm">
                MSME
              </div>
              <div>
                <span className="font-bold text-zinc-900 text-sm uppercase tracking-wider block group-hover:text-orange-600 transition-colors font-mono">Govt. Registered MSME</span>
                <span className="text-[9px] text-zinc-550 uppercase tracking-widest block mt-0.5 group-hover:text-zinc-800 transition-colors font-mono">Click to view certificate →</span>
              </div>
            </motion.a>
          </div>
        </div>

      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// HOW THE ORDER PROCESS WORKS
// ----------------------------------------------------------------------
const Process = () => {
  return (
    <section id="process" className="py-32 bg-zinc-50/40 text-zinc-900 overflow-hidden border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="mb-24 text-center">
          <div className="text-xs font-mono font-bold tracking-widest text-orange-600 uppercase mb-3">Milestones</div>
          <h2 className="text-3xl md:text-5xl font-black uppercase text-black tracking-tight mb-6">Our Manufacturing Process</h2>
          <p className="text-zinc-650 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Securing customized heating elements is streamlined into strict diagnostic steps.
          </p>
        </div>

        <div className="relative">
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeInOut", delay: 0.1 }}
            className="hidden lg:block absolute top-[36px] left-[8%] right-[8%] h-[2px] bg-gradient-to-r from-orange-600/15 via-orange-500/50 to-orange-600/15 origin-left"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-0">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="flex flex-col items-center text-center px-4 group"
              >
                <div className="w-18 h-18 mb-5 mx-auto relative">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1.4, opacity: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.0, delay: idx * 0.08 + 0.4 }}
                    className="absolute inset-0 bg-orange-600/20 rounded-full"
                  />
                  <div className="absolute inset-0 bg-white border border-zinc-200 rounded-full flex items-center justify-center text-2xl text-zinc-700 z-10 transition-transform group-hover:scale-105 group-hover:bg-orange-600 group-hover:text-white group-hover:border-transparent shadow-md">
                    {step.icon}
                  </div>
                </div>
                
                <div className="text-[10px] font-mono font-bold tracking-widest text-orange-600 mb-2.5">{step.num}</div>
                <h3 className="text-xs font-bold uppercase tracking-wider mb-2 text-zinc-900 font-mono">{step.title}</h3>
                <p className="text-[11px] text-zinc-550 leading-relaxed font-mono">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// ENQUIRY DOCKET / CONTACT FORM
// ----------------------------------------------------------------------
const CopyableInfo = ({ item, variants }: { item: any, variants: any }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(item.value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      variants={variants}
      className="flex gap-4 items-start p-5 bg-zinc-50 border border-zinc-200 hover:border-orange-500/30 transition-all duration-300 group rounded-2xl relative cursor-pointer shadow-md"
      onClick={handleCopy}
    >
      <div className="w-12 h-12 bg-white border border-zinc-200 group-hover:border-orange-500/30 transition-colors rounded-xl flex items-center justify-center text-xl shrink-0">
        {item.icon}
      </div>
      <div className="flex-grow pr-8 pt-0.5">
        <div className="text-[10px] font-bold tracking-wider text-orange-600 uppercase mb-1.5 font-mono">{item.label}</div>
        <div className="text-xs font-semibold text-zinc-800 font-mono">{item.value}</div>
      </div>
      
      <div className="absolute right-5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
        {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-zinc-400" />}
      </div>
      
      <AnimatePresence>
        {copied && (
          <motion.div 
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute -top-7 right-4 bg-emerald-600 text-white font-bold text-[10px] px-2.5 py-1.5 rounded-full shadow-md font-mono"
          >
            Copied!
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FloatingInput = ({ label, type = "text", required = false, error, value, onChange, ...props }: any) => {
  const [isFocused, setIsFocused] = useState(false);
  const hasValue = value !== undefined ? value.length > 0 : false;

  return (
    <div className="relative flex flex-col gap-2 group mt-4 w-full">
      <motion.label 
        initial={false}
        animate={{ 
          y: isFocused || hasValue ? -22 : 12,
          scale: isFocused || hasValue ? 0.85 : 1,
          color: error ? '#ef4444' : isFocused ? '#ea580c' : '#71717a'
        }}
        className="absolute left-5 tracking-widest uppercase font-bold text-[10px] origin-left pointer-events-none z-10 transition-colors font-mono"
      >
        {label} {required && '*'}
      </motion.label>
      <input 
        type={type} 
        required={required}
        value={value}
        onChange={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className={`bg-white border ${
          error ? 'border-red-500 focus:ring-red-500/5' : 'border-zinc-200 focus:border-orange-500 focus:ring-orange-500/5'
        } text-zinc-800 p-3.5 px-5 rounded-xl font-mono text-xs focus:outline-none focus:ring-4 transition-all hover:border-zinc-350 relative z-0`} 
        {...props}
      />
      {error && <span className="text-red-500 text-[10px] font-bold absolute -bottom-5 left-2">{error}</span>}
    </div>
  );
};

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    product: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', company: '', phone: '', email: '', product: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1200);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="contact" className="py-32 bg-white text-zinc-900 overflow-hidden border-t border-zinc-200 relative">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/[0.005] blur-[150px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center lg:text-left"
        >
          <div className="text-xs font-mono font-bold tracking-widest text-orange-655 uppercase mb-3">Enquiry Docket</div>
          <h2 className="text-3xl md:text-5xl font-black uppercase text-black tracking-tight mb-6">Request A Proposal</h2>
          <p className="text-zinc-600 text-sm md:text-base max-w-2xl leading-relaxed">
            Provide your dimensional constraints and electrical metrics. Our engineers will submit a customized proposal within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Left panel: Info */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col gap-4.5"
          >
            {[
              { icon: "👤", label: "Consultation Officer", value: COMPANY_DETAILS.person },
              { icon: "🏢", label: "Corporate Entity", value: COMPANY_DETAILS.name },
              { icon: "📍", label: "Registered Plant Address", value: COMPANY_DETAILS.address },
              { icon: "📞", label: "Direct Phone Line", value: COMPANY_DETAILS.phone },
              { icon: "✉️", label: "Email Server Link", value: COMPANY_DETAILS.email },
              { icon: "📦", label: "Component Specialties", value: "Tubular · Band · Cartridge · Coil Heating Elements" },
              { icon: "🌐", label: "Active Service Reach", value: COMPANY_DETAILS.serviceArea }
            ].map((item, idx) => (
              <CopyableInfo key={idx} item={item} variants={itemVariants} />
            ))}
          </motion.div>

          {/* Right panel: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form className="flex flex-col gap-4 bg-zinc-50 p-8 md:p-10 rounded-[2.2rem] border border-zinc-200 shadow-lg relative" onSubmit={handleSubmit} noValidate>
              
              <div className="grid md:grid-cols-2 gap-4">
                <FloatingInput 
                  label="Contact Name" 
                  required 
                  value={formData.name}
                  onChange={(e: any) => setFormData({...formData, name: e.target.value})}
                  error={errors.name}
                />
                <FloatingInput 
                  label="Company Name" 
                  value={formData.company}
                  onChange={(e: any) => setFormData({...formData, company: e.target.value})}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <FloatingInput 
                  label="Phone Connection" 
                  type="tel" 
                  required 
                  value={formData.phone}
                  onChange={(e: any) => setFormData({...formData, phone: e.target.value})}
                  error={errors.phone}
                />
                <FloatingInput 
                  label="Email Connection" 
                  type="email" 
                  value={formData.email}
                  onChange={(e: any) => setFormData({...formData, email: e.target.value})}
                  error={errors.email}
                />
              </div>

              <div className="relative flex flex-col gap-2 group mt-4 w-full">
                <label className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase ml-1.5 font-mono">Required Category</label>
                <div className="relative">
                  <select 
                    value={formData.product}
                    onChange={(e) => setFormData({...formData, product: e.target.value})}
                    className="w-full bg-white border border-zinc-200 text-zinc-700 p-3.5 px-5 rounded-xl font-mono text-xs focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/5 transition-all appearance-none hover:border-zinc-350 cursor-pointer shadow-sm"
                  >
                    <option value="" className="bg-white text-zinc-700">Select Element Type</option>
                    <option value="Tubular Heaters" className="bg-white text-zinc-700">Tubular Heaters</option>
                    <option value="Band Heaters" className="bg-white text-zinc-700">Band Heaters</option>
                    <option value="Cartridge Heaters" className="bg-white text-zinc-700">Cartridge Heaters</option>
                    <option value="Coil / Wire Elements" className="bg-white text-zinc-700">Coil / Wire Elements</option>
                    <option value="Multiple Products" className="bg-white text-zinc-700">Multiple Products</option>
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400">
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>
              </div>

              <div className="relative flex flex-col gap-2 group mt-4 w-full">
                <label className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase ml-1.5 font-mono">Message / Dimensions / Watts</label>
                <textarea 
                  rows={4} 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Specify: Diameter, Sheath alloy, Voltage, Wattage, Shell length, and Quantity..." 
                  className="bg-white border border-zinc-200 text-zinc-800 p-4.5 rounded-xl font-mono text-xs focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/5 transition-all resize-none hover:border-zinc-350 placeholder-zinc-400"
                ></textarea>
              </div>
              
              <div className="mt-4 relative z-10">
                {isSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-emerald-50 border border-emerald-250 text-emerald-700 p-4 rounded-xl flex items-center justify-center gap-2.5 font-bold text-xs uppercase tracking-widest font-mono shadow-sm"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    Docket submitted. Review in progress.
                  </motion.div>
                ) : (
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-orange-600 hover:bg-orange-500 disabled:bg-zinc-200 text-white py-4.5 px-8 rounded-xl font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-3 shadow-lg shadow-orange-600/10 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      >
                        <RefreshCw className="w-4 h-4" />
                      </motion.div>
                    ) : (
                      <>Transmit Docket <ChevronRight className="w-4 h-4" /></>
                    )}
                  </button>
                )}
              </div>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// CORPORATE FOOTER
// ----------------------------------------------------------------------
const Footer = () => {
  return (
    <footer className="bg-zinc-50 border-t border-zinc-200 pt-16 pb-8 text-zinc-650 relative overflow-hidden z-10">
      
      {/* Mega Engraved watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
        <span className="text-[25vw] font-black text-zinc-200/[0.2] whitespace-nowrap tracking-wider font-sans">BHARAT</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
          }}
          className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }} className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-3 group mb-5">
              <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-red-650 shadow-md shadow-orange-500/10 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                <Flame className="text-white w-6 h-6 relative z-10 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500 ease-out" />
              </div>
              <div className="flex flex-col justify-center text-left">
                <span className="font-bold text-lg leading-none tracking-wide text-zinc-900 group-hover:text-orange-600 transition-colors">
                  BHARAT
                </span>
                <span className="text-[9px] leading-none tracking-widest text-zinc-500 uppercase mt-1 font-semibold font-mono">
                  TRADING CORPORATION
                </span>
              </div>
            </Link>
            
            <p className="text-zinc-500 text-xs leading-relaxed max-w-sm font-mono">
              Precision custom-engineered industrial heating elements manufactured with dense MgO insulation and premium corrosion-resistant alloys. Pan India delivery.
            </p>
          </motion.div>

          <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}>
            <h4 className="text-[10px] tracking-widest text-orange-655 uppercase mb-5 font-bold font-mono">Categories</h4>
            <ul className="flex flex-col gap-2.5 text-xs font-mono font-semibold">
              <li><a href="#products" className="text-zinc-550 hover:text-black transition-colors">Tubular Heaters</a></li>
              <li><a href="#products" className="text-zinc-550 hover:text-black transition-colors">Band Heaters</a></li>
              <li><a href="#products" className="text-zinc-550 hover:text-black transition-colors">Cartridge Heaters</a></li>
              <li><a href="#products" className="text-zinc-550 hover:text-black transition-colors">Immersion Rods</a></li>
            </ul>
          </motion.div>

          <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}>
            <h4 className="text-[10px] tracking-widest text-orange-655 uppercase mb-5 font-bold font-mono">Key Sectors</h4>
            <ul className="flex flex-col gap-2.5 text-xs font-mono font-semibold">
              <li><a href="#industries" className="text-zinc-550 hover:text-black transition-colors">Plastics & Rubber</a></li>
              <li><a href="#industries" className="text-zinc-550 hover:text-black transition-colors">Food Processing</a></li>
              <li><a href="#industries" className="text-zinc-550 hover:text-black transition-colors">Pharmaceutical</a></li>
              <li><a href="#industries" className="text-zinc-550 hover:text-black transition-colors">Textile & Garment</a></li>
            </ul>
          </motion.div>

          <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}>
            <h4 className="text-[10px] tracking-widest text-orange-655 uppercase mb-5 font-bold font-mono">Accreditation</h4>
            <ul className="flex flex-col gap-2.5 text-xs text-zinc-500 font-mono">
              <li>MSME Registration</li>
              <li>Make in India Support</li>
              <li>HV Dielectric Tested</li>
              <li>Estd 1995</li>
            </ul>
          </motion.div>
        </motion.div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-zinc-200 gap-4">
          <div className="text-[10px] text-zinc-500 font-mono">
            © {new Date().getFullYear()} <span className="text-orange-600 font-bold">{COMPANY_DETAILS.name}</span>. ALL RIGHTS RESERVED.
          </div>
          
          <div className="flex flex-wrap items-center gap-4 text-[10px] text-zinc-500 font-mono">
            <span>MON – SAT: 9:00 AM – 6:00 PM</span>
            <span>·</span>
            <span>Accredited MSME</span>
            <span>·</span>
            <div className="flex items-center gap-1.5">
              <span>MAKE IN INDIA</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// ----------------------------------------------------------------------
// FLOATING HOTLINKS (WHATSAPP, MAIL)
// ----------------------------------------------------------------------
const FloatingContact = () => {
  return (
    <div className="fixed bottom-8 right-8 z-[90] flex flex-col gap-3">
      {/* WhatsApp Hotkey */}
      <motion.a
        href={`https://wa.me/${COMPANY_DETAILS.phone.replace(/[\s-]/g, '')}`}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.5, x: 20 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        whileHover={{ scale: 1.08 }}
        className="bg-[#25D366] text-white p-3.5 rounded-xl shadow-2xl flex items-center justify-center group relative border border-[#20bd5a] cursor-pointer"
      >
        <svg 
          viewBox="0 0 24 24" 
          className="w-5.5 h-5.5 fill-current"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
        <span className="absolute right-full mr-4 bg-zinc-900 border border-zinc-800 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none font-mono tracking-widest uppercase">
          WhatsApp
        </span>
      </motion.a>

      {/* Email Hotkey */}
      <motion.a
        href={`mailto:${COMPANY_DETAILS.email}`}
        initial={{ opacity: 0, scale: 0.5, x: 20 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ delay: 0.08 }}
        whileHover={{ scale: 1.08 }}
        className="bg-orange-600 hover:bg-orange-500 text-white p-3.5 rounded-xl shadow-2xl flex items-center justify-center group relative border border-orange-500 cursor-pointer"
      >
        <Mail className="w-5.5 h-5.5" />
        <span className="absolute right-full mr-4 bg-zinc-900 border border-zinc-800 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none font-mono tracking-widest uppercase">
          Email Us
        </span>
      </motion.a>
    </div>
  );
};

// ----------------------------------------------------------------------
// PAGE ASSEMBLIES
// ----------------------------------------------------------------------
const Home = () => {
  useEffect(() => {
    document.title = `${COMPANY_DETAILS.name} | Heavy-Duty Heating Elements`;
    
    if (window.location.hash) {
      const element = document.querySelector(window.location.hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'auto' });
        }, 100);
      }
    }
  }, []);

  return (
    <>
      <Hero />
      <TrustBar />
      <Products />
      <ProductMarquee />
      <OhmsCalculator />
      <Industries />
      <About />
      <WhyUs />
      <Process />
      <Contact />
    </>
  );
};

export default function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-orange-500/20 selection:text-black flex flex-col relative overflow-hidden">
      
      {/* Global rises particle embers backdrop */}
      <HeatShaderBackground />
      
      <Navbar />
      
      <main className="flex-grow relative z-10">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetails />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
      <FloatingContact />
      <BackToTop />
    </div>
  );
}
