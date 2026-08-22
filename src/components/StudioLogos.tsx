'use client';

import React from 'react';

const studios = [
  { name: 'INDIE', sub: 'GAME STUDIO', border: true },
  { name: 'POLYGON', sub: 'GAMES' },
  { name: 'NEXUS', sub: 'INTERACTIVE' },
  { name: 'VOID', sub: 'STUDIOS' },
  { name: 'BLACKRIDGE', sub: 'SOFTWARE' },
  { name: 'QUANTUM', sub: 'GAMES' },
];

export default function StudioLogos() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
      <h3 className="text-xs font-extrabold tracking-[0.25em] text-slate-300 uppercase mb-8">
        TRUSTED BY DEVELOPERS & STUDIOS WORLDWIDE
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center justify-center">
        {studios.map((s, idx) => (
          <div
            key={idx}
            className={`p-4 rounded-xl glass-panel-hover border border-slate-800/80 bg-slate-950/40 flex flex-col items-center justify-center group cursor-pointer ${
              s.border ? 'border-cyan-500/30' : ''
            }`}
          >
            <span className="font-extrabold text-sm tracking-wider text-slate-300 group-hover:text-white group-hover:drop-shadow-[0_0_10px_rgba(0,240,255,0.7)] transition-all">
              {s.name}
            </span>
            <span className="text-[9px] font-semibold tracking-widest text-slate-400 group-hover:text-cyan-400 transition-colors uppercase">
              {s.sub}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
