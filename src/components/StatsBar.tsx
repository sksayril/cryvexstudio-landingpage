'use client';

import React from 'react';
import { Code, Rocket, Gamepad2, Users } from 'lucide-react';

const stats = [
  {
    icon: Code,
    value: '100%',
    label: 'DEVELOPER OWNED',
  },
  {
    icon: Rocket,
    value: 'UNLIMITED',
    label: 'POSSIBILITIES',
  },
  {
    icon: Gamepad2,
    value: 'BUILT FOR',
    label: 'NEXT-GEN GAMES',
  },
  {
    icon: Users,
    value: 'GROWING',
    label: 'DEVELOPER COMMUNITY',
  },
];

export default function StatsBar() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="glass-panel rounded-2xl p-6 border border-cyan-500/20 shadow-[0_0_40px_rgba(0,112,243,0.15)]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 division-x divide-cyan-500/10">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-center justify-center gap-4 group">
                <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 group-hover:scale-110 group-hover:bg-cyan-500/20 transition-all duration-300">
                  <Icon className="w-6 h-6 text-[#00f0ff] drop-shadow-[0_0_8px_#00f0ff]" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-lg xl:text-xl font-black tracking-wider text-white group-hover:text-cyan-300 transition-colors">
                    {item.value}
                  </span>
                  <span className="text-[10px] xl:text-xs font-bold text-slate-300 tracking-widest uppercase">
                    {item.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
