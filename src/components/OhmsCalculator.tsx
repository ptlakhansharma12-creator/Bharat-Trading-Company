import React, { useState } from 'react';
import { Calculator, Zap, Activity, RefreshCw, Flame, Info } from 'lucide-react';
import { motion } from 'framer-motion';

export default function OhmsCalculator() {
  const [voltage, setVoltage] = useState<string>('');
  const [current, setCurrent] = useState<string>('');
  const [resistance, setResistance] = useState<string>('');
  const [power, setPower] = useState<string>('');
  const [error, setError] = useState<string>('');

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
      setError('Please enter at least two values to calculate the others.');
      return;
    }

    if (knownCount > 2) {
      setError('Please enter exactly two values. Clear fields to recalculate.');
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
  };

  const clear = () => {
    setVoltage('');
    setCurrent('');
    setResistance('');
    setPower('');
    setError('');
  };

  return (
    <section id="calculator" className="py-32 relative bg-zinc-50 text-zinc-900 border-t border-zinc-200 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-500/10 via-transparent to-transparent opacity-50 pointer-events-none blur-3xl"></div>
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-5 bg-white backdrop-blur-md rounded-2xl mb-8 border border-zinc-200 shadow-xl relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <Calculator className="w-10 h-10 text-orange-500 relative z-10" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6 tracking-wide">Ohm's Law <span className="text-orange-500">Calculator</span></h2>
          <p className="text-zinc-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Calculate Voltage (V), Current (I), Resistance (R), or Power (P). Enter exactly two known values and we'll calculate the rest.
          </p>
        </div>

        <div className="bg-white backdrop-blur-2xl rounded-3xl shadow-xl border border-zinc-200 p-8 md:p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-50/50 to-transparent pointer-events-none"></div>
          
          {error && (
            <div className="bg-red-50 text-red-600 border border-red-200 p-4 rounded-2xl mb-8 text-xs font-medium text-center relative z-10">
              {error}
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-8 mb-10 relative z-10">
            <div className="space-y-3">
              <label className="inline-flex items-center gap-3 text-xs font-semibold text-zinc-500 uppercase tracking-wider relative group cursor-help ml-2">
                <Zap className="w-4 h-4 text-orange-500" /> Voltage (Volts)
                <Info className="w-3.5 h-3.5 text-zinc-400 hover:text-zinc-900 transition-colors" />
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 bg-white border border-zinc-200 text-zinc-700 text-xs font-normal normal-case tracking-normal p-4 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 text-center shadow-2xl">
                  The electrical potential difference, measured in Volts (V).
                </div>
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={voltage}
                  onChange={(e) => setVoltage(e.target.value)}
                  placeholder="e.g. 230"
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-6 py-5 text-xl text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all font-mono"
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-orange-500 font-bold font-mono">V</span>
              </div>
            </div>

            <div className="space-y-3">
              <label className="inline-flex items-center gap-3 text-xs font-semibold text-zinc-500 uppercase tracking-wider relative group cursor-help ml-2">
                <Activity className="w-4 h-4 text-orange-500" /> Current (Amps)
                <Info className="w-3.5 h-3.5 text-zinc-400 hover:text-zinc-900 transition-colors" />
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 bg-white border border-zinc-200 text-zinc-700 text-xs font-normal normal-case tracking-normal p-4 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 text-center shadow-2xl">
                  The rate of flow of electrical charge, measured in Amperes (A).
                </div>
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={current}
                  onChange={(e) => setCurrent(e.target.value)}
                  placeholder="e.g. 10"
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-6 py-5 text-xl text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all font-mono"
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-orange-500 font-bold font-mono">A</span>
              </div>
            </div>

            <div className="space-y-3">
              <label className="inline-flex items-center gap-3 text-xs font-semibold text-zinc-500 uppercase tracking-wider relative group cursor-help ml-2">
                <RefreshCw className="w-4 h-4 text-orange-500" /> Resistance (Ohms)
                <Info className="w-3.5 h-3.5 text-zinc-400 hover:text-zinc-900 transition-colors" />
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 bg-white border border-zinc-200 text-zinc-700 text-xs font-normal normal-case tracking-normal p-4 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 text-center shadow-2xl">
                  The opposition to current flow, measured in Ohms (Ω).
                </div>
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={resistance}
                  onChange={(e) => setResistance(e.target.value)}
                  placeholder="e.g. 23"
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-6 py-5 text-xl text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all font-mono"
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-orange-500 font-bold font-mono">Ω</span>
              </div>
            </div>

            <div className="space-y-3">
              <label className="inline-flex items-center gap-3 text-xs font-semibold text-zinc-500 uppercase tracking-wider relative group cursor-help ml-2">
                <Flame className="w-4 h-4 text-orange-500" /> Power (Watts)
                <Info className="w-3.5 h-3.5 text-zinc-400 hover:text-zinc-900 transition-colors" />
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 bg-white border border-zinc-200 text-zinc-700 text-xs font-normal normal-case tracking-normal p-4 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 text-center shadow-2xl">
                  The rate of electrical energy transfer, measured in Watts (W).
                </div>
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={power}
                  onChange={(e) => setPower(e.target.value)}
                  placeholder="e.g. 2300"
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-6 py-5 text-xl text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all font-mono"
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-orange-500 font-bold font-mono">W</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-5 justify-center relative z-10 pt-4 border-t border-zinc-200">
            <button
              onClick={calculate}
              className="bg-orange-600 hover:bg-orange-700 text-white px-10 py-5 rounded-2xl font-semibold text-sm uppercase transition-all shadow-lg hover:shadow-orange-600/20 flex-1 sm:flex-none"
            >
              Calculate
            </button>
            <button
              onClick={clear}
              className="bg-zinc-100 hover:bg-zinc-200 text-zinc-900 border border-zinc-300 px-10 py-5 rounded-2xl font-semibold text-sm uppercase transition-all flex-1 sm:flex-none"
            >
              Reset Calculator
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
