import React from 'react';
import { Play } from 'lucide-react';

export function MusicCard() {
  return (
    <div className="bg-[#141414] border border-[#242424] rounded-[18px] flex items-center gap-3.5 px-5 py-4 mt-3.5 max-w-[380px] w-full">
      <div className="size-14 rounded-lg bg-gradient-to-br from-[#1db954] to-[#0d7a34] flex items-center justify-center shrink-0 border border-[rgba(29,185,84,0.3)] text-[1.4rem]">
        🎵
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[0.85rem] font-semibold text-white truncate">
          Blinding Lights
        </div>
        <div className="font-mono text-[0.7rem] text-[#555555] mt-0.5">
          By: The Weeknd · 2019
        </div>
      </div>
      <a 
        href="https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXMi3b" 
        target="_blank" 
        rel="noreferrer"
        className="flex items-center justify-center size-8 rounded-full bg-[rgba(29,185,84,0.15)] border border-[rgba(29,185,84,0.3)] text-[#1db954] hover:bg-[rgba(29,185,84,0.3)] hover:scale-110 transition-all duration-300 shrink-0" 
        title="Play on Spotify"
      >
        <Play className="w-3.5 h-3.5 fill-current" />
      </a>
    </div>
  );
}
