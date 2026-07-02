import React, { useState, useEffect } from 'react';
import { BentoCard } from './BentoCard';

const words = ['Workflows', 'Bots', 'Extensions', 'Pipelines', 'Scripts', 'Tools'];

export function HeroCard() {
  const [wordIdx, setWordIdx] = useState(0);
  const [wordState, setWordState] = useState('word-entering'); // 'word-entering' or 'word-leaving'
  const [time, setTime] = useState('');

  // Clock Effect (IST)
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = now.toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        month: '2-digit',
        day: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      setTime('IST ' + formatted);
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  // Word Cycle Effect
  useEffect(() => {
    const interval = setInterval(() => {
      setWordState('word-leaving');
      setTimeout(() => {
        setWordIdx((prev) => (prev + 1) % words.length);
        setWordState('word-entering');
      }, 300);
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  return (
    <BentoCard className="min-h-[260px] flex flex-col justify-between" initial={{ opacity: 0, y: 20, scale: 0.97 }}>
      <div className="flex items-center gap-3.5 relative w-full">
        <div className="w-[56px] h-[56px] rounded-full bg-gradient-to-br from-[#7c3aed] to-[#4c1d95] border-2 border-[rgba(124,58,237,0.4)] flex items-center justify-center text-[1.4rem] shrink-0 overflow-hidden">
          <img
            src="/pfp.jpg"
            alt="Variz"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
          <span className="text-white">⚡</span>
        </div>
        <div className="flex-1">
          <div className="font-spaceGrotesk text-[1.35rem] font-bold text-white tracking-[-0.02em]">
            Variz.
          </div>
          <div className="font-mono text-[0.75rem] text-[#555555]">
            @variz_automates
          </div>
        </div>
        <span className="absolute top-0 right-0 text-[1.1rem] text-[#555555] font-mono select-none">
          自動
        </span>
      </div>

      <div className="text-[1.05rem] font-semibold text-white my-[18px] flex items-center gap-1.5 min-h-[1.6em]">
        <span>I build&nbsp;</span>
        <span className="inline-block relative overflow-hidden h-[1.4em] vertical-align-bottom">
          <span
            className={`relative inline-block ${
              wordState === 'word-entering' ? 'animate-wordIn' : 'animate-wordOut'
            }`}
            style={{
              animation: wordState === 'word-entering' 
                ? 'wordIn 0.35s cubic-bezier(0.16,1,0.3,1) forwards' 
                : 'wordOut 0.3s ease-in forwards'
            }}
          >
            {words[wordIdx]}
            <span className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-[#f97316] rounded-[2px]" />
          </span>
        </span>
        <span>&nbsp;.</span>
      </div>

      <p className="text-[0.9rem] text-[#aaaaaa] leading-[1.65] mb-4">
        Hello, I'm <strong className="text-white">Variz</strong>! A 21 year old Automation Engineer based in Chandigarh, India. CSE 3rd Year @ Chandigarh University — building bots, workflows & Chrome extensions that make things run themselves.
      </p>

      <div className="flex items-end justify-between mt-auto pt-3.5 border-t border-[rgba(255,255,255,0.06)]">
        <div className="font-mono text-[0.68rem] text-[#555555] italic leading-[1.5] max-w-[200px]">
          "Why do programmers prefer dark mode?<br />Because light attracts bugs."
        </div>
        <div className="text-right">
          <div className="flex items-center justify-end gap-1.5 text-[0.75rem] text-[#22c55e] mb-[3px]">
            <span className="w-[7px] h-[7px] rounded-full bg-[#22c55e] animate-ping duration-1000" />
            Open to freelance
          </div>
          <div className="font-mono text-[0.65rem] text-[#555555]">
            {time}
          </div>
        </div>
      </div>
    </BentoCard>
  );
}
