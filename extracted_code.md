# Extracted Production Code - Bento Grid Portfolio

Here is the exact code, styling configurations, and component logic extracted from the portfolio template.

---

## 1. Tailwind & CSS Configuration

### `tailwind.config.js`
This configuration adds support for custom dark colors, custom fonts, slow rotation, and ripple keyframe animations.

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          1: '#111111',
          2: '#1a1a1a',
          3: '#222222',
          4: '#888888',
          5: '#333333'
        },
      },
      fontFamily: {
        spaceGrotesk: ['Space Grotesk', 'sans-serif'],
        mono: ['monospace'],
        glancyr: ['Glancyr', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'ripple': 'ripple 2s linear infinite',
      },
      keyframes: {
        ripple: {
          '0%': { transform: 'translate(-50%, -50%) scale(1)' },
          '100%': { transform: 'translate(-50%, -50%) scale(1.5)', opacity: '0' },
        }
      }
    },
  },
  plugins: [],
}
```

### `src/index.css`
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-dark-1 text-white antialiased font-spaceGrotesk;
  }
}

/* Custom Scrollbar Hiding */
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
```

---

## 2. Layout Elements

### `src/components/BentoGrid.jsx`
```jsx
import React from 'react';
import { twMerge } from 'tailwind-merge';
import clsx from 'clsx';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function BentoGrid({ className, children }) {
  return (
    <div
      className={cn(
        "grid gap-3 grid-cols-1 sm:grid-cols-8 sm:grid-rows-5 p-5 max-sm:p-4 sm:h-[770px] relative w-full max-sm:gap-3 max-sm:min-h-screen",
        className
      )}
    >
      {children}
    </div>
  );
}
```

### `src/components/BentoCard.jsx`
```jsx
import React from 'react';
import { motion } from 'framer-motion';
import { cn } from './BentoGrid';

export function BentoCard({ className, children, drag = false, initial = { opacity: 0, y: 50 }, animate = { opacity: 1, y: 0 }, ...props }) {
  return (
    <motion.div
      drag={drag}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.2}
      className={cn(
        "relative flex w-full rounded-xl border dark:border-dark-5 border-dark-3 transform-gpu bg-dark-1 [box-shadow:0_0px_60px_-20px_#ffffff1f_inset] dark:[box-shadow:3px_3px_40px_5px_#c6c6c635_inset] z-10 max-sm:h-max dark:p-1 p-0.5 !border-dark-3/70 dark:!border-0 dark:bg-white/30 group",
        drag ? "cursor-grab active:cursor-grabbing" : "",
        className
      )}
      initial={initial}
      animate={animate}
      transition={{ duration: 0.5 }}
      {...props}
    >
      <div className="w-full h-full relative">
        {children}
        <div className="pointer-events-none h-0 absolute bottom-0 flex w-full translate-y-10 transform-gpu flex-row items-center p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"></div>
        <div className="pointer-events-none h-0 absolute inset-0 transform-gpu transition-all duration-300 group-hover:bg-neutral-800/10 rounded-xl"></div>
      </div>
    </motion.div>
  );
}
```

---

## 3. Background Grid & Shaders

### `src/components/Background.jsx`
```jsx
import React from 'react';

export function Background() {
  return (
    <>
      {/* Light Theme Background Assets (Clouds and Grids) */}
      <div className="absolute inset-0 size-full overflow-hidden dark:hidden -z-10">
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 sm:fill-zinc-600/30 sm:stroke-dark-1/40 stroke-black/10 dark:sm:stroke-zinc-300 dark:stroke-zinc-300 [mask-image:radial-gradient(800px_circle_at_center,white,transparent)] w-full inset-x-0 inset-y-[-0%] h-[105%] max-sm:h-[90%] skew-y-12">
          <defs>
            <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse" x="-1" y="-1">
              <path d="M.5 40V.5H40" fill="none" strokeDasharray="10"></path>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)"></rect>
        </svg>
      </div>

      {/* Dark/Light Ellipse Blur Shaders */}
      <div className="h-[180dvh] lg:h-[100dvh] p-4 max-w-[1920px] mx-auto w-full items-center justify-center overflow-hidden absolute top-0 inset-0 size-full -z-10 hidden dark:flex">
        {/* Soft Radial Center Glow */}
        <div 
          className="absolute opacity-100 top-1/2 left-[54%] -translate-x-1/2 -translate-y-1/2 z-30 w-full max-w-[1000px] h-[110px] lg:h-[700px] dark:bg-white/95" 
          style={{
            borderRadius: "100%",
            mixBlendMode: "plus-lighter",
            filter: "blur(180px)"
          }}
        />
      </div>
    </>
  );
}
```

