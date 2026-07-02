import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Code } from 'lucide-react';

export function ProjectsPage({ onBack }) {
  const scrollRef = useRef(null);

  const projects = [
    {
      title: 'WhatsApp Lead Bot',
      desc: 'WhatsApp inquiry → Claude qualifies lead → logs to Notion/Sheets → 7-day follow-up.',
      tags: ['n8n', 'Claude AI', 'Notion', 'Sheets'],
      img: '/img-whatsapp-lead-bot.png',
      github: 'https://github.com/VARIZ19'
    },
    {
      title: 'Auto Invoice + Follow-up',
      desc: 'Claude generates invoice → Gmail → Sheets → auto-reminds at 7/14 days.',
      tags: ['n8n', 'Claude AI', 'Gmail', 'Sheets'],
      img: '/img-auto-invoice.png',
      github: 'https://github.com/VARIZ19'
    },
    {
      title: 'Reddit Trends → Content',
      desc: 'Scrapes Reddit → Claude generates LinkedIn/Twitter content → schedules via Buffer.',
      tags: ['n8n', 'Claude AI', 'Buffer', 'Reddit API'],
      img: '/img-reddit-to-content.png',
      github: 'https://github.com/VARIZ19'
    },
    {
      title: 'AI Meeting Notes Bot',
      desc: 'Audio → Whisper transcribes → Claude extracts action items → Slack summary.',
      tags: ['n8n', 'Groq Whisper', 'Claude AI', 'Slack'],
      img: '/img-meeting-notes.png',
      github: 'https://github.com/VARIZ19'
    },
    {
      title: 'GDrive → Deploy → LinkedIn',
      desc: 'File save → GitHub → Vercel deploy → AI LinkedIn post auto-generated.',
      tags: ['n8n', 'Vercel', 'GitHub', 'LinkedIn API'],
      img: '/img-gdrive-deploy-linkedin.png',
      github: 'https://github.com/VARIZ19'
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
    <div className="w-full relative z-50 py-10 max-w-6xl mx-auto">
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
        <div className="flex flex-row justify-start gap-7 pl-4 pr-10">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              className="rounded-3xl h-[20rem] w-64 md:h-[35rem] md:w-[26rem] overflow-hidden flex flex-col items-start justify-start relative transition-all duration-500 group p-1.5 bg-white/5 dark:bg-white/30"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
            >
              <div className="size-full rounded-2xl bg-dark-1 dark:bg-white/80 relative overflow-hidden flex flex-col justify-between p-6">
                
                {/* Background project image */}
                <div className="absolute inset-0 size-full z-0 opacity-40 group-hover:opacity-20 transition-opacity duration-300">
                  <img 
                    src={project.img} 
                    alt={project.title} 
                    className="size-full object-cover blur-sm group-hover:blur-none transition-all duration-300"
                  />
                </div>

                <div className="relative z-10">
                  <p className="text-sm md:text-base font-medium font-glancyr dark:text-zinc-700 text-zinc-400">{project.desc}</p>
                  <h3 className="text-xl md:text-3xl font-semibold font-glancyr mt-2 dark:text-black text-white">{project.title}</h3>
                </div>

                {project.github && (
                  <a 
                    target="_blank" 
                    rel="noreferrer"
                    href={project.github}
                    className="absolute left-8 top-28 w-max px-3 py-1.5 rounded-full text-dark-1 bg-white font-bold text-sm flex items-center justify-center gap-1.5 -translate-x-28 group-hover:translate-x-0 opacity-0 scale-50 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500 shadow-lg z-20"
                  >
                    <Code className="w-5 h-5 text-black" />
                    <span>View Code</span>
                  </a>
                )}

                <div className="flex flex-wrap gap-2 relative z-10">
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
