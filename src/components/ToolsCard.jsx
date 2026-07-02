import React, { useState, useEffect } from 'react';
import { BentoCard } from './BentoCard';
import { Play } from 'lucide-react';

export function ToolsCard() {
  const tools = [
    { name: 'vscode', img: '/icons/vscode.png' },
    { name: 'v0', img: '/icons/v0.svg' },
    { name: 'dia', img: '/icons/dia.svg' },
    { name: 'motion', img: '/icons/motion.svg' },
    { name: 'figma', img: '/icons/figma_logo.svg' },
    { name: 't3', img: '/icons/t3.svg' },
  ];

  const [nasaData, setNasaData] = useState(null);
  const [nasaLoading, setNasaLoading] = useState(true);

  useEffect(() => {
    async function fetchNASA() {
      try {
        const res = await fetch('https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY');
        const json = await res.json();
        if (json.media_type === 'image') {
          setNasaData(json);
        } else {
          setNasaLoading(false);
        }
      } catch (e) {
        setNasaLoading(false);
      }
    }
    fetchNASA();
  }, []);

  return (
    <BentoCard 
      className="sm:col-start-3 sm:col-end-7 sm:row-start-3 sm:row-end-6 border-none dark:bg-transparent bg-transparent shadow-none !p-0 max-sm:h-max"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="w-full h-full grid grid-cols-1 sm:grid-cols-5 sm:grid-rows-7 max-sm:py-2 gap-3 !shadow-none">
        
        {/* Dock (Left column, spanning 1 column and 7 rows) */}
        <div className="row-start-2 row-end-3 sm:col-start-1 sm:col-end-2 sm:row-start-1 sm:row-end-8">
          <div className="h-full p-px border w-max mx-auto rounded-3xl border-dark-4 dark:border-dark-5/40 bg-transparent">
            <div className="relative w-max border dark:border-dark-5/60 border-dark-3 rounded-3xl flex flex-col items-center justify-center h-full gap-2.5 max-sm:px-3 px-2 py-2 mx-auto max-sm:flex-row flex-wrap max-sm:w-full dark:bg-white bg-zinc-800/10 dark:bg-white/10 backdrop-blur-2xl">
              {tools.map((tool, i) => (
                <div 
                  key={i} 
                  className="bg-white aspect-square w-[3rem] p-0 rounded-2xl hover:scale-125 transition-all shadow-custom-all duration-300 ease-in-out hover:shadow-white/40 dark:hover:shadow-dark-1/20 opacity-90 flex items-center justify-center overflow-hidden"
                >
                  <img 
                    src={tool.img} 
                    alt={tool.name} 
                    className="w-full aspect-square p-2 object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Daily Tool Stack text */}
        <div className="sm:col-start-2 sm:col-end-4 sm:row-start-1 sm:row-end-3 flex flex-col items-start justify-center gap-0 text-white dark:text-dark-4">
          <h1 className="text-4xl max-sm:text-5xl font-extrabold font-mono">DAILY</h1>
          <p className="text-3xl max-sm:text-4xl dark:font-bold">Tool</p>
          <h1 className="text-[2.7rem] max-sm:text-7xl leading-[2.8rem] font-bold">STACK.</h1>
        </div>

        {/* Waves SVG */}
        <div className="sm:col-start-2 sm:col-end-4 sm:row-start-3 sm:row-end-4 relative max-sm:hidden">
          <img 
            alt="waves" 
            className="opacity-90 object-cover rounded-2xl size-[90%]" 
            src="/assets/waves.svg"
          />
        </div>

        {/* Spotify block */}
        <div className="sm:col-start-2 sm:col-end-4 sm:row-start-4 sm:row-end-7 border-dark-3 dark:border-dark-5 rounded-3xl bg-transparent group relative">
          <img 
            alt="track" 
            className="aspect-square size-full object-cover rounded-3xl" 
            src="/assets/fox.png"
          />
          <a 
            className="border border-dark-5/10 absolute size-10 bottom-3 right-3 translate-y-7 scale-50 opacity-0 group-hover:translate-y-0 group-hover:scale-100 translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 transition-all rounded-full flex items-center justify-center duration-300 max-sm:group-hover:scale-150 max-sm:bottom-7 max-sm:right-7 max-sm:translate-y-12 p-px bg-zinc-800/30 backdrop-blur-2xl" 
            href="https://open.spotify.com/track/4yJZP61jBhVTesHBZ0gpQn" 
            target="_blank" 
            rel="noreferrer"
          >
            <div className="border p-2 rounded-full border-dark-5/30 bg-zinc-950/70 flex items-center justify-center">
              <Play className="w-4 h-4 fill-white text-white" />
            </div>
          </a>
        </div>

        {/* Spotify details */}
        <div className="sm:col-start-2 sm:col-end-4 sm:row-start-7 sm:row-end-8 p-1">
          <a 
            className="font-bold text-md leading-6 text-white dark:text-dark-4 block truncate" 
            href="https://open.spotify.com/track/4yJZP61jBhVTesHBZ0gpQn" 
            target="_blank" 
            rel="noreferrer"
          >
            Fox on the Run
          </a>
          <div className="flex justify-between text-xs text-zinc-500 pointer-events-none">
            <p>By: Sweet</p>
            <p className="font-mono">2016</p>
          </div>
        </div>

        {/* NASA APOD block */}
        <div className="sm:col-start-4 sm:col-end-6 sm:row-start-1 sm:row-end-4 relative border border-zinc-700/20 rounded-3xl overflow-hidden bg-transparent">
          {nasaLoading && !nasaData && (
            <div className="absolute p-2 size-full rounded-3xl flex items-center justify-center">
              <p className="font-mono text-center dark:text-dark-1 text-xs text-zinc-400">Fetching from NASA...</p>
            </div>
          )}
          {nasaData && (
            <div className="w-full h-full relative">
              <img src={nasaData.url} alt="NASA APOD" className="w-full h-full object-cover"/>
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.6)] to-transparent"/>
              <div className="absolute bottom-2 left-2 text-[0.6rem] text-zinc-400 font-mono">
                from NASA: {nasaData.date}
              </div>
            </div>
          )}
        </div>

        {/* Naruto quote card */}
        <div className="sm:col-start-4 sm:col-end-6 sm:row-start-5 sm:row-end-8 relative flex flex-col items-center justify-between p-1 bg-transparent">
          <img 
            alt="naruto" 
            className="object-cover rounded-2xl size-[80%] max-sm:size-full" 
            src="/assets/naruto.jpg"
          />
          <p className="text-wrap text-center text-[0.65rem] font-mono font-semibold text-zinc-300 dark:text-dark-3 mt-1.5 leading-snug">
            “I’m gonna be Hokage one day.”
          </p>
        </div>

      </div>
    </BentoCard>
  );
}
