import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from 'motion/react';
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
  ArrowRight,
  Factory,
  Zap,
  Thermometer,
  ChevronDown,
  CheckCircle2,
  RefreshCw,
  Copy,
  ArrowUp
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
import { ReactLenis, useLenis } from 'lenis/react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sparkles, MeshDistortMaterial, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import ProductDetails from './pages/ProductDetails';
import OhmsCalculator from './components/OhmsCalculator';

const TubularHeater = () => {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.1 + Math.PI / 4;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;
    }
  });

  // Highly reflective stainless steel for tubes
  const tubeMaterial = new THREE.MeshStandardMaterial({ 
    color: "#e4e4e7", 
    metalness: 0.95, 
    roughness: 0.15 
  });
  
  // Glowing hot orange for the active bends
  const glowingMaterial = new THREE.MeshStandardMaterial({
    color: "#ea580c",
    emissive: "#ea580c",
    emissiveIntensity: 4,
    toneMapped: false
  });

  // Brushed/cast heavy steel for the flange base
  const flangeMaterial = new THREE.MeshStandardMaterial({
    color: "#52525b",
    metalness: 0.85,
    roughness: 0.5
  });

  // Brass/copper for terminal pins
  const pinMaterial = new THREE.MeshStandardMaterial({
    color: "#d97706",
    metalness: 0.9,
    roughness: 0.3
  });

  const tubeRadius = 0.09;
  const tubeLength = 4.5;
  const bendRadius = 0.24;
  
  const renderUTube = (xOffset: number, zOffset: number, rotationY: number, key: string | number) => {
    return (
      <group key={key} position={[xOffset, 0, zOffset]} rotation={[0, rotationY, 0]}>
        <mesh position={[0, tubeLength/2, bendRadius]} material={tubeMaterial} castShadow receiveShadow>
          <cylinderGeometry args={[tubeRadius, tubeRadius, tubeLength, 32]} />
        </mesh>
        <mesh position={[0, tubeLength/2, -bendRadius]} material={tubeMaterial} castShadow receiveShadow>
          <cylinderGeometry args={[tubeRadius, tubeRadius, tubeLength, 32]} />
        </mesh>
        <mesh position={[0, tubeLength, 0]} rotation={[0, Math.PI/2, 0]} material={glowingMaterial}>
          <torusGeometry args={[bendRadius, tubeRadius, 32, 64, Math.PI]} />
        </mesh>
      </group>
    );
  };

  return (
    <group ref={meshRef} position={[0, -1.5, 0]} scale={0.85}>
      {/* Terminal Housing (Back) */}
      <mesh position={[0, -0.8, 0]} material={flangeMaterial} castShadow receiveShadow>
        <cylinderGeometry args={[1.3, 1.3, 1.6, 64]} />
      </mesh>
      
      {/* Flange Base Plate */}
      <mesh position={[0, 0, 0]} material={flangeMaterial} castShadow receiveShadow>
        <cylinderGeometry args={[2.0, 2.0, 0.3, 64]} />
      </mesh>

      {/* Hex Bolts on Flange Plate */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const angle = i * (Math.PI / 4);
        return (
          <mesh key={`bolt-${i}`} position={[Math.cos(angle) * 1.7, 0.15, Math.sin(angle) * 1.7]} material={tubeMaterial} castShadow>
            <cylinderGeometry args={[0.1, 0.1, 0.4, 6]} />
          </mesh>
        );
      })}
      
      {/* Heavy Duty 7-Rod Bundle (1 Center, 6 Outer) */}
      {renderUTube(0, 0, 0, 'center')}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = i * (Math.PI / 3);
        const radius = 0.85;
        // Point the U-bends radially outwards
        return renderUTube(Math.cos(angle) * radius, Math.sin(angle) * radius, angle + Math.PI/2, `outer-${i}`);
      })}

      {/* Terminal Pins block */}
      <mesh position={[0, -1.65, 0]} material={flangeMaterial} castShadow>
         <cylinderGeometry args={[1.0, 1.0, 0.1, 32]} />
      </mesh>
      
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = i * (Math.PI / 3);
        const radius = 0.7;
        return (
          <mesh key={`pin-${i}`} position={[Math.cos(angle) * radius, -1.9, Math.sin(angle) * radius]} material={pinMaterial} castShadow>
             <cylinderGeometry args={[0.06, 0.06, 0.5, 16]} />
          </mesh>
        );
      })}
      {/* Center Pins */}
      <mesh position={[0.15, -1.9, 0]} material={pinMaterial} castShadow>
         <cylinderGeometry args={[0.06, 0.06, 0.5, 16]} />
      </mesh>
      <mesh position={[-0.15, -1.9, 0]} material={pinMaterial} castShadow>
         <cylinderGeometry args={[0.06, 0.06, 0.5, 16]} />
      </mesh>
    </group>
  );
};

const Hero3DBackground = () => {
  return (
    <>
      {/* Realistic HDRI Environment map for metal reflections */}
      <Environment preset="warehouse" />
      
      <ambientLight intensity={1.2} />
      <directionalLight position={[10, 15, 10]} intensity={3} color="#ffffff" castShadow />
      <directionalLight position={[-10, -10, -5]} intensity={1.5} color="#ea580c" />
      
      <Float speed={1.5} rotationIntensity={0.6} floatIntensity={1.5}>
        <TubularHeater />
      </Float>
      
      <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={10} blur={2} far={4} />
      
      <Sparkles count={150} scale={12} size={2.5} speed={0.3} color="#ea580c" opacity={0.8} />
    </>
  );
};

const PageTransition = () => {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;
  return (
    <>
      <motion.div
        className="fixed inset-0 bg-white z-[9998] origin-bottom pointer-events-none"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="fixed inset-0 bg-white z-[9998] origin-top pointer-events-none"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </>
  );
};

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName.toLowerCase() === 'a' || target.tagName.toLowerCase() === 'button' || target.closest('a') || target.closest('button')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 bg-orange-500 rounded-full pointer-events-none z-[10000] mix-blend-multiply"
        animate={{
          x: mousePosition.x - 8,
          y: mousePosition.y - 8,
          scale: isHovering ? 2 : 1,
          opacity: isHovering ? 0 : 1
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-12 h-12 border-2 border-orange-500/50 rounded-full pointer-events-none z-[9999]"
        animate={{
          x: mousePosition.x - 24,
          y: mousePosition.y - 24,
          scale: isHovering ? 1.5 : 1,
          backgroundColor: isHovering ? "rgba(234, 88, 12, 0.1)" : "transparent",
        }}
        transition={{ type: "spring", stiffness: 250, damping: 20, mass: 0.8 }}
      />
    </>
  );
};

