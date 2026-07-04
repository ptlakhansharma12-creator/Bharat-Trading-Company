import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  ArrowLeft, 
  CheckCircle2, 
  ShieldCheck, 
  Zap, 
  Factory, 
  FileText, 
  X, 
  Share2, 
  Thermometer, 
  Info, 
  MessageCircle, 
  Settings, 
  Sliders, 
  AlertTriangle 
} from 'lucide-react';
import { PRODUCTS, COMPANY_DETAILS } from '../constants';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => p.id === id);
  
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  
  const [isCopied, setIsCopied] = useState(false);
  const [isEnquireModalOpen, setIsEnquireModalOpen] = useState(false);
  const [enquireFormData, setEnquireFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [isEnquiring, setIsEnquiring] = useState(false);
  const [enquireSuccess, setEnquireSuccess] = useState(false);

  // Custom Interactive Parameter Configurator State
  const [customVoltage, setCustomVoltage] = useState<string>('230');
  const [customWattage, setCustomWattage] = useState<string>('2000');
  const [customLength, setCustomLength] = useState<string>('24');
  const [customDiameter, setCustomDiameter] = useState<string>('0.43'); // 11mm standard diameter in inches

  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) {
      document.title = `${product.name} | Technical Datasheet | ${COMPANY_DETAILS.name}`;
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white text-zinc-900">
        <h2 className="text-2xl font-bold text-zinc-900 mb-4 uppercase tracking-wider font-mono">Heater Element Not Found</h2>
        <button onClick={() => navigate('/')} className="text-orange-600 hover:text-orange-500 font-bold hover:underline flex items-center gap-2 text-xs uppercase tracking-widest font-mono">
          <ArrowLeft className="w-4 h-4" /> Back to Catalog
        </button>
      </div>
    );
  }

  const images = product.galleryImages || [product.image];
  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  const handleNext = () => {
    setDirection(1);
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };
  
  const handlePrev = () => {
    setDirection(-1);
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePosition({ x, y });
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${product.name} | Datasheet | ${COMPANY_DETAILS.name}`,
          text: product.description,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      }
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const handleEnquireSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEnquiring(true);
    setTimeout(() => {
      setIsEnquiring(false);
      setEnquireSuccess(true);
      setTimeout(() => {
        setEnquireSuccess(false);
        setIsEnquireModalOpen(false);
        setEnquireFormData({ name: '', email: '', phone: '', message: '' });
      }, 2000);
    }, 1000);
  };

  const handleDownloadDatasheet = () => {
    let content = `TECHNICAL DATASHEET\n`;
    content += `=========================================\n`;
    content += `Product: ${product.name}\n`;
    content += `Category: ${product.category}\n`;
    content += `Manufacturer: ${COMPANY_DETAILS.name}\n\n`;
    
    content += `DESCRIPTION\n`;
    content += `-----------------------------------------\n`;
    content += `${product.longDescription || product.description}\n\n`;

    if (product.features && product.features.length > 0) {
      content += `KEY ADVANTAGES\n`;
      content += `-----------------------------------------\n`;
      product.features.forEach((f: string) => {
        content += `* ${f}\n`;
      });
      content += `\n`;
    }

    if (product.specifications && product.specifications.length > 0) {
      content += `TECHNICAL SPECIFICATIONS\n`;
      content += `-----------------------------------------\n`;
      product.specifications.forEach((s: any) => {
        content += `${s.label.padEnd(25)}: ${s.value}\n`;
      });
      content += `\n`;
    }

    if (product.applications && product.applications.length > 0) {
      content += `INDUSTRIAL APPLICATIONS\n`;
      content += `-----------------------------------------\n`;
      product.applications.forEach((a: string) => {
        content += `- ${a}\n`;
      });
      content += `\n`;
    }

    content += `=========================================\n`;
    content += `For inquiries, contact: ${COMPANY_DETAILS.email} | ${COMPANY_DETAILS.phone}\n`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${product.id}-datasheet.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleWhatsApp = () => {
    if (!product) return;
    const cleanPhone = COMPANY_DETAILS.phone.replace(/\D/g, '');
    const text = `Hi, I am interested in getting more information about the ${product.name}.`;
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  // ----------------------------------------------------------------------
  // TECHNICAL PARAMETER CALCULATOR (REAL-TIME WATT DENSITY)
  // ----------------------------------------------------------------------
  const calculatorResults = useMemo(() => {
    const volt = parseFloat(customVoltage);
    const watt = parseFloat(customWattage);
    const len = parseFloat(customLength);
    const dia = parseFloat(customDiameter);

    if (isNaN(volt) || isNaN(watt) || isNaN(len) || isNaN(dia) || len <= 0 || dia <= 0 || volt <= 0) {
      return { current: '0.00', surfaceArea: '0.00', wattDensity: '0.00', safe: true, evaluation: 'INSUFFICIENT_INPUTS' };
    }

    // Calculated Current: I = P / V
    const curr = watt / volt;
    
    // Surface Area of Cylindrical Rod: A = π * D * L
    const area = Math.PI * dia * len;
    
    // Watt Density: W_Density = W / A
    const density = watt / area;

    // Safety Thresholds:
    let evaluation = 'SAFE_STANDARD';
    let safe = true;

    if (density > 80) {
      evaluation = 'CRITICAL_HIGH_LOAD';
      safe = false;
    } else if (density > 40) {
      evaluation = 'MEDIUM_LOAD';
      safe = true;
    }

    return {
      current: curr.toFixed(2),
      surfaceArea: area.toFixed(2),
      wattDensity: density.toFixed(2),
      safe,
      evaluation
    };
  }, [customVoltage, customWattage, customLength, customDiameter]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-white text-zinc-800 pt-28 pb-32 relative overflow-hidden"
    >
      {/* Subtle tech background grids */}
      <div className="absolute inset-0 tech-grid opacity-[0.04] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Breadcrumb Header */}
        <div className="mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-zinc-200 pb-6">
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center gap-2 text-zinc-500 hover:text-orange-600 font-bold text-xs uppercase tracking-widest transition-colors w-fit group font-mono"
          >
            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-2 group-hover:border-orange-500/40 group-hover:bg-orange-50 transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </div>
            Back to Catalog
          </button>
          
          <div className="flex items-center gap-2 text-[10px] text-zinc-500 font-bold uppercase tracking-widest font-mono">
            <span className="text-zinc-400">Products</span>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-300" />
            <span className="text-zinc-400">{product.category}</span>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-300" />
            <span className="text-zinc-700">{product.name}</span>
          </div>
        </div>

        {/* Hero Section Split Layout */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-24">
          
          {/* Left Column: Camera Feed Image Frame */}
          <div className="lg:col-span-6 space-y-5">
            <div 
              className={`relative rounded-3xl overflow-hidden bg-zinc-50 border border-zinc-200 aspect-square sm:aspect-[1.4] lg:aspect-square group cursor-zoom-in shadow-xl transition-all duration-300 ${isZoomed ? 'ring-2 ring-orange-500/20' : ''}`}
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
            >
              {/* Scanlines overlay */}
              <div className="absolute inset-0 pointer-events-none crt-screen-overlay z-20 opacity-5" />
              <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.1)_100%)] z-15" />

              <div className="absolute top-4 left-4 z-30 bg-white/90 border border-zinc-200 backdrop-blur-md text-[10px] font-mono text-zinc-500 px-3 py-1.5 rounded-lg tracking-wider uppercase shadow-sm">
                SPEC_VIEW // SOURCE_A
              </div>

              <AnimatePresence mode="popLayout" custom={direction}>
                <motion.img
                  key={activeImageIndex}
                  src={images[activeImageIndex]}
                  alt={`${product.name}`}
                  className="absolute inset-0 w-full h-full object-cover origin-top-left"
                  style={{
                    transform: isZoomed ? `scale(2) translate(-${mousePosition.x / 2}%, -${mousePosition.y / 2}%)` : 'scale(1) translate(0%, 0%)',
                    transition: isZoomed ? 'none' : 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                  initial={{ opacity: 0, x: direction * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -40 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>

              {/* Slider Toggles */}
              {images.length > 1 && !isZoomed && (
                <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button onClick={(e) => { e.stopPropagation(); handlePrev(); }} className="pointer-events-auto bg-white/95 border border-zinc-200 p-2.5 rounded-xl shadow-lg hover:bg-orange-50 hover:text-orange-600 transition-all text-zinc-700">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); handleNext(); }} className="pointer-events-auto bg-white/95 border border-zinc-200 p-2.5 rounded-xl shadow-lg hover:bg-orange-50 hover:text-orange-600 transition-all text-zinc-700">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-1 scrollbar-hide snap-x">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setDirection(idx > activeImageIndex ? 1 : -1);
                      setActiveImageIndex(idx);
                    }}
                    className={`relative shrink-0 w-20 h-20 rounded-2xl overflow-hidden border transition-all snap-start ${
                      activeImageIndex === idx 
                        ? 'border-orange-500 shadow-md shadow-orange-600/10 scale-[0.98]' 
                        : 'border-zinc-200 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Title and specifications overview */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-orange-50 border border-orange-200 text-orange-600 font-bold text-[10px] tracking-widest uppercase mb-6 w-fit font-mono shadow-sm">
              <ShieldCheck className="w-4 h-4" /> B2B_HEAVY_DUTY
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black mb-6 uppercase tracking-tight leading-tight">
              {product.name}
            </h1>
            
            <p className="text-sm sm:text-base text-zinc-650 mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Quick Specs highlights */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {product.features?.slice(0, 4).map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3 p-4 rounded-2xl bg-zinc-50 border border-zinc-200 shadow-sm">
                  <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
                  <span className="font-bold text-zinc-700 text-xs uppercase tracking-wider">{feature}</span>
                </div>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => setIsEnquireModalOpen(true)}
                className="flex-1 bg-orange-600 hover:bg-orange-500 text-white px-6 py-4 rounded-xl font-bold text-sm uppercase tracking-widest transition-all shadow-lg shadow-orange-600/10 flex items-center justify-center gap-2 group cursor-pointer"
              >
                Request Quote
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button 
                onClick={handleDownloadDatasheet}
                className="flex-1 bg-zinc-50 hover:bg-zinc-100 text-zinc-700 border border-zinc-200 px-6 py-4 rounded-xl font-bold text-sm uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-zinc-500" />
                Datasheet
              </button>

              <button 
                onClick={handleWhatsApp}
                className="bg-[#25D366] hover:bg-[#20bd5a] text-white p-4 rounded-xl shadow-lg transition-all flex items-center justify-center shrink-0 cursor-pointer"
                title="Chat on WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </button>

              <button 
                onClick={handleShare}
                className="bg-zinc-50 border border-zinc-200 text-zinc-500 hover:text-zinc-800 p-4 rounded-xl transition-all shrink-0 flex items-center justify-center relative cursor-pointer"
                title="Share link"
              >
                <Share2 className="w-5 h-5" />
                <AnimatePresence>
                  {isCopied && (
                    <motion.div 
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="absolute -top-10 left-1/2 -translate-x-1/2 bg-zinc-900 text-white text-[10px] py-1.5 px-3 rounded-lg font-mono tracking-widest uppercase whitespace-nowrap z-20"
                    >
                      Copied!
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>

          </div>

        </div>

        {/* Product Long Description overview block */}
        <div className="bg-zinc-50 p-8 md:p-12 rounded-[2.2rem] border border-zinc-200 mb-12 shadow-md relative">
          <div className="absolute top-4 right-4 text-[9px] font-mono text-zinc-400 uppercase tracking-widest">PRODUCT_OVERVIEW</div>
          <h3 className="text-lg font-bold text-zinc-900 uppercase tracking-wider mb-5 flex items-center gap-2.5">
            <Info className="w-5 h-5 text-orange-600" /> General Specifications
          </h3>
          <p className="text-zinc-600 text-xs sm:text-sm leading-relaxed max-w-4xl">
            {product.longDescription}
          </p>
        </div>

        {/* Bento Grid: Specs, Applications & Watt Configurator */}
        <div className="grid lg:grid-cols-12 gap-8 mb-12 items-start">
          
          {/* Module 1: Detailed Specifications Table */}
          <div className="lg:col-span-7 bg-zinc-50 rounded-[2.2rem] border border-zinc-200 overflow-hidden shadow-md">
            <div className="p-6 md:p-8 border-b border-zinc-200 bg-zinc-100/50 flex items-center gap-3">
              <Thermometer className="w-5 h-5 text-orange-600" />
              <h3 className="text-base font-bold text-zinc-900 uppercase tracking-wider">Technical Data Parameters</h3>
            </div>
            <div className="p-0">
              <table className="w-full text-left border-collapse">
                <tbody>
                  {product.specifications?.map((spec, idx) => (
                    <tr key={idx} className="group border-b border-zinc-200 last:border-0 hover:bg-zinc-100/30 transition-colors">
                      <td className="py-4 px-4.5 sm:px-8 text-[10px] font-bold text-zinc-500 uppercase tracking-widest w-1/3 align-top group-hover:text-orange-600 transition-colors font-mono font-bold">
                        {spec.label}
                      </td>
                      <td className="py-4 px-4.5 sm:px-8 text-xs font-semibold text-zinc-800 group-hover:text-black transition-colors font-mono">
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Bento Column: Applications Cloud */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Applications cloud */}
            {product.applications && (
              <div className="bg-zinc-50 border border-zinc-200 rounded-[2.2rem] p-8 text-zinc-800 relative overflow-hidden shadow-md">
                <h3 className="text-base font-bold mb-6 uppercase tracking-wider flex items-center gap-2.5">
                  <Factory className="w-5 h-5 text-orange-600" />
                  Sectors & Processes
                </h3>
                
                <div className="flex flex-wrap gap-2.5">
                  {product.applications.map((app, idx) => (
                    <div key={idx} className="px-3 py-2 rounded-xl bg-white border border-zinc-200 text-xs font-bold text-zinc-600 hover:text-zinc-900 transition-colors font-mono uppercase tracking-wide">
                      {app}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quality Standard Badges */}
            <div className="bg-zinc-50 rounded-[2.2rem] p-8 border border-zinc-200 shadow-md relative overflow-hidden">
              <h3 className="text-base font-bold mb-6 uppercase tracking-wider text-zinc-900 flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-orange-600" /> QA Standards Compliance
              </h3>
              <ul className="space-y-4 text-xs text-zinc-650 leading-relaxed font-mono">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-600 shrink-0 mt-1.5" />
                  <span>HV Insulation checks applied up to 2.5 kV.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-600 shrink-0 mt-1.5" />
                  <span>Cold leakage checks verified under standard MSME conditions.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-600 shrink-0 mt-1.5" />
                  <span>Built-in thermowells options for high-safety shutdowns.</span>
                </li>
              </ul>
            </div>

          </div>

        </div>

        {/* HIGH-END FEATURE MODULE 3: INTERACTIVE WATT DENSITY CONFIGURATOR */}
        <div className="bg-zinc-50 border border-zinc-200 rounded-[2.2rem] p-8 md:p-12 mb-12 shadow-md relative">
          <div className="absolute top-4 right-4 text-[9px] font-mono text-zinc-400 uppercase tracking-widest">DIAGNOSTIC_CALCULATOR</div>
          
          <div className="flex flex-col lg:flex-row gap-8 justify-between items-start">
            <div className="max-w-md">
              <h3 className="text-lg font-bold uppercase tracking-wider text-zinc-900 flex items-center gap-2.5 mb-4">
                <Sliders className="w-5 h-5 text-orange-600" /> Rod Watt Density Configurator
              </h3>
              <p className="text-xs text-zinc-550 leading-relaxed font-mono mb-6">
                Calculate the surface loading parameters of your cylindrical heating element. Provide Voltage, Wattage, and active dimensions to confirm safe sheathing bounds.
              </p>

              {/* Calculator inputs grid */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9px] font-mono font-bold text-zinc-500 uppercase tracking-wider mb-2">Voltage (V)</label>
                  <input 
                    type="number" 
                    value={customVoltage}
                    onChange={(e) => setCustomVoltage(e.target.value)}
                    className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-2.5 text-xs text-zinc-800 font-mono focus:outline-none focus:border-orange-500" 
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-mono font-bold text-zinc-500 uppercase tracking-wider mb-2">Wattage (W)</label>
                  <input 
                    type="number" 
                    value={customWattage}
                    onChange={(e) => setCustomWattage(e.target.value)}
                    className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-2.5 text-xs text-zinc-800 font-mono focus:outline-none focus:border-orange-500" 
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-mono font-bold text-zinc-500 uppercase tracking-wider mb-2">Shell Length (Inches)</label>
                  <input 
                    type="number" 
                    value={customLength}
                    onChange={(e) => setCustomLength(e.target.value)}
                    className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-2.5 text-xs text-zinc-800 font-mono focus:outline-none focus:border-orange-500" 
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-mono font-bold text-zinc-500 uppercase tracking-wider mb-2">Diameter (Inches)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    value={customDiameter}
                    onChange={(e) => setCustomDiameter(e.target.value)}
                    className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-2.5 text-xs text-zinc-800 font-mono focus:outline-none focus:border-orange-500" 
                  />
                </div>
              </div>
            </div>

            {/* Live readout display of calculator results */}
            <div className="w-full lg:w-96 bg-white border border-zinc-200 p-6 rounded-2xl flex flex-col justify-between shadow-sm h-full min-h-[220px]">
              <div className="flex justify-between items-center text-[9px] font-mono text-zinc-400 uppercase tracking-widest border-b border-zinc-250 pb-2.5 mb-4">
                <span>Calculated System Output</span>
                <span className="flex items-center gap-1 text-orange-600 font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-600 animate-pulse" /> SOLVED
                </span>
              </div>

              <div className="space-y-3 font-mono">
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-500">CURRENT_DRAW:</span>
                  <span className="font-bold text-zinc-800">{calculatorResults.current} A</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-500">SURFACE_AREA:</span>
                  <span className="font-bold text-zinc-800">{calculatorResults.surfaceArea} Sq.In</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-500">WATT_DENSITY:</span>
                  <span className={`font-bold ${!calculatorResults.safe ? 'text-red-600 animate-pulse' : 'text-orange-600'}`}>
                    {calculatorResults.wattDensity} W/sq.in
                  </span>
                </div>
              </div>

              {/* Safety warning */}
              <div className={`mt-5 p-3 rounded-xl border flex items-start gap-2.5 ${
                calculatorResults.evaluation === 'CRITICAL_HIGH_LOAD' 
                  ? 'bg-red-50 border-red-200 text-red-700 font-bold' 
                  : calculatorResults.evaluation === 'MEDIUM_LOAD' 
                  ? 'bg-orange-50 border-orange-200 text-orange-700'
                  : 'bg-emerald-50 border-emerald-250 text-emerald-700'
              }`}>
                {calculatorResults.evaluation === 'CRITICAL_HIGH_LOAD' ? (
                  <>
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span className="text-[9px] font-mono uppercase tracking-wider leading-relaxed">
                      CRITICAL DENSITY limit exceeded. Stainless steel sheath will burn out under steady air. INCOLOY 800 alloy required.
                    </span>
                  </>
                ) : calculatorResults.evaluation === 'MEDIUM_LOAD' ? (
                  <>
                    <Info className="w-4 h-4 shrink-0 mt-0.5" />
                    <span className="text-[9px] font-mono uppercase tracking-wider leading-relaxed">
                      MODERATE DENSITY loading. Premium grade SS316 with forced cooling flows approved.
                    </span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span className="text-[9px] font-mono uppercase tracking-wider leading-relaxed">
                      SAFE DENSITY parameters. Standard Stainless Steel sheaths approved for static liquids and medium air.
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

        </div>

        {/* Quality assurance diagnostics split modules */}
        <div className="grid lg:grid-cols-2 gap-8 mb-24">
          
          {/* QA Protocols */}
          <div className="bg-zinc-50 rounded-[2.2rem] p-8 md:p-12 border border-zinc-200 shadow-md group hover:border-zinc-350 transition-colors">
            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-500 border border-orange-100">
              <ShieldCheck className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="text-lg font-bold text-zinc-900 uppercase tracking-wider mb-4 font-mono">Dielectric Diagnostics Testing</h3>
            <p className="text-zinc-650 text-xs leading-relaxed mb-6 font-mono">
              Bharat elements are fully insulated using compacted 96% pure MgO powder and subjected to strict high-potency tests.
            </p>
            <ul className="space-y-3.5 text-xs text-zinc-600 font-mono">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <span>HV (High Voltage) Dielectric verification applied up to 2.5 kV.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <span>Insulation resistance parameter validated &gt; 1000 Mega-ohms (Cold).</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <span>Leakage current at operating temperatures guaranteed under 0.75 mA limits.</span>
              </li>
            </ul>
          </div>

          {/* Installation & Maintenance */}
          <div className="bg-zinc-50 rounded-[2.2rem] p-8 md:p-12 border border-zinc-200 shadow-md relative overflow-hidden group hover:border-zinc-350 transition-colors">
            <div className="relative z-10">
              <div className="w-12 h-12 bg-white border border-zinc-200 rounded-xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-500">
                <Settings className="w-6 h-6 text-zinc-500" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 uppercase tracking-wider mb-4 font-mono">Installation Guide Precautions</h3>
              <p className="text-zinc-650 text-xs leading-relaxed mb-6 font-mono">
                Follow these critical parameter precautions to optimize component lifespan and prevent element failure.
              </p>
              
              <ul className="space-y-3.5 text-xs text-zinc-600 font-mono">
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-600 shrink-0 mt-2" />
                  <span>Verify target terminal bolts are properly insulated and torqued before powering up.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-600 shrink-0 mt-2" />
                  <span>Prevent moisture contact on cold terminal pins during startup to prevent insulation flashover.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-600 shrink-0 mt-2" />
                  <span>Maintain element completely submerged in dynamic fluid flow. Dry boiling will burn out sheathing.</span>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="pt-24 border-t border-zinc-205">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-black uppercase tracking-tight mb-12 text-center">Related Systems</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {relatedProducts.map((related) => (
                <Link 
                  key={related.id}
                  to={`/product/${related.id}`}
                  className="group bg-zinc-50 rounded-[2.2rem] overflow-hidden border border-zinc-200 hover:border-orange-500/30 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="h-56 overflow-hidden relative">
                    <img 
                      src={related.image} 
                      alt={related.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 border border-zinc-200 backdrop-blur-md text-zinc-700 px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider font-mono shadow-sm">
                      {related.category}
                    </div>
                  </div>
                  <div className="p-6.5">
                    <h3 className="text-base font-bold text-zinc-900 uppercase tracking-wider mb-2 group-hover:text-orange-600 transition-colors font-mono">{related.name}</h3>
                    <p className="text-zinc-550 text-xs line-clamp-2 leading-relaxed">{related.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Enquire request modal */}
        <AnimatePresence>
          {isEnquireModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-zinc-950/40 backdrop-blur-sm"
                onClick={() => setIsEnquireModalOpen(false)}
              />
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 15 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 15 }}
                className="relative bg-white border border-zinc-250 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] w-full max-w-lg overflow-hidden z-10"
              >
                <div className="p-6 border-b border-zinc-200 flex justify-between items-center bg-zinc-50/80">
                  <h3 className="text-base font-bold text-zinc-900 uppercase tracking-wider">Request Proposal</h3>
                  <button 
                    onClick={() => setIsEnquireModalOpen(false)}
                    className="p-2 text-zinc-400 hover:text-zinc-800 rounded-full transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="p-6 sm:p-8">
                  <div className="mb-6 p-4.5 bg-orange-50 border border-orange-200 rounded-2xl">
                    <p className="text-[10px] text-orange-600 font-mono font-bold uppercase tracking-widest mb-1.5">Target Element</p>
                    <p className="text-lg font-bold text-zinc-900 uppercase tracking-wide font-mono">{product.name}</p>
                  </div>
                  
                  <form onSubmit={handleEnquireSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input 
                        type="text" 
                        value={enquireFormData.name}
                        onChange={(e) => setEnquireFormData({...enquireFormData, name: e.target.value})}
                        placeholder="Full Name" 
                        required
                        className="w-full px-5 py-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/5 transition-all text-xs font-semibold"
                      />
                      <input 
                        type="email" 
                        value={enquireFormData.email}
                        onChange={(e) => setEnquireFormData({...enquireFormData, email: e.target.value})}
                        placeholder="Email Address" 
                        required
                        className="w-full px-5 py-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/5 transition-all text-xs font-semibold"
                      />
                    </div>
                    <input 
                      type="tel" 
                      value={enquireFormData.phone}
                      onChange={(e) => setEnquireFormData({...enquireFormData, phone: e.target.value})}
                      placeholder="Phone Number (Required)" 
                      required
                      className="w-full px-5 py-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/5 transition-all text-xs font-semibold"
                    />
                    <textarea 
                      value={enquireFormData.message}
                      onChange={(e) => setEnquireFormData({...enquireFormData, message: e.target.value})}
                      placeholder="Required dimensions, voltage, wattage, and operating ambient conditions..." 
                      rows={4}
                      className="w-full px-5 py-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/5 transition-all text-xs resize-none font-semibold"
                    ></textarea>
                    
                    <div className="pt-4">
                      <button 
                        type="submit"
                        disabled={isEnquiring}
                        className="w-full bg-orange-600 hover:bg-orange-500 text-white px-6 py-4.5 rounded-xl font-bold transition-all text-xs uppercase tracking-widest disabled:opacity-75 flex items-center justify-center gap-2 shadow-lg shadow-orange-600/10 cursor-pointer"
                      >
                        {isEnquiring ? 'TRANSMITTING...' : enquireSuccess ? (
                          <><CheckCircle2 className="w-5 h-5 text-white" /> TRANSMITTED!</>
                        ) : 'Transmit Request'}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  );
}
