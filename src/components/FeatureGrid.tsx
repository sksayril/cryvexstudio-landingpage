'use client';

import React from 'react';
import { Gauge, Boxes, Users, Code2, Globe } from 'lucide-react';

const features = [
  {
    icon: Gauge,
    title: 'HIGH PERFORMANCE',
    description: 'Built for speed and optimized for all platforms.',
    glowColor: 'from-blue-500/20 to-cyan-500/10',
    borderColor: 'group-hover:border-cyan-400',
  },
  {
    icon: Boxes,
    title: 'REAL-TIME RENDERING',
    description: 'Stunning visuals with advanced real-time rendering pipeline.',
    glowColor: 'from-cyan-500/20 to-blue-600/10',
    borderColor: 'group-hover:border-blue-400',
  },
  {
    icon: Users,
    title: 'MULTIPLAYER READY',
    description: 'Built-in tools and services to power online experiences.',
    glowColor: 'from-blue-600/20 to-cyan-400/10',
    borderColor: 'group-hover:border-cyan-400',
  },
  {
    icon: Code2,
    title: 'DEVELOPER FRIENDLY',
    description: 'Intuitive workflow, powerful tools, and full scripting support.',
    glowColor: 'from-cyan-400/20 to-blue-500/10',
    borderColor: 'group-hover:border-blue-400',
  },
  {
    icon: Globe,
    title: 'CROSS PLATFORM',
    description: 'Deploy your games anywhere. One engine. All platforms.',
    glowColor: 'from-blue-500/20 to-cyan-500/10',
    borderColor: 'group-hover:border-cyan-400',
  },
];

export default function FeatureGrid() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 xl:gap-6">
        {features.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className={`group relative glass-panel rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 border border-cyan-500/20 shadow-[0_10px_30px_rgba(0,0,0,0.4)] flex flex-col items-center text-center ${item.borderColor}`}
            >
              {/* Background Glow */}
              <div className={`absolute inset-0 bg-gradient-to-b ${item.glowColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none`} />

              {/* Icon Container with sci-fi glow */}
              <div className="relative mb-5 p-4 rounded-xl bg-gradient-to-b from-cyan-900/40 to-blue-950/60 border border-cyan-500/30 shadow-[0_0_20px_rgba(0,240,255,0.2)] group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transition-all duration-300">
                <Icon className="w-8 h-8 text-[#00f0ff] drop-shadow-[0_0_10px_#00f0ff]" />
              </div>

              {/* Title & Description */}
              <h4 className="text-xs xl:text-sm font-black tracking-wider text-white mb-2 uppercase group-hover:text-cyan-300 transition-colors">
                {item.title}
              </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