const Magnetic = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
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
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const BackToTop = () => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    return scrollY.on('change', (latest) => {
      setVisible(latest > 400);
    });
  }, [scrollY]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          whileHover={{ y: -5 }}
          onClick={() => lenis?.scrollTo(0)}
          className="fixed bottom-8 left-8 z-[90] bg-zinc-900 text-white p-4 rounded-full shadow-2xl hover:bg-orange-600 transition-colors"
        >
          <ArrowUp className="w-6 h-6" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

const Counter = ({ value, suffix = "" }: { value: number, suffix?: string }) => {
  const shouldReduceMotion = useReducedMotion();
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { damping: 30, stiffness: 100 });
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


const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Home', 'Products', 'Calculator', 'About', 'Contact'];

  return (
    <>
    <nav className={`fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 transition-all duration-300 bg-white/80 backdrop-blur-2xl shadow-xl py-3 px-6 border border-zinc-200 rounded-2xl`}>
      <div className="flex justify-between items-center">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Magnetic>
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 shadow-lg shadow-orange-500/30 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-overlay"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                <Flame className="text-white w-6 h-6 relative z-10 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500 ease-out" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="font-semibold text-lg leading-none tracking-wide text-zinc-900">
                  BHARAT
                </span>
                <span className="text-[10px] leading-none tracking-widest text-orange-600 uppercase mt-0.5 font-medium">
                  Industrial Solutions
                </span>
              </div>
            </Link>
          </Magnetic>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item, idx) => (
            <Magnetic key={item}>
              <motion.a 
                href={item === 'Home' ? '/' : `/#${item.toLowerCase()}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onMouseEnter={() => setHoveredItem(item)}
                onMouseLeave={() => setHoveredItem(null)}
                className={`relative text-sm font-medium transition-colors text-zinc-500 hover:text-zinc-900 px-2 py-1`}
              >
                {item}
                {hoveredItem === item && !shouldReduceMotion && (
                  <motion.span 
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 right-0 h-[1px] bg-orange-500"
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
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: navItems.length * 0.1 }}
              href="/#contact" 
              className="bg-zinc-900 hover:bg-orange-500 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg hover:shadow-orange-500/40"
            >
              Get Quote
            </motion.a>
          </Magnetic>
        </div>

        {/* Mobile Toggle */}
        <Magnetic>
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={'text-zinc-900'} />
            ) : (
              <Menu className={'text-zinc-900'} />
            )}
          </button>
        </Magnetic>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full mt-4 left-0 right-0 bg-white border border-zinc-200 rounded-2xl p-6 flex flex-col gap-4 md:hidden shadow-2xl"
          >
            {['Home', 'Products', 'Calculator', 'About', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={item === 'Home' ? '/' : `/#${item.toLowerCase()}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-900"
              >
                {item}
              </a>
            ))}
            <a href="/#contact" onClick={() => setIsMobileMenuOpen(false)} className="bg-orange-600 text-white py-3 rounded-xl font-black uppercase tracking-widest mt-2 text-center">
              Get Quote
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
    </>
  );
};