---

## 4. Main Page Components

### `src/components/ProfileCard.jsx`
```jsx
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
            <div className="size-16 rounded-3xl bg-zinc-800 dark:bg-zinc-200 flex items-center justify-center text-xl font-bold dark:text-black">
              V
            </div>
            <div>
              <p className="font-bold text-lg">Variz.</p>
              <p className="text-md font-mono dark:text-black/70 text-zinc-400/80">@varizsingh</p>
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
            <p className="text-sm">Hello, I'm Varij! I build n8n workflows, AI automation & Chrome extensions.</p>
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
```

### `src/components/TechStackCard.jsx`
```jsx
import React from 'react';
import { BentoCard } from './BentoCard';

export function TechStackCard() {
  const stack = {
    Frontend: ['React', 'HTML', 'CSS', 'JavaScript', 'TailwindCSS'],
    Backend: ['Nodejs', 'Expressjs', 'Python'],
    'Db & Services': ['n8n', 'OpenAI', 'Claude AI', 'Notion', 'Google Sheets'],
  };

  return (
    <BentoCard drag className="sm:col-start-1 sm:col-end-3 sm:row-start-1 sm:row-end-5 z-[8]" initial={{ opacity: 0, x: -50 }}>
      <div className="flex flex-col h-full overflow-hidden justify-start w-full group text-white dark:text-dark-4 pb-2.5 border border-dark-4 dark:border-0 rounded-xl dark:bg-[#FDFDFD]">
        <div className="h-max">
          <div className="flex pt-2.5">
            <p className="text-4xl px-2.5 font-bold">{`{`}</p>
            <p className="text-4xl group-hover:px-2 transition-all duration-200 font-bold">{`}`}</p>
          </div>
          <h1 className="text-5xl font-extrabold py-2 px-2.5 relative w-full">
            TECH <br/> STACK
            <span className="absolute bottom-0 left-0 w-0 h-1 bg-white dark:bg-dark-4 rounded-full transition-all duration-500 group-hover:w-[80%] group-hover:mx-auto"></span>
          </h1>
        </div>
        <div className="relative mt-2 w-full grid grid-cols-1 text-zinc-200/80 overflow-y-auto p-2 gap-5">
          {Object.entries(stack).map(([category, items]) => (
            <div key={category} className="flex flex-col transition-all duration-500 rounded-lg gap-1 p-1 text-md">
              <p className="text-white dark:text-dark-1 text-sm">{category}:</p>
              <div className="flex flex-wrap gap-1.5">
                {items.map(item => (
                  <div key={item} className="p-px text-xs dark:text-black font-normal border dark:border-dark-5/60 border-zinc-800 w-max rounded-lg hover:border-white/50 dark:hover:border-dark-4/50 transition-all hover:text-white bg-neutral-800/30 dark:bg-transparent backdrop-blur-xl backdrop-saturate-200">
                    <p className="px-2 rounded-md border dark:border-dark-2/65 border-zinc-800 mx-auto">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </BentoCard>
  );
}
```

