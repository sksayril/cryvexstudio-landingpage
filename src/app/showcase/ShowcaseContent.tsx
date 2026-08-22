'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Play, Trophy, Star, ArrowUpRight } from 'lucide-react';
import TrailerModal from '@/components/TrailerModal';

const games = [
  {
    title: 'Starbound Vanguard 2099',
    studio: 'Nexus Interactive',
    genre: 'Sci-Fi Dogfighter / Shooter',
    image: '/images/showcase-1.jpg',
    specs: '4K @ 120 FPS | Ray Traced Shadows',
    rating: '98% Steam Positive',
  },
  {
    title: 'Neon Odyssey: Night City',
    studio: 'Polygon Games',
    genre: 'Open-World Cyberpunk RPG',
    image: '/images/showcase-2.jpg',
    specs: 'DLSS 3.5 Frame Gen | Vulkan 1.3',
    rating: 'Game of the Year Nominee',
  },
  {
    title: 'Project Chronos: Voidfall',
    studio: 'Void Studios',
    genre: 'Dark Sci-Fi Action Adventure',
    image: '/images/hero-bg.jpg',
    specs: 'Dynamic Global Illumination | Jolt Physics',
    rating: 'Most Anticipated 2026',
  },
];

export default function ShowcaseContent() {
  const [trailerOpen, setTrailerOpen] = useState(false);

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      
      {/* Title */}
      <div className="text-center space-y-4 max-w-3xl mx-auto pt-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-400/40">
          <Trophy className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-bold tracking-[0.2em] text-[#00f0ff] uppercase">AAA SHOWCASE GALLERY</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tight">
          Games Built With <span className="text-gradient-blue">Cryvex Engine</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-300">
          Explore title launches and upcoming blockbusters created by developers worldwide using Cryvex Studio.
        </p>
      </div>

      {/* Game Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {games.map((g, idx) => (
          <div key={idx} className="glass-panel rounded-3xl overflow-hidden border border-cyan-500/20 group hover:border-cyan-400 transition-all duration-300 flex flex-col justify-between">
            
            {/* Image Thumbnail */}
            <div className="relative aspect-video w-full overflow-hidden">
              <Image
                src={g.image}
                alt={g.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060c1e] via-transparent to-transparent" />
              
              <button
                onClick={() => setTrailerOpen(true)}
                className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <div className="p-4 rounded-full bg-cyan-500/80 text-black font-bold flex items-center gap-2 shadow-[0_0_20px_#00f0ff]">
                  <Play className="w-6 h-6 fill-black" />
                </div>
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-3 flex-grow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs text-cyan-400 font-bold mb-1">
                  <span>{g.studio}</span>
                  <span className="flex items-center gap-1 text-amber-300"><Star className="w-3 h-3 fill-amber-300"/> {g.rating}</span>
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">{g.title}</h3>
                <p className="text-xs text-slate-400">{g.genre}</p>
              </div>

              <div className="pt-4 border-t border-slate-800 text-[11px] font-mono text-slate-300 flex items-center justify-between">
                <span>{g.specs}</span>
                <ArrowUpRight className="w-4 h-4 text-cyan-400" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Trailer Modal */}
      <TrailerModal isOpen={trailerOpen} onClose={() => setTrailerOpen(false)} />
    </div>
  );
}
