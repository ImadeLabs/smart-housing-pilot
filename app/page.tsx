"use client";
import React, { useState, useEffect } from 'react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Building2, Zap, Clock, ShieldCheck, BarChart3, Globe, Hammer, Leaf, Search, Info } from 'lucide-react';

// 1. Define the Data Contract for TypeScript
interface ChartData {
  unit: string;
  traditional: number;
  modular: number;
}

export default function SmartHousingDashboard() {
  // 2. STATE MANAGEMENT with explicit types
  const [prefabRatio, setPrefabRatio] = useState<number>(85); 
  const [aiVerification, setAiVerification] = useState<boolean>(true);
  const [performanceData, setPerformanceData] = useState<ChartData[]>([]);
  
  // 3. DYNAMIC LOGIC
  const buildDays = (365 - (prefabRatio * 2.8)).toFixed(0);
  const precisionError = aiVerification 
    ? (0.8 + (100 - prefabRatio) * 0.02).toFixed(1) 
    : (4.5 + (100 - prefabRatio) * 0.05).toFixed(1);
  const treesSaved = Math.floor(prefabRatio * 1.4);
  const houseStatus = prefabRatio > 80 ? "Perfect Fit" : prefabRatio > 50 ? "Stable" : "High Risk";
  const statusColor = prefabRatio > 80 ? "text-emerald-500" : prefabRatio > 50 ? "text-amber-500" : "text-rose-500";

  useEffect(() => {
    // Simulated Engineering Dataset
    const data: ChartData[] = [
      { unit: 'A1', traditional: 45, modular: Math.floor(45 * (1 - prefabRatio/100) + 5) },
      { unit: 'A2', traditional: 48, modular: Math.floor(48 * (1 - prefabRatio/100) + 4) },
      { unit: 'A3', traditional: 42, modular: Math.floor(42 * (1 - prefabRatio/100) + 6) },
      { unit: 'A4', traditional: 50, modular: Math.floor(50 * (1 - prefabRatio/100) + 4) },
      { unit: 'A5', traditional: 44, modular: Math.floor(44 * (1 - prefabRatio/100) + 7) },
    ];
    setPerformanceData(data);
  }, [prefabRatio]);

  return (
    <main className="min-h-screen bg-[#F4F7FA] text-slate-900 p-4 md:p-10 font-sans">
      
      {/* HEADER SECTION */}
      <div className="max-w-7xl mx-auto mb-8 flex flex-col md:flex-row justify-between items-center bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-200">
        <div className="flex items-center gap-4">
          <div className="bg-blue-600 p-3 rounded-2xl text-white shadow-lg shadow-blue-200">
            <Building2 size={28} />
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tighter uppercase italic text-slate-800">
              HAFF <span className="text-blue-600">Digital Twin</span>
            </h1>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Smart Social Housing Optimizer</p>
          </div>
        </div>
        
        <div className="flex gap-3 mt-4 md:mt-0">
          <div className="flex items-center gap-2 px-5 py-2.5 bg-slate-50 rounded-full border border-slate-100">
            <Globe size={14} className="text-blue-500" />
            <span className="text-[10px] font-black text-slate-600 uppercase">RMIT STEM PILOT</span>
          </div>
          <div className="flex items-center gap-2 px-5 py-2.5 bg-emerald-50 rounded-full border border-emerald-100">
            <ShieldCheck size={14} className="text-emerald-600" />
            <span className="text-[10px] font-black text-emerald-700 uppercase">AI-QA ACTIVE</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* SIDEBAR CONTROLS */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white p-8 rounded-[3rem] shadow-xl shadow-blue-900/5 border border-white">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-10 flex items-center gap-2">
              <Zap size={14} className="text-blue-500" /> Control Center
            </h3>
            
            <div className="space-y-12">
              <div>
                <div className="flex justify-between mb-4 items-end">
                  <span className="text-xs font-bold text-slate-500 uppercase">Prefab Ratio</span>
                  <span className="text-2xl font-black text-blue-600 leading-none">{prefabRatio}%</span>
                </div>
                <input 
                  type="range" min="10" max="98" value={prefabRatio} 
                  onChange={(e) => setPrefabRatio(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <p className="text-[10px] text-slate-400 mt-3 italic font-medium">How much is built in the factory?</p>
              </div>

              <div className="pt-6 border-t border-slate-50">
                <button 
                  onClick={() => setAiVerification(!aiVerification)}
                  className={`w-full py-4 rounded-3xl text-xs font-black transition-all flex items-center justify-center gap-2 ${aiVerification ? 'bg-slate-900 text-white shadow-xl' : 'bg-white text-slate-400 border border-slate-200 hover:border-blue-400'}`}
                >
                  {aiVerification ? <><ShieldCheck size={16} /> AI-VERIFICATION: ON</> : "MANUAL INSPECTION"}
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[3rem] border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <Search className="text-blue-500" size={18} />
              <h4 className="text-xs font-black uppercase tracking-widest">AI Scanner</h4>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400 font-bold uppercase">Status</span>
                <span className={`font-black uppercase tracking-tighter ${statusColor}`}>{houseStatus}</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div 
                   className={`h-full transition-all duration-500 ${prefabRatio > 80 ? 'bg-emerald-500' : prefabRatio > 50 ? 'bg-amber-500' : 'bg-rose-500'}`} 
                   style={{ width: `${prefabRatio}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* ANALYTICS GRID */}
        <div className="lg:col-span-9 space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-200/50 group hover:border-blue-500 transition-colors">
              <Clock className="text-blue-500 mb-6" size={24} />
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Building Time</p>
              <h2 className="text-4xl font-black text-slate-900 italic tracking-tighter">{buildDays}<span className="text-sm ml-1 font-normal opacity-30 uppercase tracking-normal">Days</span></h2>
            </div>

            <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-200/50 group hover:border-blue-500 transition-colors">
              <Zap className="text-orange-500 mb-6" size={24} />
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Laser Precision</p>
              <h2 className="text-4xl font-black text-slate-900 italic tracking-tighter">{precisionError}<span className="text-sm ml-1 font-normal opacity-30 uppercase tracking-normal">mm</span></h2>
            </div>

            <div className="bg-emerald-600 p-8 rounded-[3rem] shadow-xl shadow-emerald-900/10 text-white relative overflow-hidden">
              <Leaf className="absolute -right-6 -top-6 text-emerald-400 opacity-20" size={120} />
              <p className="text-emerald-200 text-[10px] font-black uppercase tracking-widest mb-1">Planetary Impact</p>
              <h2 className="text-4xl font-black italic tracking-tighter">{treesSaved}<span className="text-sm ml-1 font-normal opacity-60 uppercase tracking-normal">Trees</span></h2>
              <p className="text-[10px] font-bold mt-2 text-emerald-100 italic">Saved via Circular Materials</p>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3.5rem] shadow-xl shadow-slate-200/40 border border-white">
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center gap-2">
                <BarChart3 className="text-blue-600" size={20} />
                <h3 className="font-black text-lg tracking-tighter uppercase italic text-slate-800">Unit Construction Efficiency</h3>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <div className="h-3 w-3 rounded-full bg-blue-600" /> Modular
                </div>
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <div className="h-3 w-3 rounded-full bg-slate-100 border border-slate-200" /> Traditional
                </div>
              </div>
            </div>
            
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                  <XAxis dataKey="unit" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 11, fontWeight: 'bold'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 11, fontWeight: 'bold'}} />
                  <Tooltip 
                    cursor={{fill: '#F8FAFC'}}
                    contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)', padding: '20px'}}
                  />
                  <Bar dataKey="modular" fill="#2563EB" radius={[10, 10, 0, 0]} barSize={40} />
                  <Bar dataKey="traditional" fill="#F1F5F9" radius={[10, 10, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-slate-900 p-8 rounded-[3rem] flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Info className="text-blue-400" size={24} />
              <div className="text-slate-400 text-xs font-medium max-w-md leading-relaxed">
                <strong className="text-white uppercase tracking-wider block mb-1 text-[10px]">Methodology Note:</strong>
                Simulation based on integrated AI-QA verification workflows to address Australia&apos;s social housing shortfall.
              </div>
            </div>
            <button className="px-8 py-3 bg-white text-slate-900 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all">
              Download Framework PDF
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}