### `src/components/ToolsCard.jsx`
```jsx
import React from 'react';
import { BentoCard } from './BentoCard';
import { Code, Terminal, Boxes, PenTool, MonitorPlay } from 'lucide-react';

export function ToolsCard() {
  const tools = [
    { name: 'VSCode', icon: Code },
    { name: 'Terminal', icon: Terminal },
    { name: 'Figma', icon: PenTool },
    { name: 'Motion', icon: MonitorPlay },
    { name: 'Blocks', icon: Boxes },
  ];

  return (
    <BentoCard drag className="sm:col-start-3 sm:col-end-7 sm:row-start-3 sm:row-end-6 border-none dark:bg-transparent bg-transparent shadow-none" initial={{ opacity: 0, y: 50 }}>
      <div className="h-full grid grid-cols-1 sm:grid-cols-5 sm:grid-rows-7 max-sm:py-2 max-sm:gap-2">
        <div className="row-start-2 row-end-3 sm:col-start-1 sm:col-end-2 sm:row-start-1 sm:row-end-8">
          <div className="h-full p-px border w-max mx-auto rounded-3xl border-dark-4 dark:border-dark-5/40 bg-transparent">
            <div className="relative w-max border dark:border-dark-5/60 border-dark-3 rounded-3xl flex flex-col items-center justify-center h-full gap-2.5 max-sm:px-3 px-2 py-2 mx-auto max-sm:flex-row flex-wrap max-sm:w-full dark:bg-white bg-zinc-800/10 dark:bg-white/10 backdrop-blur-2xl">
              {tools.map((tool, i) => {
                const Icon = tool.icon;
                return (
                  <div key={i} className="bg-white aspect-square w-[3rem] p-0 rounded-2xl hover:scale-125 transition-all duration-300 ease-in-out opacity-90 flex items-center justify-center text-black">
                    <Icon className="w-6 h-6" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="sm:col-start-2 sm:col-end-4 sm:row-start-1 sm:row-end-3">
          <div className="flex flex-col items-start justify-center gap-0 text-white dark:text-dark-4">
            <h1 className="text-4xl max-sm:text-5xl font-extrabold font-mono">DAILY</h1>
            <p className="text-3xl max-sm:text-4xl dark:font-bold">Tool</p>
            <h1 className="text-[2.7rem] max-sm:text-7xl leading-[2.8rem] font-bold">STACK.</h1>
          </div>
        </div>
        <div className="sm:col-start-4 sm:col-end-6 sm:row-start-1 sm:row-end-4 relative border border-zinc-700/20 rounded-3xl max-sm:h-[400px] flex items-center justify-center">
           <p className="font-mono text-center dark:text-dark-1">Fetching from NASA...</p>
        </div>
      </div>
    </BentoCard>
  );
}
```

