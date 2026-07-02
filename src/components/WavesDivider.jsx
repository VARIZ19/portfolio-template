import React from 'react';

export function WavesDivider() {
  return (
    <div className="w-full h-8 overflow-hidden my-1 mt-4">
      <svg 
        viewBox="0 0 1440 32" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        preserveAspectRatio="none"
        className="w-[200%] h-full animate-waveScroll"
      >
        <path 
          d="M0 16 C 180 0, 360 32, 540 16 S 900 0, 1080 16 S 1260 32, 1440 16 S 1620 0, 1800 16 S 1980 32, 2160 16 S 2340 0, 2520 16" 
          stroke="rgba(255,255,255,0.07)" 
          strokeWidth="1.5" 
          fill="none"
        />
      </svg>
    </div>
  );
}
