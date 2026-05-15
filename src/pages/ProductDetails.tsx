import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowLeft, CheckCircle2, ShieldCheck, Zap, Factory, FileText, X, Share2, Thermometer, Info, MessageCircle, Settings } from 'lucide-react';
import { PRODUCTS, COMPANY_DETAILS } from '../constants';

const ReadingProgress = () => {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-orange-600 origin-left z-[100]"
      style={{ scaleX: scrollYProgress }}
    />
  );
};

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => p.id === id);
  
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  
  const [isCopied, setIsCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  
  const [isEnquireModalOpen, setIsEnquireModalOpen] = useState(false);
  const [enquireFormData, setEnquireFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [isEnquiring, setIsEnquiring] = useState(false);
  const [enquireSuccess, setEnquireSuccess] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) {
      document.title = `${product.name} | Technical Datasheet | ${COMPANY_DETAILS.name}`;
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-50">
        <h2 className="text-3xl font-bold text-black mb-4">Product Not Found</h2>
        <button onClick={() => navigate('/')} className="text-black hover:underline flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Home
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
          title: `${product.name} | ${COMPANY_DETAILS.name}`,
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

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-zinc-50 pt-24 pb-32 selection:bg-orange-500/30"
    >
      <ReadingProgress />
      
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Breadcrumb & Navigation */}
        <div className="mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 pb-6">
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center gap-2 text-zinc-500 hover:text-orange-600 font-medium transition-colors w-fit group"
          >
            <div className="bg-white border border-zinc-200 rounded-full p-2 group-hover:border-orange-200 group-hover:bg-orange-50 transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </div>
            Back to Catalog
          </button>
          
          <div className="flex items-center gap-2 text-sm text-zinc-500 font-medium">
            <span className="text-zinc-400">Products</span>
            <ChevronRight className="w-4 h-4 text-zinc-300" />
            <span className="text-zinc-400">{product.category}</span>
            <ChevronRight className="w-4 h-4 text-zinc-300" />
            <span className="text-zinc-900">{product.name}</span>
          </div>
        </div>

        {/* Hero Section (Split Layout) */}
        <div className="grid lg:grid-cols-2 gap-16 mb-24">
          
          {/* Left: Image Gallery */}
          <div className="space-y-6">
            <div 
              className={`relative rounded-[2rem] overflow-hidden bg-white border border-zinc-200 aspect-square md:aspect-[4/3] lg:aspect-square group cursor-zoom-in shadow-sm transition-all duration-300 ${isZoomed ? 'ring-4 ring-orange-500/20' : 'hover:shadow-lg'}`}
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
            >
              <AnimatePresence mode="popLayout" custom={direction}>
                <motion.img
                  key={activeImageIndex}
                  src={images[activeImageIndex]}
                  alt={`${product.name} view ${activeImageIndex + 1}`}
                  className="absolute inset-0 w-full h-full object-cover origin-top-left"
                  style={{
                    transform: isZoomed ? `scale(2) translate(-${mousePosition.x / 2}%, -${mousePosition.y / 2}%)` : 'scale(1) translate(0%, 0%)',
                    transition: isZoomed ? 'none' : 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                  initial={{ opacity: 0, x: direction * 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -50 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>

              {/* Gallery Controls */}
              {images.length > 1 && !isZoomed && (
                <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button onClick={(e) => { e.stopPropagation(); handlePrev(); }} className="pointer-events-auto bg-white/90 backdrop-blur-md p-3 rounded-full shadow-lg hover:bg-orange-50 hover:text-orange-600 transition-all text-zinc-900 border border-zinc-200">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); handleNext(); }} className="pointer-events-auto bg-white/90 backdrop-blur-md p-3 rounded-full shadow-lg hover:bg-orange-50 hover:text-orange-600 transition-all text-zinc-900 border border-zinc-200">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide snap-x">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setDirection(idx > activeImageIndex ? 1 : -1);
                      setActiveImageIndex(idx);
                    }}
                    className={`relative shrink-0 w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all snap-start ${
                      activeImageIndex === idx ? 'border-orange-600 shadow-md ring-2 ring-orange-600/20' : 'border-zinc-200 opacity-60 hover:opacity-100 hover:border-zinc-300'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Summary & CTAs */}
          <div className="flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 text-orange-700 font-semibold text-xs tracking-wider uppercase mb-6 w-fit border border-orange-200">
              <ShieldCheck className="w-4 h-4" /> Industrial Grade
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-900 mb-6 tracking-tight leading-tight">
              {product.name}
            </h1>
            
            <p className="text-xl text-zinc-600 mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Quick Specs Highlight */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {product.features?.slice(0, 4).map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-zinc-200 shadow-sm">
                  <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
                  <span className="font-semibold text-zinc-800 text-sm">{feature}</span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => setIsEnquireModalOpen(true)}
                className="flex-1 bg-orange-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-orange-700 transition-all shadow-xl shadow-orange-600/20 flex items-center justify-center gap-2 group"
              >
                Request Quote
                <ArrowLeft className="w-5 h-5 rotate-135 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
              
              <button 
                onClick={handleDownloadDatasheet}
                className="flex-1 bg-white text-zinc-900 border border-zinc-200 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-zinc-50 hover:border-zinc-300 transition-all shadow-sm flex items-center justify-center gap-2 group"
              >
                <FileText className="w-5 h-5 text-zinc-400 group-hover:text-zinc-900 transition-colors" />
                Datasheet
              </button>

              <button 
                onClick={handleWhatsApp}
                className="bg-[#25D366] text-white p-4 rounded-2xl hover:bg-[#20bd5a] transition-all shadow-xl shadow-[#25D366]/20 shrink-0 flex items-center justify-center group relative"
                title="Chat on WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </button>

              <button 
                onClick={handleShare}
                className="bg-white text-zinc-900 border border-zinc-200 p-4 rounded-2xl hover:bg-zinc-50 transition-all shadow-sm shrink-0 flex items-center justify-center group relative"
                title="Share Product"
              >
                <Share2 className="w-5 h-5 text-zinc-400 group-hover:text-zinc-900 transition-colors" />
                <AnimatePresence>
                  {isCopied && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="absolute -top-12 left-1/2 -translate-x-1/2 bg-zinc-900 text-white text-xs py-1.5 px-3 rounded-lg font-medium whitespace-nowrap"
                    >
                      Link Copied!
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>

        {/* Long Description */}
        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-zinc-200 shadow-sm mb-16">
          <h3 className="text-2xl font-bold text-zinc-900 mb-6 flex items-center gap-3">
            <Info className="w-6 h-6 text-orange-600" />
            Product Overview
          </h3>
          <p className="text-zinc-600 text-lg leading-relaxed max-w-4xl">
            {product.longDescription}
          </p>
        </div>

        {/* Bento Grid: Specs & Applications */}
        <div className="grid lg:grid-cols-3 gap-8 mb-24">
          
          {/* Technical Specifications Table (Spans 2 columns) */}
          <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-zinc-200 overflow-hidden shadow-sm">
            <div className="p-8 border-b border-zinc-200 bg-zinc-50/50 flex items-center gap-3">
              <Thermometer className="w-6 h-6 text-orange-600" />
              <h3 className="text-2xl font-bold text-zinc-900">Technical Specifications</h3>
            </div>
            <div className="p-0">
              <table className="w-full text-left border-collapse">
                <tbody>
                  {product.specifications?.map((spec, idx) => (
                    <tr key={idx} className="group border-b border-zinc-100 last:border-0 hover:bg-orange-50/30 transition-colors">
                      <td className="py-5 px-8 text-sm font-semibold text-zinc-500 uppercase tracking-wider w-1/3 align-top group-hover:text-orange-700 transition-colors">
                        {spec.label}
                      </td>
                      <td className="py-5 px-8 text-base font-medium text-zinc-900 font-mono tracking-tight group-hover:text-black transition-colors">
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Applications Tag Cloud */}
          {product.applications && (
            <div className="bg-zinc-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/20 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
              
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 relative z-10">
                <Factory className="w-6 h-6 text-orange-500" />
                Industrial Applications
              </h3>
              
              <div className="flex flex-wrap gap-3 relative z-10">
                {product.applications.map((app, idx) => (
                  <div key={idx} className="px-4 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 text-sm font-medium hover:bg-white/20 hover:border-white/20 transition-colors">
                    {app}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Extended Product Information Bento Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-24">
          
          {/* Quality Assurance Card */}
          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 border border-zinc-200 shadow-sm hover:shadow-md transition-shadow group">
            <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              <ShieldCheck className="w-7 h-7 text-orange-600" />
            </div>
            <h3 className="text-2xl font-bold text-zinc-900 mb-4">Quality & Testing Protocol</h3>
            <p className="text-zinc-600 leading-relaxed mb-6">
              Every {product.name.toLowerCase()} undergoes rigorous industrial testing before dispatch to ensure maximum safety and operational efficiency under high thermal loads.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-zinc-700">High-Voltage Insulation Testing (HV Test)</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-zinc-700">Dielectric Strength Verification</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-zinc-700">Leakage Current Analysis at Operating Temp</span>
              </li>
            </ul>
          </div>

          {/* Installation & Maintenance Card */}
          <div className="bg-zinc-900 rounded-[2.5rem] p-8 md:p-12 shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/10 blur-[60px] rounded-full pointer-events-none group-hover:bg-orange-600/20 transition-colors duration-700"></div>
            <div className="relative z-10">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm group-hover:scale-110 transition-transform duration-500">
                <Settings className="w-7 h-7 text-orange-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Installation & Maintenance</h3>
              <p className="text-zinc-400 leading-relaxed mb-6">
                To maximize the lifespan of your {product.category.toLowerCase()}, follow these critical industrial maintenance guidelines.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0 mt-2"></div>
                  <span className="text-sm font-medium text-zinc-300">Ensure proper grounding of the terminal housing before operation.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0 mt-2"></div>
                  <span className="text-sm font-medium text-zinc-300">Regularly clean the sheath to prevent carbon buildup and premature failure.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0 mt-2"></div>
                  <span className="text-sm font-medium text-zinc-300">Verify voltage matches the stamped specification to prevent element burnout.</span>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="pt-24 border-t border-zinc-200">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-12 text-center">Related Products</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {relatedProducts.map((related, idx) => (
                <Link 
                  key={related.id}
                  to={`/product/${related.id}`}
                  className="group bg-white rounded-[2rem] overflow-hidden border border-zinc-200 hover:border-orange-300 hover:shadow-xl transition-all duration-300"
                >
                  <div className="h-64 overflow-hidden relative">
                    <img 
                      src={related.image} 
                      alt={related.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-zinc-900 px-3 py-1 rounded-full text-xs font-semibold">
                      {related.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-zinc-900 mb-2 group-hover:text-orange-600 transition-colors">{related.name}</h3>
                    <p className="text-zinc-500 text-sm line-clamp-2">{related.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Enquire Modal */}
        <AnimatePresence>
          {isEnquireModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm"
                onClick={() => setIsEnquireModalOpen(false)}
              />
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                className="relative bg-white rounded-[2rem] shadow-2xl w-full max-w-lg overflow-hidden border border-zinc-200"
              >
                <div className="p-6 border-b border-zinc-100 flex justify-between items-center bg-zinc-50/50">
                  <h3 className="text-xl font-bold text-zinc-900">Request Quotation</h3>
                  <button 
                    onClick={() => setIsEnquireModalOpen(false)}
                    className="p-2 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="p-6 sm:p-8">
                  <div className="mb-8 p-4 bg-orange-50 border border-orange-100 rounded-2xl">
                    <p className="text-xs text-orange-600 font-bold uppercase tracking-wider mb-1">Target Product</p>
                    <p className="text-lg font-bold text-zinc-900">{product.name}</p>
                  </div>
                  
                  <form onSubmit={handleEnquireSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input 
                        type="text" 
                        name="name"
                        value={enquireFormData.name}
                        onChange={(e) => setEnquireFormData({...enquireFormData, name: e.target.value})}
                        placeholder="Full Name" 
                        required
                        className="w-full px-5 py-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium"
                      />
                      <input 
                        type="email" 
                        name="email"
                        value={enquireFormData.email}
                        onChange={(e) => setEnquireFormData({...enquireFormData, email: e.target.value})}
                        placeholder="Email Address" 
                        required
                        className="w-full px-5 py-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium"
                      />
                    </div>
                    <input 
                      type="tel" 
                      name="phone"
                      value={enquireFormData.phone}
                      onChange={(e) => setEnquireFormData({...enquireFormData, phone: e.target.value})}
                      placeholder="Phone Number (Optional)" 
                      className="w-full px-5 py-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium"
                    />
                    <textarea 
                      name="message"
                      value={enquireFormData.message}
                      onChange={(e) => setEnquireFormData({...enquireFormData, message: e.target.value})}
                      placeholder="Specify required dimensions, voltage, wattage, and operating temperature..." 
                      rows={4}
                      className="w-full px-5 py-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all resize-none font-medium"
                    ></textarea>
                    
                    <div className="pt-4">
                      <button 
                        type="submit"
                        disabled={isEnquiring}
                        className="w-full bg-orange-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-orange-700 transition-colors shadow-lg shadow-orange-600/20 text-sm uppercase tracking-wider disabled:opacity-70 flex items-center justify-center gap-2"
                      >
                        {isEnquiring ? 'Submitting...' : enquireSuccess ? (
                          <><CheckCircle2 className="w-5 h-5" /> Received!</>
                        ) : 'Submit Request'}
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