const HeatWaves = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 mix-blend-screen opacity-60">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-orange-900/20 via-transparent to-transparent" />
      
      {/* Animated SVG Waves */}
      <motion.svg 
        className="absolute bottom-0 w-[200%] h-[60vh] min-h-[400px] text-orange-500/10 origin-bottom" 
        viewBox="0 0 2880 320" 
        preserveAspectRatio="none"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <path fill="currentColor" d="M0,160 C320,300,420,300,740,160 C1060,20,1120,20,1440,160 C1760,300,1860,300,2180,160 C2500,20,2560,20,2880,160 L2880,320 L0,320 Z" />
      </motion.svg>

      <motion.svg 
        className="absolute bottom-0 w-[200%] h-[50vh] min-h-[300px] text-red-500/10 origin-bottom" 
        viewBox="0 0 2880 320" 
        preserveAspectRatio="none"
        animate={{ x: ["-50%", "0%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        <path fill="currentColor" d="M0,160 C320,20,420,20,740,160 C1060,300,1120,300,1440,160 C1760,20,1860,20,2180,160 C2500,300,2560,300,2880,160 L2880,320 L0,320 Z" />
      </motion.svg>

      <motion.svg 
        className="absolute bottom-0 w-[200%] h-[40vh] min-h-[200px] text-orange-600/20 origin-bottom" 
        viewBox="0 0 2880 320" 
        preserveAspectRatio="none"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      >
        <path fill="currentColor" d="M0,200 C320,100,420,100,740,200 C1060,300,1120,300,1440,200 C1760,100,1860,100,2180,200 C2500,300,2560,300,2880,200 L2880,320 L0,320 Z" />
      </motion.svg>
      
      {/* Heat distortion blur overlay */}
      <motion.div 
        animate={{ 
          opacity: [0.3, 0.6, 0.3],
          scaleY: [1, 1.1, 1]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-orange-500/20 to-transparent blur-3xl origin-bottom"
      />
    </div>
  );
};

// Sample data for the sliders (images or text)
const sliderSetOne = [
  "Quantum Computing", "Neural Interfaces", "Antigravity UX", "Sub-Zero Thermals", "Biometric Encryption"
];

const sliderSetTwo = [
  "Deep Learning", "Automated Agents", "Spatial Audio", "Holographic Displays", "Kinetic Architecture"
];

const Hero = () => {
  return (
    <section id="home" className="relative w-full h-screen bg-neutral-950 text-white overflow-hidden flex flex-col justify-between p-6 md:p-12">
      
      {/* BACKGROUND GRAPHIC LINES */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      {/* HEADER NAV */}
      <header className="relative z-30 flex justify-between items-center w-full">
        <span className="text-xs tracking-[0.3em] font-bold uppercase text-neutral-400">ANTIGRAVITY // LABS</span>
        <span className="text-xs tracking-widest text-neutral-500 font-mono">SYS_STATUS: ACTIVE</span>
      </header>

      {/* MAIN HERO CENTERPIECE */}
      <div className="relative w-full flex-1 flex flex-col justify-center items-center my-8">
        
        {/* ================= BACKGROUND CROSS SLIDERS ================= */}
        <div className="absolute inset-0 flex flex-col justify-center gap-8 pointer-events-none overflow-hidden select-none opacity-40 mix-blend-screen z-10">
          
          {/* Left-to-Right Slider */}
          <div className="flex whitespace-nowrap rotate-[-6deg] scale-105">
            <motion.div 
              initial={{ x: 0 }}
              animate={{ x: "-50%" }}
              transition={{ ease: "linear", duration: 20, repeat: Infinity }}
              className="flex gap-16 pr-16 text-4xl md:text-7xl font-black uppercase tracking-tighter text-transparent stroke-text"
            >
              {window.innerWidth > 0 && [...sliderSetOne, ...sliderSetOne].map((text, idx) => (
                <span key={idx} className="block">{text} —</span>
              ))}
            </motion.div>
          </div>

          {/* Right-to-Left Slider */}
          <div className="flex whitespace-nowrap rotate-[4deg] scale-105">
            <motion.div 
              initial={{ x: "-50%" }}
              animate={{ x: 0 }}
              transition={{ ease: "linear", duration: 25, repeat: Infinity }}
              className="flex gap-16 pr-16 text-4xl md:text-7xl font-black uppercase tracking-tighter text-neutral-800"
            >
              {[...sliderSetTwo, ...sliderSetTwo].map((text, idx) => (
                <span key={idx} className="block text-neutral-700/50">{text} //</span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* ================= THE CURVY TV SHAPE FRAME ================= */}
        {/* Uses CSS squircle/bulged framing and radical shadows for a physical glass depth effect */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 w-full max-w-[340px] sm:max-w-[500px] md:max-w-[720px] aspect-[4/3] bg-neutral-900/40 backdrop-blur-md border border-neutral-800 rounded-[2.5rem] md:rounded-[4rem] p-4 md:p-6 shadow-[0_0_80px_rgba(0,0,0,0.8),inset_0_0_40px_rgba(255,255,255,0.05)] overflow-hidden"
          style={{
            // Mimics a classic bulbous/curved CRT cathode terminal layout
            clipPath: 'polygon(6% 0%, 94% 0%, 100% 8%, 100% 92%, 94% 100%, 6% 100%, 0% 92%, 0% 8%)',
          }}
        >
          {/* Inner Curved TV Screen Glass Layer */}
          <div className="relative w-full h-full bg-black rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden flex flex-col justify-between p-6 md:p-10 border border-neutral-800/60 shadow-inner">
            
            {/* CRT Phosphor Scanline/Glow Effects */}
            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] z-30" />
            
            {/* Ambient Screen Vignette */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_20%,rgba(0,0,0,0.8)_100%)] z-20" />

            {/* Screen Content: Top Info */}
            <div className="relative z-10 flex justify-between items-center text-[10px] md:text-xs font-mono text-neutral-400 tracking-wider">
              <div>CH_01 // AG_PROT_V.4</div>
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>

            {/* Screen Content: Core Bold Header */}
            <div className="relative z-10 my-auto max-w-md">
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-none uppercase mb-4 text-neutral-100 font-sans">
                Defying <span className="text-neutral-400 italic font-serif lowercase">the</span> Heavy.
              </h1>
              <p className="text-xs md:text-sm text-neutral-400 font-mono max-w-xs leading-relaxed">
                Experience interface architecture engineered completely without friction constraints.
              </p>
            </div>

            {/* Screen Content: Bottom Interaction */}
            <div className="relative z-10 flex justify-between items-end">
              <button className="text-xs md:text-sm font-mono border border-neutral-700 bg-neutral-900 hover:bg-white hover:text-black transition-all duration-300 px-4 py-2 rounded-full tracking-wide">
                INITIALIZE_CORE
              </button>
              <span className="text-[10px] font-mono text-neutral-600 hidden sm:inline">LN_29.97_FPS</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* FOOTER METRICS */}
      <footer className="relative z-30 w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-mono text-neutral-500 border-t border-neutral-900 pt-4">
        <div className="flex gap-6">
          <div><span className="text-neutral-600">PITCH:</span> 0.00°</div>
          <div><span className="text-neutral-600">ROLL:</span> 0.00°</div>
          <div><span className="text-neutral-600">ALT:</span> 442.1m</div>
        </div>
        <p className="max-w-xs sm:text-right text-[11px] leading-normal text-neutral-600">
          DESIGNED FOR IMMERSIVE PERSPECTIVES. ALL RIGHTS RESERVED © 2026.
        </p>
      </footer>

      {/* STYLES FOR OUTLINE TEXT MARQUEE */}
      <style>{`
        .stroke-text {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.15);
        }
      `}</style>
    </section>
  );
};

const TrustBar = () => {
  const stats = [
    { value: '30+', label: 'Years Experience' },
    { value: '1000+', label: 'Clients Served' },
    { value: '26+', label: 'Product Lines' },
    { value: 'PAN India', label: 'Delivery Network' },
  ];
  
  return (
    <div className="bg-white border-y border-zinc-200 py-6 relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-2xl font-bold text-zinc-900">{stat.value}</div>
              <div className="text-xs text-zinc-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const MagneticCard = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const shouldReduceMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const rotateX = useTransform(y, [-100, 100], [8, -8]);
  const rotateY = useTransform(x, [-100, 100], [-8, 8]);

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, [activeCategory, searchQuery]);

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="products" className="py-32 relative bg-zinc-50 border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-orange-600 font-semibold text-xs uppercase tracking-wider mb-3">Our Catalog</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-6">Industrial Heating Solutions</h3>
          <p className="text-zinc-600 text-lg mb-10">
            From standard components to custom-engineered systems, we provide the right heat for your specific application.
          </p>

          {/* Search and Filter UI */}
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between bg-white shadow-xl p-4 rounded-3xl border border-zinc-200">
            <div className="flex flex-wrap gap-2 items-center">
              {PRODUCT_CATEGORIES.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                    activeCategory === category 
                      ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/20' 
                      : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 border border-zinc-200'
                  }`}
                >
                  {category}
                </button>
              ))}
              <div className="ml-2 px-4 py-2 bg-orange-50 text-orange-600 rounded-full text-xs font-medium border border-orange-200">
                <Counter value={filteredProducts.length} /> products
              </div>
            </div>
            <div className="relative w-full md:w-80">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-full px-6 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
              />
              <div className="absolute right-5 top-1/2 -translate-y-1/2 text-zinc-400">
                <Settings className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            [...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden border border-zinc-200 flex flex-col h-[500px] animate-pulse shadow-sm">
                <div className="h-64 bg-zinc-100 w-full"></div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="h-6 bg-white/10 rounded w-3/4 mb-4"></div>
                  <div className="h-4 bg-white/10 rounded w-full mb-2"></div>
                  <div className="h-4 bg-white/10 rounded w-5/6 mb-6"></div>
                  <div className="space-y-2 mb-8 flex-grow">
                    <div className="h-3 bg-white/10 rounded w-1/2"></div>
                    <div className="h-3 bg-white/10 rounded w-2/3"></div>
                    <div className="h-3 bg-white/10 rounded w-1/3"></div>
                  </div>
                  <div className="flex gap-3 mt-auto">
                    <div className="h-10 bg-white/10 rounded-xl flex-1"></div>
                    <div className="h-10 bg-white/10 rounded-xl flex-1"></div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <SpotlightCard className="group bg-white rounded-3xl overflow-hidden border border-zinc-200 hover:border-orange-500 transition-all flex flex-col h-full shadow-xl">
                    <div className="h-64 overflow-hidden relative">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-[0.22,1,0.36,1]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/60 via-transparent to-transparent"></div>
                      <div className="absolute top-4 left-4 bg-orange-600/90 backdrop-blur text-white px-3 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-wider">
                        {product.category}
                      </div>
                    </div>
                    <div className="p-8 flex flex-col flex-grow relative z-10">
                      <h4 className="text-xl font-semibold text-zinc-900 mb-3">{product.name}</h4>
                      <p className="text-zinc-600 mb-6 line-clamp-2 text-sm leading-relaxed">
                        {product.description}
                      </p>
                      <ul className="space-y-2 mb-8 flex-grow">
                        {product.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-center gap-3 text-sm text-zinc-600">
                            <ChevronRight className="w-3 h-3 text-orange-500 shrink-0" /> {feature}
                          </li>
                        ))}
                      </ul>
                      <div className="flex gap-3 mt-auto">
                        <Link 
                          to={`/product/${product.id}`}
                          className="flex-1 text-center py-3.5 rounded-xl bg-orange-600 text-white font-semibold text-sm hover:bg-orange-700 transition-all"
                        >
                          View Specs
                        </Link>
                        <a 
                          href={`https://wa.me/${COMPANY_DETAILS.phone.replace(/[\s-]/g, '')}?text=Hi, I have a query regarding ${encodeURIComponent(product.name)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 text-center py-3.5 rounded-xl bg-zinc-100 text-zinc-900 font-medium text-sm border border-zinc-200 hover:bg-zinc-200 transition-all flex items-center justify-center gap-2"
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
          <div className="text-center py-20">
            <div className="text-zinc-400 mb-4">No products found matching your criteria.</div>
            <button 
              onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
              className="text-orange-600 font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

const SpotlightCard = ({ children, className }: { children: React.ReactNode, className?: string, key?: React.Key }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const shouldReduceMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const background = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(234, 88, 12, 0.05), transparent 80%)`;

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden ${className}`}
    >
      {!shouldReduceMotion && (
        <motion.div
          className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100"
          style={{ background }}
        />
      )}
      {children}
    </motion.div>
  );
};

const Industries = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="industries" className="py-32 bg-white text-zinc-900 border-t border-zinc-200 relative">
      {/* Background glow for Industries */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-orange-500/5 blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-20">
          <div className="text-xs tracking-wider text-orange-600 uppercase mb-3 font-semibold">Applications</div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Industries We Serve</h2>
          <p className="text-zinc-600 text-lg max-w-2xl leading-relaxed">
            {COMPANY_DETAILS.name} heating elements are trusted across major industries in {COMPANY_DETAILS.serviceArea}.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="flex flex-col gap-3">
            {INDUSTRIES.map((industry, idx) => (
              <div 
                key={industry.id}
                onClick={() => setActiveIdx(idx)}
                className={`p-6 cursor-pointer transition-all border-l-2 rounded-r-3xl backdrop-blur-md ${
                  activeIdx === idx 
                    ? 'border-orange-500 bg-white shadow-xl shadow-zinc-200/50' 
                    : 'border-transparent bg-transparent hover:bg-zinc-50'
                }`}
              >
                <div className="flex items-center gap-5">
                  <span className="text-3xl filter drop-shadow-[0_0_10px_rgba(234,88,12,0.3)]">{industry.icon}</span>
                  <span className="text-lg tracking-wide uppercase font-bold text-zinc-900">{industry.name}</span>
                </div>
                <AnimatePresence>
                  {activeIdx === idx && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-5 pl-14 text-sm text-zinc-600 leading-relaxed overflow-hidden"
                    >
                      {industry.detail}
                      <div className="mt-6">
                        <div className="flex justify-between text-xs uppercase tracking-wider text-zinc-500 mb-2 font-medium">
                          <span>Industry Coverage</span>
                          <span className="text-orange-500">{[85, 72, 90, 65, 80, 75][idx % 6]}%</span>
                        </div>
                        <div className="h-1 bg-zinc-200 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${[85, 72, 90, 65, 80, 75][idx % 6]}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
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

          <SpotlightCard className="bg-zinc-50 border border-zinc-200 rounded-3xl shadow-xl p-10 lg:sticky lg:top-32">
            <h3 className="font-bold text-2xl text-zinc-900 mb-8">Key Applications</h3>
            <div className="flex flex-col gap-4 relative z-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIdx}
                  className="flex flex-col gap-4"
                >
                  {INDUSTRIES[activeIdx].applications.map((app: any, idx) => (
                    <motion.div 
                      key={idx} 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3, delay: idx * 0.08 }}
                      className="flex items-center gap-5 p-5 bg-white border border-zinc-200 rounded-2xl text-zinc-700 text-sm shadow-sm hover:bg-zinc-100 transition-colors"
                    >
                      <span className="text-2xl">{app.icon}</span>
                      <span className="font-medium tracking-wide">{app.label}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="about" className="py-32 bg-zinc-50 relative overflow-hidden border-t border-zinc-200" ref={containerRef}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-500/5 via-transparent to-transparent opacity-60"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div style={{ y, opacity }}>
          
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="text-xs tracking-wider text-orange-600 uppercase mb-3 flex items-center justify-center gap-4 font-semibold">
              <span className="w-12 h-px bg-orange-500"></span>
              Corporate Profile
              <span className="w-12 h-px bg-orange-500"></span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 mb-6 tracking-tight">
              Pioneering <span className="text-orange-600">Industrial</span> Heating Since 1995
            </h2>
            <p className="text-zinc-600 text-lg md:text-xl leading-relaxed font-light">
              Founded by Lakhan Sharma, Bharat Trading Corporation has evolved from a specialized heating element provider to a premier manufacturing authority. We combine deep engineering heritage with modern manufacturing technologies to power India's industrial growth.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            
            {/* Manufacturing & Certifications Card */}
            <div className="lg:col-span-7 bg-white p-10 md:p-14 rounded-[2.5rem] border border-zinc-200 shadow-sm relative overflow-hidden group hover:shadow-lg transition-all duration-500">
               <div className="relative z-10">
                 <ShieldCheck className="w-12 h-12 text-orange-600 mb-6" />
                 <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 mb-6">Certified Manufacturing Authority</h3>
                 <p className="text-zinc-600 text-lg mb-8 leading-relaxed">
                   We operate as an officially recognized MSME-registered manufacturing facility. Every heating element we produce undergoes rigorous testing protocols—including dielectric strength, high-voltage insulation, and leakage current testing—before dispatch. Our strict adherence to the "Make in India" initiative guarantees you receive world-class, heavy-duty industrial quality with localized, rapid support.
                 </p>
                 
                 <div className="flex flex-wrap gap-4">
                   <div className="flex items-center gap-3 bg-zinc-50 border border-zinc-200 px-5 py-3 rounded-2xl text-sm font-bold text-zinc-900">
                      <CheckCircle2 className="w-5 h-5 text-orange-600" /> MSME Registered
                   </div>
                   <div className="flex items-center gap-3 bg-zinc-50 border border-zinc-200 px-5 py-3 rounded-2xl text-sm font-bold text-zinc-900">
                      <Factory className="w-5 h-5 text-orange-600" /> Make in India
                   </div>
                   <div className="flex items-center gap-3 bg-zinc-50 border border-zinc-200 px-5 py-3 rounded-2xl text-sm font-bold text-zinc-900">
                      <Zap className="w-5 h-5 text-orange-600" /> High-Voltage Tested
                   </div>
                 </div>
               </div>
            </div>

            {/* Scale & Reach Card */}
            <div className="lg:col-span-5 bg-zinc-900 p-10 md:p-14 rounded-[2.5rem] relative overflow-hidden shadow-xl text-white flex flex-col justify-between group">
               <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/20 blur-[100px] rounded-full pointer-events-none group-hover:bg-orange-600/30 transition-colors duration-700"></div>
               
               <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-10 flex items-center gap-3">
                    Industrial Scale & Reach
                  </h3>
                  
                  <div className="space-y-10">
                    <div className="border-l-4 border-orange-500 pl-6">
                      <div className="text-5xl lg:text-6xl font-black text-white mb-2 tracking-tight">1000+</div>
                      <div className="text-sm uppercase tracking-widest font-semibold text-zinc-400">B2B Clients Served</div>
                    </div>
                    <div className="border-l-4 border-orange-500 pl-6">
                      <div className="text-5xl lg:text-6xl font-black text-white mb-2 tracking-tight">30+</div>
                      <div className="text-sm uppercase tracking-widest font-semibold text-zinc-400">Years of Engineering</div>
                    </div>
                  </div>
               </div>

               <div className="pt-12 relative z-10">
                  <Magnetic>
                    <a href="#contact" className="inline-flex items-center justify-center w-full sm:w-auto gap-3 bg-white text-zinc-900 px-8 py-4 rounded-2xl font-bold hover:bg-orange-600 hover:text-white transition-colors group/btn shadow-lg">
                      Partner With Us
                      <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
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

const WhyUs = () => {
  return (
    <section id="why-us" className="py-32 bg-zinc-50 text-zinc-900 border-t border-zinc-200 relative">
      <div className="absolute top-0 left-0 w-1/3 h-full bg-orange-500/5 blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-20">
          <div className="text-xs tracking-wider text-orange-600 uppercase mb-3 font-semibold">Why Choose Us</div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">The Bharat Advantage</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => (
            <SpotlightCard key={idx} className="bg-white backdrop-blur-xl border border-zinc-200 p-10 group hover:border-orange-500 transition-all duration-500 rounded-3xl shadow-xl overflow-hidden">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative z-10 h-full flex flex-col"
              >
                <motion.div 
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: idx * 0.5 }}
                  className="font-display text-[100px] leading-[0.8] text-zinc-900/5 absolute bottom-0 right-0 transition-all duration-500 group-hover:scale-110 group-hover:text-orange-500/10 group-hover:-rotate-6 origin-bottom-right pointer-events-none"
                >
                  {item.num}
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="text-4xl mb-8 relative z-10 inline-block origin-left filter drop-shadow-[0_0_10px_rgba(234,88,12,0.3)]"
                >
                  {item.icon}
                </motion.div>
                <h3 className="text-lg font-semibold text-zinc-900 mb-4 relative z-10">{item.title}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed relative z-10">{item.desc}</p>
              </motion.div>
            </SpotlightCard>
          ))}
        </div>
        <div className="mt-20 pt-16 border-t border-zinc-200">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-zinc-900">Certifications & Compliance</h3>
            <p className="text-zinc-600 mt-2">Proudly manufactured in India to the highest industrial standards.</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-12 sm:gap-24">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center justify-center gap-4 bg-white p-8 rounded-3xl shadow-lg border border-zinc-200 w-full sm:w-auto"
            >
              <img src="/make-in-india.png" alt="Make in India" className="h-24 object-contain" />
              <span className="font-semibold text-zinc-900 text-lg uppercase tracking-wider">Make in India</span>
            </motion.div>
            
            <motion.a 
              href="/msme-certificate.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center justify-center gap-4 bg-white p-8 rounded-3xl shadow-lg border border-zinc-200 w-full sm:w-auto hover:border-orange-500 hover:shadow-orange-500/20 transition-all cursor-pointer group"
              title="Click to view/download MSME Certificate"
            >
              <div className="w-24 h-24 bg-orange-50 rounded-full flex items-center justify-center border-2 border-orange-200 group-hover:bg-orange-100 transition-colors">
                <span className="text-3xl font-black text-orange-600">MSME</span>
              </div>
              <div className="text-center">
                <span className="font-semibold text-zinc-900 text-lg uppercase tracking-wider block">MSME Registered</span>
                <span className="text-sm text-zinc-500 block mb-2">Govt. of India Enterprise</span>
                <span className="text-xs font-bold text-orange-600 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
                  View Certificate →
                </span>
              </div>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  return (
    <section id="process" className="py-32 bg-white text-zinc-900 overflow-hidden border-t border-zinc-200 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-500/10 via-transparent to-transparent opacity-50"></div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-24 text-center">
          <div className="text-xs tracking-wider text-orange-600 uppercase mb-3 font-semibold">How It Works</div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Order Process</h2>
          <p className="text-zinc-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Getting the right heating element for your application is simple with {COMPANY_DETAILS.name}.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
            className="hidden lg:block absolute top-[38px] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-orange-600/50 via-orange-400/50 to-orange-600/50 origin-left"
          ></motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-0">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col items-center text-center px-4 group"
              >
                <div className="w-20 h-20 mb-6 mx-auto relative">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1.5, opacity: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: idx * 0.1 + 0.5 }}
                    className="absolute inset-0 bg-orange-500 rounded-full"
                  />
                  <div className="absolute inset-0 bg-zinc-50 border border-zinc-200 rounded-full flex items-center justify-center text-3xl text-zinc-700 z-10 transition-transform group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white group-hover:border-transparent shadow-xl">
                    {step.icon}
                  </div>
                </div>
                <div className="text-xs font-semibold tracking-wider text-orange-500 mb-3">{step.num}</div>
                <h3 className="text-base font-semibold mb-3 text-zinc-900">{step.title}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const CopyableInfo = ({ item, variants }: { item: any, variants: any, key?: React.Key }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(item.value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      variants={variants}
      className="flex gap-5 items-start p-6 bg-white border border-zinc-200 hover:border-orange-500 transition-all duration-300 group rounded-2xl relative cursor-pointer shadow-lg hover:bg-zinc-50"
      onClick={handleCopy}
    >
      <div className="w-14 h-14 bg-zinc-50 border border-zinc-200 group-hover:border-orange-500 transition-colors rounded-full flex items-center justify-center text-xl shrink-0">
        {item.icon}
      </div>
      <div className="flex-grow pr-8 pt-1">
        <div className="text-xs font-medium tracking-wider text-orange-600 uppercase mb-2">{item.label}</div>
        <div className="text-sm font-medium text-zinc-900">{item.value}</div>
      </div>
      <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
        {copied ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5 text-zinc-500 hover:text-zinc-900 transition-colors" />}
      </div>
      <AnimatePresence>
        {copied && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute -top-8 right-4 bg-emerald-500 text-white font-semibold text-xs px-3 py-1.5 rounded-full shadow-lg"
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
    <div className="relative flex flex-col gap-2 group mt-4">
      <motion.label 
        initial={false}
        animate={{ 
          y: isFocused || hasValue ? -24 : 14,
          scale: isFocused || hasValue ? 0.85 : 1,
          color: error ? '#ef4444' : isFocused ? '#ea580c' : '#71717a'
        }}
        className="absolute left-5 tracking-wider uppercase font-medium text-xs origin-left pointer-events-none z-10 transition-colors"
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
        className={`bg-zinc-50 border ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-zinc-200 focus:border-orange-500 focus:ring-orange-500/20'} text-zinc-900 p-4 px-5 rounded-2xl font-sans text-sm focus:outline-none focus:ring-2 transition-all hover:border-zinc-300 relative z-0`} 
        {...props}
      />
      {error && <span className="text-red-500 text-xs font-medium absolute -bottom-5 left-2">{error}</span>}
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
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', company: '', phone: '', email: '', product: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="contact" className="py-32 bg-zinc-50 text-zinc-900 overflow-hidden border-t border-zinc-200 relative">
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-600/10 via-transparent to-transparent opacity-50 blur-3xl pointer-events-none -translate-x-1/2 translate-y-1/2"></div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="text-xs tracking-wider text-orange-600 uppercase mb-3 font-semibold">Get In Touch</div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Request a Quote</h2>
          <p className="text-zinc-600 text-lg max-w-2xl leading-relaxed">
            Tell us your application and specifications. We'll get back to you within 24 hours with a detailed proposal.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            {[
              { icon: "👤", label: "Contact Person", value: COMPANY_DETAILS.person },
              { icon: "🏢", label: "Business Name", value: COMPANY_DETAILS.name },
              { icon: "📍", label: "Location", value: COMPANY_DETAILS.address },
              { icon: "📞", label: "Phone Number", value: COMPANY_DETAILS.phone },
              { icon: "✉️", label: "Email Address", value: COMPANY_DETAILS.email },
              { icon: "📦", label: "Products", value: "Tubular · Band · Cartridge · Coil/Wire Heaters" },
              { icon: "🌐", label: "Service Area", value: COMPANY_DETAILS.serviceArea }
            ].map((item, idx) => (
              <CopyableInfo key={idx} item={item} variants={itemVariants} />
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form className="flex flex-col gap-5 bg-white p-10 rounded-3xl border border-zinc-200 shadow-xl relative" onSubmit={handleSubmit} noValidate>
              <div className="absolute inset-0 bg-gradient-to-br from-white to-zinc-50/50 rounded-3xl pointer-events-none"></div>
              <div className="relative z-10 grid md:grid-cols-2 gap-5">
                <FloatingInput 
                  label="Your Name" 
                  required 
                  value={formData.name}
                  onChange={(e: any) => setFormData({...formData, name: e.target.value})}
                  error={errors.name}
                />
                <FloatingInput 
                  label="Company" 
                  value={formData.company}
                  onChange={(e: any) => setFormData({...formData, company: e.target.value})}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <FloatingInput 
                  label="Phone Number" 
                  type="tel" 
                  required 
                  value={formData.phone}
                  onChange={(e: any) => setFormData({...formData, phone: e.target.value})}
                  error={errors.phone}
                />
                <FloatingInput 
                  label="Email Address" 
                  type="email" 
                  value={formData.email}
                  onChange={(e: any) => setFormData({...formData, email: e.target.value})}
                  error={errors.email}
                />
              </div>
              <div className="relative z-10 flex flex-col gap-2 group mt-4">
                <label className="text-xs font-medium tracking-wider text-zinc-500 uppercase group-focus-within:text-orange-500 transition-colors ml-1">Product Required</label>
                <div className="relative">
                  <select 
                    value={formData.product}
                    onChange={(e) => setFormData({...formData, product: e.target.value})}
                    className="w-full bg-zinc-50 border border-zinc-200 text-zinc-900 p-4 px-5 rounded-2xl font-sans text-sm focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all appearance-none hover:border-zinc-300 cursor-pointer"
                  >
                    <option value="" className="bg-white">Select Product Type</option>
                    <option value="Tubular Heaters" className="bg-white">Tubular Heaters</option>
                    <option value="Band Heaters" className="bg-white">Band Heaters</option>
                    <option value="Cartridge Heaters" className="bg-white">Cartridge Heaters</option>
                    <option value="Coil / Wire Elements" className="bg-white">Coil / Wire Elements</option>
                    <option value="Multiple Products" className="bg-white">Multiple Products</option>
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500 group-focus-within:text-orange-500 transition-colors">
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>
              </div>
              <div className="relative z-10 flex flex-col gap-2 group mt-4">
                <label className="text-xs font-medium tracking-wider text-zinc-500 uppercase group-focus-within:text-orange-500 transition-colors ml-1">Message / Specifications</label>
                <textarea 
                  rows={4} 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Describe your requirement: dimensions, voltage, wattage, operating temperature, quantity, etc." 
                  className="bg-zinc-50 border border-zinc-200 text-zinc-900 p-5 rounded-2xl font-sans text-sm focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all resize-y hover:border-zinc-300 placeholder-zinc-400"
                ></textarea>
              </div>
              
              <div className="mt-4 relative z-10">
                {isSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 p-4 rounded-2xl flex items-center justify-center gap-3 font-bold text-sm uppercase tracking-widest"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    Thank you! We'll contact you within 24 hours.
                  </motion.div>
                ) : (
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-zinc-900 hover:bg-orange-600 disabled:bg-zinc-300 text-white py-5 px-10 rounded-2xl font-semibold text-sm uppercase tracking-wide transition-all flex items-center justify-center gap-3 shadow-lg"
                  >
                    {isSubmitting ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      >
                        <RefreshCw className="w-5 h-5" />
                      </motion.div>
                    ) : (
                      <>Send Enquiry <ArrowRight className="w-4 h-4" /></>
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

const Footer = () => {
  return (
    <footer className="bg-white/90 backdrop-blur-3xl pt-16 pb-8 border-t border-zinc-200 text-zinc-900 relative overflow-hidden z-10">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
        <span className="text-[25vw] font-display font-black text-zinc-900/[0.03] whitespace-nowrap">BHARAT</span>
      </div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
          className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-3 group mb-6">
              <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 shadow-lg shadow-orange-500/30 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                <Flame className="text-white w-7 h-7 relative z-10 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500 ease-out" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="font-semibold text-xl leading-none tracking-wide text-zinc-900">
                  BHARAT
                </span>
                <span className="text-[11px] leading-none tracking-widest text-orange-600 uppercase mt-1 font-medium">
                  Industrial Solutions
                </span>
              </div>
            </Link>
            <p className="text-zinc-600 text-sm leading-relaxed max-w-sm">
              Precision engineered heating solutions for plastics, pharma, food processing, and textile industries across PAN India.
            </p>
          </motion.div>

          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
            <h4 className="text-xs tracking-wider text-orange-600 uppercase mb-6 font-semibold">Products</h4>
            <ul className="flex flex-col gap-3">
              <li><a href="#products" className="text-sm text-zinc-600 hover:text-orange-600 transition-colors">Tubular Heaters</a></li>
              <li><a href="#products" className="text-sm text-zinc-600 hover:text-orange-600 transition-colors">Band Heaters</a></li>
              <li><a href="#products" className="text-sm text-zinc-600 hover:text-orange-600 transition-colors">Cartridge Heaters</a></li>
              <li><a href="#products" className="text-sm text-zinc-600 hover:text-orange-600 transition-colors">Coil / Wire Elements</a></li>
            </ul>
          </motion.div>

          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
            <h4 className="text-xs tracking-wider text-orange-600 uppercase mb-6 font-semibold">Industries</h4>
            <ul className="flex flex-col gap-3">
              <li><a href="#industries" className="text-sm text-zinc-600 hover:text-orange-600 transition-colors">Plastics & Rubber</a></li>
              <li><a href="#industries" className="text-sm text-zinc-600 hover:text-orange-600 transition-colors">Food Processing</a></li>
              <li><a href="#industries" className="text-sm text-zinc-600 hover:text-orange-600 transition-colors">Pharmaceutical</a></li>
              <li><a href="#industries" className="text-sm text-zinc-600 hover:text-orange-600 transition-colors">Textile & Garments</a></li>
            </ul>
          </motion.div>

          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
            <h4 className="text-xs tracking-wider text-orange-600 uppercase mb-6 font-semibold">Company</h4>
            <ul className="flex flex-col gap-3">
              <li><a href="#why-us" className="text-sm text-zinc-600 hover:text-orange-600 transition-colors">Why Choose Us</a></li>
              <li><a href="#process" className="text-sm text-zinc-600 hover:text-orange-600 transition-colors">Our Process</a></li>
              <li><a href="#contact" className="text-sm text-zinc-600 hover:text-orange-600 transition-colors">Get a Quote</a></li>
              <li><a href="#contact" className="text-sm text-zinc-600 hover:text-orange-600 transition-colors">Contact Us</a></li>
            </ul>
          </motion.div>
        </motion.div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-zinc-200 gap-4">
          <div className="text-xs text-zinc-500">
            © {new Date().getFullYear()} <span className="text-orange-600">{COMPANY_DETAILS.name}</span>. {COMPANY_DETAILS.address}. All rights reserved.
          </div>
          <div className="flex items-center gap-4 text-xs text-zinc-500">
            <span>Mon – Sat: 9:00 AM – 6:00 PM</span>
            <span>·</span>
            <span>MSME Registered</span>
            <span>·</span>
            <div className="flex items-center gap-2">
              <img src="/make-in-india.png" alt="Make in India" className="h-6 object-contain opacity-80 hover:opacity-100 transition-opacity" />
              <span className="font-semibold text-zinc-900">Make in India</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};



const FloatingContact = () => {
  return (
    <div className="fixed bottom-8 right-8 z-[90] flex flex-col gap-4">
      {/* WhatsApp Floating Button */}
      <motion.a
        href={`https://wa.me/${COMPANY_DETAILS.phone.replace(/[\s-]/g, '')}`}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.5, x: 20 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center group relative"
      >
        <svg 
          viewBox="0 0 24 24" 
          className="w-6 h-6 fill-current"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
        <span className="absolute right-full mr-4 bg-zinc-900 text-white text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          WhatsApp Us
        </span>
      </motion.a>

      {/* Email Floating Button */}
      <motion.a
        href={`mailto:${COMPANY_DETAILS.email}`}
        initial={{ opacity: 0, scale: 0.5, x: 20 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="bg-orange-600 text-white p-4 rounded-full shadow-2xl flex items-center justify-center group relative"
      >
        <Mail className="w-6 h-6" />
        <span className="absolute right-full mr-4 bg-zinc-900 text-white text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Email Us
        </span>
      </motion.a>
    </div>
  );
};

const ProductMarquee = () => {
  return (
    <section className="py-24 bg-white border-t border-zinc-200 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <h2 className="text-orange-600 font-semibold text-xs uppercase tracking-wider mb-3">Our Complete Range</h2>
        <h3 className="text-3xl md:text-4xl font-bold text-zinc-900">Featured Manufacturing Range</h3>
      </div>
      
      <div className="relative flex overflow-x-hidden">
        {/* Gradient fades for smooth edges */}
        <div className="absolute top-0 left-0 w-16 md:w-48 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-16 md:w-48 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
        
        <motion.div 
          className="flex gap-8 whitespace-nowrap px-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 40, repeat: Infinity }}
        >
          {/* Double the array for seamless infinite scroll effect */}
          {[...PRODUCTS, ...PRODUCTS].map((product, idx) => (
            <Link 
              to={`/product/${product.id}`} 
              key={`${product.id}-${idx}`}
              className="group flex flex-col w-64 md:w-80 shrink-0"
            >
              <div className="w-full h-48 md:h-56 rounded-2xl overflow-hidden mb-5 border border-zinc-200 shadow-sm relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-[0.22,1,0.36,1]" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
              </div>
              <h3 className="text-lg font-bold text-zinc-900 text-center truncate group-hover:text-orange-600 transition-colors px-2">
                {product.name}
              </h3>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Home = () => {
  const lenis = useLenis();

  useEffect(() => {
    document.title = `${COMPANY_DETAILS.name} | Industrial Heating Elements`;
    
    // Handle hash scrolling on load if there's a hash in the URL
    if (window.location.hash && lenis) {
      const element = document.querySelector(window.location.hash);
      if (element) {
        setTimeout(() => {
          lenis.scrollTo(element as HTMLElement, { offset: -80 });
        }, 100);
      }
    }
  }, [lenis]);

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
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
      <ScrollHandler />
      <div className="min-h-screen bg-white font-sans selection:bg-orange-500/30 selection:text-zinc-900 flex flex-col relative text-zinc-900">


        <Navbar />
        
        <main className="flex-grow relative z-10">
          <AnimatePresence mode="wait">
            <Routes location={location}>
              <Route path="/" element={<><PageTransition /><Home /></>} />
              <Route path="/product/:id" element={<><PageTransition /><ProductDetails /></>} />
            </Routes>
          </AnimatePresence>
        </main>

        <Footer />
        <FloatingContact />
        <BackToTop />
      </div>
    </ReactLenis>
  );
}

function ScrollHandler() {
  const lenis = useLenis();
  const location = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    if (lenis && !window.location.hash) {
      lenis.scrollTo(0, { immediate: true });
    }
  }, [location.pathname, lenis]);

  // Handle anchor links smoothly
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      
      if (anchor && anchor.href.includes('#')) {
        const url = new URL(anchor.href);
        if (url.pathname === window.location.pathname && url.hash) {
          e.preventDefault();
          const el = document.querySelector(url.hash);
          if (el && lenis) {
            lenis.scrollTo(el as HTMLElement, { offset: -80 });
            // Update URL without jumping
            window.history.pushState(null, '', url.hash);
          }
        }
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [lenis]);

  return null;
}
