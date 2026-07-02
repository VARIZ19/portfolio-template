import React from 'react';
import { BentoCard } from './BentoCard';
import { Settings } from 'lucide-react';

export function ProjectsCard({ onNavigate }) {
  return (
    <BentoCard 
      className="bg-gradient-to-br from-[#7c3aed] to-[#4c1d95] border border-[rgba(124,58,237,0.4)] cursor-pointer relative overflow-hidden flex-1 min-h-[200px] flex flex-col justify-between hover:shadow-[0_16px_48px_rgba(124,58,237,0.4)] hover:scale-[1.01] hover:brightness-[1.08] transition-all duration-300"
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      onClick={onNavigate}
    >
      <div className="absolute inset-0 bg-transparent pointer-events-none">
        <div className="absolute top-[-40%] left-[-20%] width-[80%] height-[80%] bg-[radial-gradient(circle,rgba(167,139,250,0.35)_0%,transparent_70%)]" />
      </div>
      
      <Settings className="w-[34px] h-[34px] text-[rgba(255,255,255,0.9)] animate-spin-slow" />
      
      <div className="font-spaceGrotesk text-[1.7rem] font-extrabold text-white tracking-[-0.03em] leading-[1.05] mt-[10px]">
        AUTO<br />FLOW
      </div>
      
      <div className="absolute bottom-4 right-4 text-[1.1rem] text-[rgba(255,255,255,0.35)] leading-[1.3] text-right font-mono">
        自<br />動
      </div>
    </BentoCard>
  );
}