### `src/components/LinksCard.jsx`
```jsx
import React from 'react';
import { BentoCard } from './BentoCard';
import { Code, MessageCircle, Mail, Briefcase } from 'lucide-react';

export function LinksCard() {
  const links = [
    { name: 'github', url: 'https://github.com/zzzzshawn', icon: Code },
    { name: 'x.com', url: 'https://x.com/zzzzshawn', icon: MessageCircle },
    { name: 'gmail', url: 'mailto:shawndsilva.mail@gmail.com', icon: Mail },
    { name: 'linkedIn', url: 'https://www.linkedin.com/in/zzshawndsilva/', icon: Briefcase },
  ];

  return (
    <BentoCard drag className="row-start-2 sm:col-start-7 sm:col-end-9 sm:row-start-1 sm:row-end-2 w-full sm:h-max sm:mt-auto sm:mr-auto border-none bg-transparent shadow-none" initial={{ opacity: 0, x: 50 }}>
      <div className="relative h-full p-0.5 gap-0.5 flex flex-col max-sm:flex-row max-sm:justify-center justify-between mr-auto bg-transparent">
        <ul className="flex w-max justify-center gap-0.5 items-center h-1/2">
          <li className="m-0 flex items-center justify-center p-2 max-lg:size-[3.4rem] lg:size-[3.8rem] font-bold max-sm:hidden text-white dark:text-dark-4">
            <h2>LIN<br/>KS.</h2>
          </li>
          {links.slice(0, 2).map((link, i) => {
            const Icon = link.icon;
            return (
              <li key={i} className="group relative">
                <a target="_blank" href={link.url} className="border dark:border-0 border-dark-4 rounded-2xl flex items-center justify-center p-0.5 max-lg:size-[3.4rem] lg:size-[3.8rem]">
                  <div className="border dark:border-0 border-dark-3 size-full flex items-center justify-center p-2 rounded-xl dark:bg-[#fdfdfd] hover:bg-zinc-200 transition-colors">
                    <Icon className="w-5 h-5 dark:text-black" />
                  </div>
                </a>
                <div className="absolute w-16 left-0 -top-6 origin-right flex max-sm:group-hover:hidden opacity-0 translate-y-5 group-hover:translate-y-0 group-hover:opacity-100 items-center justify-center bg-white dark:bg-dark-4 dark:text-white transition-all duration-500 ease-in-out text-black font-bold rounded-md text-sm whitespace-nowrap z-50">
                  {link.name}
                </div>
              </li>
            )
          })}
        </ul>
        <ul className="flex w-max justify-center gap-0.5 items-center h-1/2">
          {links.slice(2).map((link, i) => {
            const Icon = link.icon;
            return (
              <li key={i + 2} className="group relative">
                <a target="_blank" href={link.url} className="border dark:border-0 border-dark-4 rounded-2xl flex items-center justify-center p-0.5 max-lg:size-[3.4rem] lg:size-[3.8rem]">
                  <div className="border dark:border-0 border-dark-3 size-full flex items-center justify-center p-2 rounded-xl dark:bg-[#fdfdfd] hover:bg-zinc-200 transition-colors">
                    <Icon className="w-5 h-5 dark:text-black" />
                  </div>
                </a>
                <div className="absolute w-16 left-0 -top-6 origin-right flex max-sm:group-hover:hidden opacity-0 translate-y-5 group-hover:translate-y-0 group-hover:opacity-100 items-center justify-center bg-white dark:bg-dark-4 dark:text-white transition-all duration-500 ease-in-out text-black font-bold rounded-md text-sm whitespace-nowrap z-50">
                  {link.name}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </BentoCard>
  );
}
```

### `src/components/ProjectsCard.jsx`
```jsx
import React from 'react';
import { BentoCard } from './BentoCard';
import { Settings } from 'lucide-react';

export function ProjectsCard({ onNavigate }) {
  return (
    <BentoCard drag className="row-start-4 sm:col-start-7 sm:col-end-9 sm:row-start-2 sm:row-end-4 dark:p-1 p-0 dark:bg-white bg-purple-600 border-none relative hover:scale-105 transition-transform duration-300 z-[8] max-sm:h-max mx-auto overflow-hidden" initial={{ opacity: 0, x: 50 }}>
      <button onClick={onNavigate} className="w-full h-full flex flex-col justify-start items-start relative group p-2 max-sm:p-5 max-sm:bg-transparent rounded-lg max-sm:h-[350px] overflow-hidden dark:bg-blue-500/70 text-left">
        <div className="absolute inset-0 bg-transparent flex items-center justify-center">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-ripple rounded-full bg-white dark:bg-zinc-100/80 shadow-xl border border-white/10"
              style={{
                width: `${230 + i * 80}px`,
                height: `${230 + i * 80}px`,
                opacity: Math.max(0, 0.23 - i * 0.03),
                animationDelay: `${i * 0.06}s`,
              }}
            />
          ))}
        </div>
        <Settings className="size-12 max-sm:size-20 lg:size-14 my-2 animate-spin-slow text-dark-4 stroke-[2.5] relative z-20 text-white" />
        <h2 className="sm:text-[1.9rem] max-sm:text-6xl overflow-hidden lg:text-[2.2rem] leading-7 lg:leading-10 font-bold w-full text-wrap font-glancyr text-white dark:text-dark-4 z-20">
          PROJECT<br/>SSS
        </h2>
        <div className="flex flex-col absolute bottom-4 right-4 text-xl leading-snug z-20">
          <p className="text-white dark:text-black font-extrabold">工</p>
          <p className="text-white dark:text-black font-extrabold">芸</p>
        </div>
      </button>
    </BentoCard>
  );
}
```

