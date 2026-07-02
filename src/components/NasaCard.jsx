import React, { useState, useEffect } from 'react';
import { BentoCard } from './BentoCard';

export function NasaCard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function fetchNASA() {
      try {
        const res = await fetch('https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY');
        const json = await res.json();
        if (json.media_type === 'image') {
          setData(json);
        } else {
          setLoading(false);
        }
      } catch (e) {
        setLoading(false);
      }
    }
    fetchNASA();
  }, []);

  return (
    <BentoCard 
      className={`min-h-[220px] !p-0 overflow-hidden relative cursor-pointer ${!loaded ? 'animate-shimmer' : ''}`}
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
    >
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center font-mono text-[0.7rem] text-[#555555]">
          {loading ? 'Fetching from NASA...' : '✦ universe.jpg'}
        </div>
      )}
      
      {data && (
        <>
          <img
            src={data.url}
            alt="NASA APOD"
            className="w-full h-full object-cover block rounded-[18px] transition-opacity duration-700"
            style={{ opacity: loaded ? 1 : 0 }}
            onLoad={() => {
              setLoaded(true);
              setLoading(false);
            }}
          />
          {loaded && (
            <>
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.75)] via-transparent to-transparent rounded-[18px]" />
              <div className="absolute bottom-3.5 right-3.5 text-right">
                <span className="font-mono text-[0.65rem] text-[rgba(255,255,255,0.85)] block">
                  from NASA: {data.date}
                </span>
                {data.copyright && (
                  <span className="font-mono text-[0.65rem] text-[rgba(255,255,255,0.85)] block">
                    {data.copyright.trim()}
                  </span>
                )}
              </div>
            </>
          )}
        </>
      )}
    </BentoCard>
  );
}
