import React from 'react';
import { BentoCard } from './BentoCard';

export function LinksCard() {
  const links = [
    { name: 'github', url: 'https://github.com/variz', icon: 'github.svg', invert: true },
    { name: 'x.com', url: 'https://x.com/variz_automates', icon: 'x.svg', invert: true },
    { name: 'gmail', url: 'mailto:variz@automation.dev', icon: 'gmail.svg' },
    { name: 'discord', url: 'https://discordapp.com/users/variz', icon: 'discord.svg', invert: true },
    { name: 'linkedIn', url: 'https://linkedin.com/in/variz', icon: 'linkdin.svg', invert: true },
  ];

  return (
    <BentoCard className="sm:col-start-7 sm:col-end-9 sm:row-start-1 sm:row-end-2 w-full sm:h-max sm:mt-auto sm:mr-auto border-none bg-transparent shadow-none !p-0" initial={{ opacity: 0, x: 50 }}>
      <div className="relative h-full p-0.5 gap-0.5 flex flex-col max-sm:flex-row max-sm:justify-center justify-between mr-auto bg-transparent">
        <ul className="flex w-max justify-center gap-0.5 items-center h-1/2">
          <li className="m-0 flex items-center justify-center p-2 max-lg:size-[3.4rem] lg:size-[3.8rem] max-sm:text-[1.7rem] lg:text-[2.2rem] max-lg:text-[1.7rem] font-bold leading-7 lg:leading-8 max-sm:hidden text-white dark:text-dark-4">
            <h2>LIN<br />KS.</h2>
          </li>
          {links.slice(0, 2).map((link, idx) => (
            <li key={idx} className="group relative">
              <a
                target="_blank"
                rel="noreferrer"
                href={link.url}
                className="border dark:border-0 border-dark-4 rounded-2xl flex items-center justify-center p-0.5 max-lg:size-[3.4rem] lg:size-[3.8rem] max-sm:size-[3.2rem]"
              >
                <div className="border dark:border-0 border-dark-3 size-full flex items-center justify-center p-2 rounded-xl dark:bg-[#fdfdfd] bg-zinc-800/10 hover:bg-zinc-200/20 transition-colors">
                  <img
                    src={`/icons/${link.icon}`}
                    alt={link.name}
                    className={`w-[80%] ${link.invert ? 'dark:invert' : ''}`}
                  />
                </div>
              </a>
              <div className="absolute w-16 left-0 -top-6 origin-right flex max-sm:group-hover:hidden opacity-0 translate-y-5 group-hover:translate-y-0 group-hover:opacity-100 items-center justify-center bg-white dark:bg-dark-4 dark:text-white transition-all duration-500 ease-in-out text-black font-bold rounded-md text-sm whitespace-nowrap z-50">
                {link.name}
              </div>
            </li>
          ))}
        </ul>
        <ul className="flex w-max justify-center gap-0.5 items-center h-1/2">
          {links.slice(2).map((link, idx) => (
            <li key={idx + 2} className="group relative">
              <a
                target="_blank"
                rel="noreferrer"
                href={link.url}
                className="border dark:border-0 border-dark-4 rounded-2xl flex items-center justify-center p-0.5 max-lg:size-[3.4rem] lg:size-[3.8rem] max-sm:size-[3.2rem]"
              >
                <div className="border dark:border-0 border-dark-3 size-full flex items-center justify-center p-2 rounded-xl dark:bg-[#fdfdfd] bg-zinc-800/10 hover:bg-zinc-200/20 transition-colors">
                  <img
                    src={`/icons/${link.icon}`}
                    alt={link.name}
                    className={`w-[80%] ${link.invert ? 'dark:invert' : ''}`}
                  />
                </div>
              </a>
              <div className="absolute w-16 left-0 -top-6 origin-right flex max-sm:group-hover:hidden opacity-0 translate-y-5 group-hover:translate-y-0 group-hover:opacity-100 items-center justify-center bg-white dark:bg-dark-4 dark:text-white transition-all duration-500 ease-in-out text-black font-bold rounded-md text-sm whitespace-nowrap z-50">
                {link.name}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </BentoCard>
  );
}
