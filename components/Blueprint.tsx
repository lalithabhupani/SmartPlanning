
import React from 'react';
import { ProjectInputs } from '../types';

interface BlueprintProps {
  inputs: ProjectInputs;
}

const Blueprint: React.FC<BlueprintProps> = ({ inputs }) => {
  const side = Math.sqrt(inputs.area);
  const scale = 220 / Math.max(side, 30);
  const size = side * scale;

  return (
    <div className="flex flex-col items-center bg-slate-900 p-10 rounded-[2.5rem] shadow-2xl border border-slate-800 h-full relative overflow-hidden group">
      {/* Schematic Grid Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '25px 25px' }}></div>
      
      <div className="relative z-10 w-full mb-8">
        <h3 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse"></span>
          Floor Plan Schematic
        </h3>
      </div>
      
      <div className="relative flex-1 flex items-center justify-center w-full min-h-[300px]">
        {/* Layered Floor Effect */}
        {[...Array(Math.min(inputs.floors, 4))].map((_, i) => (
          <div
            key={i}
            className="absolute border-2 transition-all duration-700 ease-out"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              borderColor: i === 0 ? '#6366f1' : '#334155',
              backgroundColor: i === 0 ? 'rgba(99, 102, 241, 0.05)' : 'transparent',
              transform: `translate(${i * 8}px, ${-i * 8}px)`,
              zIndex: 10 - i,
              borderStyle: i === 0 ? 'solid' : 'dashed',
              borderRadius: '4px'
            }}
          >
            {/* Minimal Room Dividers for ground floor */}
            {i === 0 && (
              <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 opacity-20">
                <div className="border-r border-b border-indigo-400"></div>
                <div className="border-b border-indigo-400"></div>
                <div className="border-r border-indigo-400"></div>
                <div></div>
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="mt-10 w-full grid grid-cols-2 gap-4 text-[10px] font-mono text-slate-500">
        <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
          <p className="opacity-50 mb-1 uppercase">Footprint</p>
          <p className="text-indigo-400 font-bold">{inputs.area} sqft</p>
        </div>
        <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
          <p className="opacity-50 mb-1 uppercase">Levels</p>
          <p className="text-indigo-400 font-bold">{inputs.floors}</p>
        </div>
      </div>
    </div>
  );
};

export default Blueprint;
