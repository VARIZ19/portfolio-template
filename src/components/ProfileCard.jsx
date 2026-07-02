import React from 'react';
import { BentoCard } from './BentoCard';
import { Moon, Sun } from 'lucide-react';

export function ProfileCard() {
  const [theme, setTheme] = React.useState('dark');

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <BentoCard drag className="sm:col-start-3 sm:col-end-7 sm:row-start-1 sm:row-end-3" initial={{ opacity: 0, y: -50 }}>
      <div className="flex flex-col overflow-hidden size-full relative z-10 p-5 items-start justify-start gap-8 max-sm:h-[275px] max-sm:gap-4 dark:text-dark-4 text-white border border-dark-3 dark:border-0 rounded-xl dark:bg-[#FDFDFD]">
        <div className="w-full flex justify-between items-start">
          <div className="flex gap-3">
            <img 
              alt="profile" 
              loading="lazy" 
              className="size-16 rounded-3xl opacity-90 dark:opacity-100 object-cover" 
              src="/pfp.jpg"
            />
            <div>
              <p className="font-bold text-lg">Varij Singh</p>
              <p className="text-md font-mono dark:text-black/70 text-zinc-400/80">@VARIZ19</p>
            </div>
          </div>
          <button onClick={toggleTheme} className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors h-9 w-9 rounded-full !border-none bg-transparent hover:bg-zinc-800 dark:hover:bg-zinc-200">
            {theme === 'dark' ? <Sun className="w-5 h-5 text-zinc-500" /> : <Moon className="w-5 h-5 text-white" />}
          </button>
        </div>
        <div className="flex flex-col gap-1 overflow-hidden w-full">
          <div className="font-bold w-full flex items-center justify-start gap-1">
            <p className="inline text-lg">Automation Engineer</p>
          </div>
          <div className="w-full">
            <p className="text-sm">n8n workflows, AI automation & Chrome extensions.</p>
          </div>
        </div>
        <div className="absolute bottom-5 right-5">
          <div className="font-mono flex justify-end items-center gap-1 text-sm text-zinc-400 dark:text-black/70">
            <div className="size-1.5 rounded-full bg-green-500"></div>
            <p className="text-xs">Available for work</p>
          </div>
        </div>
        <div className="absolute bottom-5 left-5 max-sm:hidden">
          <p className="text-xs font-mono dark:text-black/70 text-zinc-400/70">“How do I center <br/> a div again??”</p>
        </div>
      </div>
    </BentoCard>
  );
}
