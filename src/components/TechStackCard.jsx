import React from 'react';
import { BentoCard } from './BentoCard';

export function TechStackCard() {
  const categories = [
    {
      label: 'Automation:',
      items: [
        { name: 'n8n', accent: true },
        { name: 'Puppeteer', accent: true },
        { name: 'Playwright', accent: true },
        { name: 'Selenium', accent: true },
        { name: 'Chrome Extensions' },
        { name: 'Zapier' },
      ],
    },
    {
      label: 'Languages & Scripting:',
      items: [
        { name: 'Python' },
        { name: 'JavaScript' },
        { name: 'TypeScript' },
        { name: 'Bash' },
      ],
    },
    {
      label: 'Backend & APIs:',
      items: [
        { name: 'Nodejs' },
        { name: 'Expressjs' },
        { name: 'REST APIs' },
        { name: 'Webhooks' },
        { name: 'FastAPI' },
      ],
    },
    {
      label: 'Tools & Infra:',
      items: [
        { name: 'Docker' },
        { name: 'Git' },
        { name: 'Postman' },
        { name: 'VS Code' },
        { name: 'Linux' },
      ],
    },
    {
      label: 'Currently Learning:',
      items: [
        { name: 'n8n Advanced', accent: true },
        { name: 'MCP / AI Agents', accent: true },
      ],
    },
  ];

  return (
    <BentoCard drag className="sm:col-start-1 sm:col-end-3 sm:row-start-1 sm:row-end-6 z-[8]" initial={{ opacity: 0, x: -50, scale: 0.97 }}>
      <div className="font-spaceGrotesk text-[2.4rem] font-extrabold text-white tracking-[-0.02em] leading-none mb-1">
        {`{ }`}
      </div>
      <div className="font-spaceGrotesk text-[2.6rem] font-extrabold text-white tracking-[-0.03em] leading-[0.95] mb-[28px]">
        TECH<br />STACK
      </div>

      {categories.map((cat, idx) => (
        <div key={idx} className="mb-[18px]">
          <div className="text-[0.78rem] text-[#aaaaaa] font-medium mb-2">
            {cat.label}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {cat.items.map((item, itemIdx) => (
              <span
                key={itemIdx}
                className={`rounded-full px-3 py-1 text-[0.72rem] font-medium transition-all duration-300 hover:scale-[1.06] ${
                  item.accent
                    ? 'bg-[rgba(249,115,22,0.12)] border border-[rgba(249,115,22,0.3)] text-[#fb923c] hover:bg-[rgba(249,115,22,0.2)] hover:border-[rgba(249,115,22,0.5)]'
                    : 'bg-[rgba(255,255,255,0.07)] border border-[rgba(255,255,255,0.12)] text-[#e0e0e0] hover:bg-[rgba(255,255,255,0.14)] hover:border-[rgba(255,255,255,0.28)]'
                }`}
                style={{
                  animation: 'tagIn 0.4s cubic-bezier(0.16,1,0.3,1) both',
                  animationDelay: `${(idx * cat.items.length + itemIdx) * 0.05}s`
                }}
              >
                {item.name}
              </span>
            ))}
          </div>
        </div>
      ))}
    </BentoCard>
  );
}