---

## 5. Projects Page Horizontal Carousel

### `src/components/ProjectsPage.jsx`
```jsx
import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowLeftRight, ArrowRight, Github } from 'lucide-react';

export function ProjectsPage({ onBack }) {
  const scrollRef = useRef(null);

  const projects = [
    {
      title: 'Nxttp',
      desc: 'A component library for React',
      tags: ['Nextjs', 'Tailwindcss', 'Framer-Motion', 'Shadcn'],
      link: 'https://www.nxttp.cloud/'
    },
    {
      title: 'Millennial Studio',
      desc: 'Landing Page',
      tags: ['Nextjs', 'Framer-Motion', 'Shadcn', 'Tailwindcss'],
      link: 'https://millennialstudio.vercel.app/'
    },
    {
      title: 'Griddy',
      desc: 'Create Graffiti style images',
      tags: ['Turborepo', 'Honojs', 'Supabase', 'Nextjs'],
      link: 'https://griddy-v1.vercel.app/',
      github: 'https://github.com/zzzzshawn/Griddy'
    }
  ];

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full relative z-50 py-10">
      {/* Navigation Buttons */}
      <div className="flex justify-between items-center px-4 mb-6">
        <button onClick={onBack} className="inline-flex items-center justify-center rounded-full size-10 bg-white hover:bg-white/70 text-zinc-700 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex gap-2">
          <button onClick={() => scroll('left')} className="h-10 w-10 rounded-full bg-zinc-800 dark:bg-white flex items-center justify-center hover:opacity-75 transition-opacity">
            <ArrowLeft className="h-5 w-5 text-white dark:text-black" />
          </button>
          <button onClick={() => scroll('right')} className="h-10 w-10 rounded-full bg-zinc-800 dark:bg-white flex items-center justify-center hover:opacity-75 transition-opacity">
            <ArrowRight className="h-5 w-5 text-white dark:text-black" />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel */}
      <div 
        ref={scrollRef} 
        className="flex w-full overflow-x-scroll scroll-smooth no-scrollbar py-5"
      >
        <div className="flex flex-row justify-start gap-7 pl-4 max-w-7xl">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              className="rounded-3xl h-[20rem] w-64 md:h-[35rem] md:w-[26rem] overflow-hidden flex flex-col items-start justify-start relative transition-all duration-500 group p-1.5 bg-white/5 dark:bg-white/30"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
            >
              <div className="size-full rounded-2xl bg-dark-1 dark:bg-white/80 relative overflow-hidden flex flex-col justify-between p-6">
                <div>
                  <p className="text-sm md:text-base font-medium font-glancyr dark:text-zinc-700 text-zinc-400">{project.desc}</p>
                  <h3 className="text-xl md:text-3xl font-semibold font-glancyr mt-2 dark:text-black">{project.title}</h3>
                </div>

                {project.github && (
                  <a 
                    target="_blank" 
                    rel="noreferrer"
                    href={project.github}
                    className="absolute left-8 top-28 w-max px-3 py-1.5 rounded-full text-dark-1 bg-white font-bold text-sm flex items-center justify-center gap-1.5 -translate-x-28 group-hover:translate-x-0 opacity-0 scale-50 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500 shadow-lg"
                  >
                    <Github className="w-5 h-5 text-black" />
                    <span>View Code</span>
                  </a>
                )}

                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="bg-white/10 dark:bg-black/5 dark:text-black text-white text-xs px-2.5 py-1 rounded-lg border border-white/10 dark:border-black/5 font-semibold">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
```
