import React, { useState, useEffect } from 'react';
import { Zap, Activity, RefreshCw, Flame, Info, Sliders, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function OhmsCalculator() {
  const [voltage, setVoltage] = useState<string>('230');
  const [current, setCurrent] = useState<string>('8.7');
  const [resistance, setResistance] = useState<string>('');
  const [power, setPower] = useState<string>('');
  const [error, setError] = useState<string>('');

  // Auto-calculated state outputs for the oscilloscope visualization
  const [calculatedPower, setCalculatedPower] = useState<number>(2000);
  const [calculatedCurrent, setCalculatedCurrent] = useState<number>(8.7);

  const calculate = () => {
    setError('');
    const v = parseFloat(voltage);
    const i = parseFloat(current);
    const r = parseFloat(resistance);
    const p = parseFloat(power);

    let knownCount = 0;
    if (!isNaN(v)) knownCount++;
    if (!isNaN(i)) knownCount++;
    if (!isNaN(r)) knownCount++;
    if (!isNaN(p)) knownCount++;

    if (knownCount < 2) {
      setError('Enter at least two values to compute the remaining parameters.');
      return;
    }

    if (knownCount > 2) {
      setError('Enter exactly two values. Reset or clear fields to start a new calculation.');
      return;
    }

    let calcV = v, calcI = i, calcR = r, calcP = p;

    if (!isNaN(v) && !isNaN(i)) {
      calcR = v / i;
      calcP = v * i;
    } else if (!isNaN(v) && !isNaN(r)) {
      calcI = v / r;
      calcP = (v * v) / r;
    } else if (!isNaN(v) && !isNaN(p)) {
      calcI = p / v;
      calcR = (v * v) / p;
    } else if (!isNaN(i) && !isNaN(r)) {
      calcV = i * r;
      calcP = i * i * r;
    } else if (!isNaN(i) && !isNaN(p)) {
      calcV = p / i;
      calcR = p / (i * i);
    } else if (!isNaN(r) && !isNaN(p)) {
      calcV = Math.sqrt(p * r);
      calcI = Math.sqrt(p / r);
    }

    setVoltage(calcV.toFixed(2));
    setCurrent(calcI.toFixed(2));
    setResistance(calcR.toFixed(2));
    setPower(calcP.toFixed(2));

    setCalculatedPower(calcP);
    setCalculatedCurrent(calcI);
  };

  const clear = () => {
    setVoltage('');
    setCurrent('');
    setResistance('');
    setPower('');
    setError('');
    setCalculatedPower(0);
    setCalculatedCurrent(0);
  };

  // Preset Configurations for fast calculations
  const loadPreset = (v: string, p: string, r: string = '') => {
    setVoltage(v);
    setPower(p);
    setResistance(r);
    setCurrent('');
    setError('');
    
    // Auto-calculate immediately for smooth UX
    setTimeout(() => {
      const volt = parseFloat(v);
      const watt = parseFloat(p);
      if (!isNaN(volt) && !isNaN(watt)) {
        const curr = watt / volt;
        const res = (volt * volt) / watt;
        setCurrent(curr.toFixed(2));
        setResistance(res.toFixed(2));
        setCalculatedPower(watt);
        setCalculatedCurrent(curr);
      }
    }, 50);
  };

  // Generate sine wave path points for the virtual oscilloscope visualizer
  const getSineWavePath = () => {
    const points = [];
    const width = 300;
    const height = 90;
    const midY = height / 2;
    
    const amp = Math.min(2 + (calculatedPower / 250), 38); 
    const freq = Math.min(0.02 + (calculatedCurrent / 120), 0.2); 
    
    for (let x = 0; x <= width; x += 2) {
      const y = midY + Math.sin(x * freq) * amp;
      points.push(`${x},${y}`);
    }
    return `M ${points.join(' L ')}`;
  };

  return (
    <section id="calculator" className="py-32 relative border-t border-zinc-200 bg-zinc-50/40 overflow-hidden">
      
      {/* Scope visual center glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-500/[0.01] via-transparent to-transparent opacity-50 pointer-events-none blur-3xl"></div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-xs font-semibold uppercase tracking-wider text-orange-600 mb-4">
            <Sliders className="w-3.5 h-3.5" /> Engineering Laboratory
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-black uppercase tracking-tight mb-6">
            Ohm's Law Diagnostic Scope
          </h2>
          <p className="text-zinc-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Diagnose electric potential, current flow, and resistance metrics. Input exactly two parameters to inspect the complete thermal circuit signature.
          </p>

          {/* Quick presets selectors */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button 
              onClick={() => loadPreset('230', '2000')}
              className="bg-white hover:bg-zinc-50 hover:border-zinc-300 border border-zinc-200 px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest text-zinc-600 hover:text-zinc-900 transition-all font-mono shadow-sm cursor-pointer"
            >
              ⚡ 230V / 2kW Immersion
            </button>
            <button 
              onClick={() => loadPreset('415', '9000')}
              className="bg-white hover:bg-zinc-50 hover:border-zinc-300 border border-zinc-200 px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest text-zinc-600 hover:text-zinc-900 transition-all font-mono shadow-sm cursor-pointer"
            >
              ⚡ 415V / 9kW Flanged
            </button>
            <button 
              onClick={() => loadPreset('24', '120')}
              className="bg-white hover:bg-zinc-50 hover:border-zinc-300 border border-zinc-200 px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest text-zinc-600 hover:text-zinc-900 transition-all font-mono shadow-sm cursor-pointer"
            >
              ⚡ 24V / 120W Cartridge
            </button>
          </div>
        </div>

        {/* Scope Instrument Panel */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left panel: Dial gauges / Oscilloscope display */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-zinc-200 p-5 sm:p-8 flex flex-col justify-between relative shadow-xl">
            <div className="absolute inset-0 pointer-events-none crt-screen-overlay z-20 rounded-3xl opacity-5" />

            <div className="relative z-10 w-full">
              <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 tracking-widest uppercase border-b border-zinc-200 pb-3 mb-6">
                <span>DIAG_MONITOR // OSC_02</span>
                <span className="flex items-center gap-1 text-orange-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-600 animate-pulse" /> LIVE
                </span>
              </div>

              {/* Dynamic Oscilloscope Waveform Display - Light Grid */}
              <div className="w-full h-28 bg-zinc-50 border border-zinc-200 rounded-xl relative overflow-hidden flex items-center justify-center shadow-inner">
                {/* Graph Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)] bg-[size:1rem_1rem] opacity-60" />
                <div className="absolute left-0 right-0 h-[1px] bg-zinc-200" />
                <div className="absolute top-0 bottom-0 w-[1px] bg-zinc-200" />

                {calculatedPower > 0 ? (
                  <svg className="w-full h-full relative z-10" viewBox="0 0 300 90" preserveAspectRatio="none">
                    <path 
                      d={getSineWavePath()} 
                      fill="none" 
                      stroke="#ea580c" 
                      strokeWidth="2" 
                      className="drop-shadow-[0_2px_4px_rgba(234,88,12,0.15)]"
                    />
                  </svg>
                ) : (
                  <span className="text-[10px] font-mono text-zinc-400 tracking-wider relative z-10">NO_ACTIVE_CURRENT_DETECTED</span>
                )}
              </div>
            </div>

            {/* LED Status Matrix */}
            <div className="relative z-10 mt-6 grid grid-cols-2 gap-4">
              <div className="bg-zinc-50 border border-zinc-200 p-4.5 rounded-2xl flex flex-col justify-center">
                <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">WAVE_AMPLITUDE</span>
                <span className="text-base font-bold font-mono text-zinc-800 mt-1">
                  {calculatedPower > 0 ? `${(calculatedPower / 1000).toFixed(2)} kW` : '0.00 W'}
                </span>
              </div>
              <div className="bg-zinc-50 border border-zinc-200 p-4.5 rounded-2xl flex flex-col justify-center">
                <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">FREQUENCY_RATE</span>
                <span className="text-base font-bold font-mono text-zinc-800 mt-1">
                  {calculatedCurrent > 0 ? `${calculatedCurrent.toFixed(2)} A` : '0.00 A'}
                </span>
              </div>
            </div>

            {/* Circuit Warning Badge */}
            <div className="relative z-10 mt-6 p-4 rounded-xl border border-orange-200 bg-orange-50 flex items-start gap-3">
              <Info className="w-5 h-5 text-orange-650 shrink-0 mt-0.5" />
              <p className="text-[11px] text-zinc-600 leading-relaxed font-mono">
                Verify sheath watt density limits before wiring heavy duty bundles. Excessive heat loading causes element burnout.
              </p>
            </div>

          </div>

          {/* Right panel: Calculator Numeric Inputs */}
          <div className="lg:col-span-7 bg-zinc-50 rounded-3xl border border-zinc-200 p-5 sm:p-10 flex flex-col justify-between shadow-xl relative">
            
            <div className="w-full">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-4.5 rounded-2xl mb-8 text-xs font-semibold text-center flex items-center justify-center gap-2 font-mono">
                  <AlertCircle className="w-4 h-4 text-red-650" />
                  {error}
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                
                {/* Voltage Input */}
                <div className="space-y-2">
                  <label className="inline-flex items-center gap-2.5 text-[10px] font-bold text-zinc-500 uppercase tracking-wider ml-1">
                    <Zap className="w-4 h-4 text-orange-600" /> Voltage (Volts)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={voltage}
                      onChange={(e) => setVoltage(e.target.value)}
                      placeholder="e.g. 230"
                      className="w-full bg-white border border-zinc-200 rounded-xl px-5 py-4 text-lg text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/5 transition-all font-mono"
                    />
                    <span className="absolute right-5 top-1/2 -translate-y-1/2 text-orange-600 font-bold font-mono text-sm">V</span>
                  </div>
                </div>

                {/* Current Input */}
                <div className="space-y-2">
                  <label className="inline-flex items-center gap-2.5 text-[10px] font-bold text-zinc-500 uppercase tracking-wider ml-1">
                    <Activity className="w-4 h-4 text-orange-600" /> Current (Amps)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={current}
                      onChange={(e) => setCurrent(e.target.value)}
                      placeholder="e.g. 8.7"
                      className="w-full bg-white border border-zinc-200 rounded-xl px-5 py-4 text-lg text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/5 transition-all font-mono"
                    />
                    <span className="absolute right-5 top-1/2 -translate-y-1/2 text-orange-600 font-bold font-mono text-sm">A</span>
                  </div>
                </div>

                {/* Resistance Input */}
                <div className="space-y-2">
                  <label className="inline-flex items-center gap-2.5 text-[10px] font-bold text-zinc-500 uppercase tracking-wider ml-1">
                    <RefreshCw className="w-4 h-4 text-orange-600" /> Resistance (Ohms)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={resistance}
                      onChange={(e) => setResistance(e.target.value)}
                      placeholder="e.g. 26.4"
                      className="w-full bg-white border border-zinc-200 rounded-xl px-5 py-4 text-lg text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-orange-500/60 focus:ring-4 focus:ring-orange-500/5 transition-all font-mono"
                    />
                    <span className="absolute right-5 top-1/2 -translate-y-1/2 text-orange-600 font-bold font-mono text-sm">Ω</span>
                  </div>
                </div>

                {/* Power Input */}
                <div className="space-y-2">
                  <label className="inline-flex items-center gap-2.5 text-[10px] font-bold text-zinc-500 uppercase tracking-wider ml-1">
                    <Flame className="w-4 h-4 text-orange-600" /> Power (Watts)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={power}
                      onChange={(e) => setPower(e.target.value)}
                      placeholder="e.g. 2000"
                      className="w-full bg-white border border-zinc-200 rounded-xl px-5 py-4 text-lg text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/5 transition-all font-mono"
                    />
                    <span className="absolute right-5 top-1/2 -translate-y-1/2 text-orange-600 font-bold font-mono text-sm">W</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Instrument Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-zinc-200">
              <button
                onClick={calculate}
                className="bg-orange-600 hover:bg-orange-500 text-white px-8 py-4.5 rounded-xl font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-orange-600/10 flex-1 cursor-pointer"
              >
                Compute Parameters
              </button>
              <button
                onClick={clear}
                className="bg-white hover:bg-zinc-100 text-zinc-700 border border-zinc-200 px-8 py-4.5 rounded-xl font-bold text-xs uppercase tracking-widest transition-all flex-1 cursor-pointer"
              >
                Reset Diagnostic
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
