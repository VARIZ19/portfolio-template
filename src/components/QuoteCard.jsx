import React from 'react';

export function QuoteCard() {
  return (
    <div className="bg-[#141414] border border-[#242424] rounded-[18px] min-h-[130px] p-0 overflow-hidden relative mt-3.5 max-w-[320px] w-full">
      <div className="w-full h-40 bg-gradient-to-br from-[#1a0533] via-[#2d1b69] to-[#0f1a40] flex items-center justify-center text-[3rem]">
        ⚡
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.85)] via-[rgba(0,0,0,0.2)] to-transparent rounded-[18px] flex items-end p-3.5">
        <div className="font-mono text-[0.72rem] text-[rgba(255,255,255,0.85)] italic leading-[1.5]">
          "Hard work is worthless for those that don't believe in themselves." — Naruto
        </div>
      </div>
    </div>
  );
}
