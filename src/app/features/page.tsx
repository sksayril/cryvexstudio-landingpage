import React from 'react';
import type { Metadata } from 'next';
import { Gauge, Boxes, Users, Code2, Globe, Cpu, Zap, Layers, Eye, Sparkles, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Engine Features & Render Pipeline',
  description: 'Explore Cryvex Studio game engine capabilities: Vulkan 1.3, DirectX 12 Ultimate, Visual Shader Graph Editor, and Distributed Netcode.',
};

const detailedFeatures = [
  {
    icon: Gauge,
    title: 'High-Performance Hybrid Render Pipeline',
    subtitle: 'Zero-overhead Vulkan 1.3 & DirectX 12 Ultimate backend',
    description: 'Designed from the ground up for modern multi-core CPUs and GPUs. Features bindless descriptor indexing, mesh shaders, and asynchronous compute queues for unprecedented frame rates.',
    bullets: ['Sub-millisecond frame rendering latencies', 'Native support for NVIDIA DLSS 3.5 & AMD FSR 3', 'Hardware accelerated ray tracing reflections & GI'],
    gradient: 'from-blue-600/30 to-cyan-500/20',
  },
  {
    icon: Boxes,
    title: 'Visual Shader Graph & Material Editor',
    subtitle: 'Node-based visual scripting for complex materials',
    description: 'Create photorealistic PBR materials, volumetric clouds, skin shaders, and custom HLSL/GLSL pixel shaders without writing code.',
    bullets: ['Live 3D viewport preview with real-time lighting', 'Modular node templates and visual function graphs', 'Automatic GPU code optimization compiler'],
    gradient: 'from-cyan-500/30 to-blue-600/20',
  },
  {
    icon: Users,
    title: 'Distributed Multiplayer Networking',
    subtitle: 'Client-side prediction with authority server architecture',
    description: 'Out-of-the-box multiplayer framework built on custom UDP sockets. Features netcode serialization, server-reconciled movement, and lobby matchmaking.',
    bullets: ['Built-in rollback netcode for fast-paced action games', 'Cross-platform server sync (PC, Console, Mobile)', 'Dedicated server headless build pipeline'],
    gradient: 'from-blue-500/30 to-indigo-600/20',
  },
  {
    icon: Code2,
    title: 'C++20 & C# 12 Hot-Reload Scripting',
    subtitle: 'Ultimate flexibility with lightning fast iteration speeds',
    description: 'Code your game logic in modern C++20 for maximum execution speed, or use C# 12 with full IDE autocomplete and instant assembly hot-swapping.',
    bullets: ['Instant live edit without restarting the editor preview', 'Comprehensive entity-component system (ECS)', 'Visual Studio & VS Code integration extension'],
    gradient: 'from-indigo-600/30 to-cyan-500/20',
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      
      {/* Header Banner */}
      <div className="text-center space-y-4 max-w-3xl mx-auto pt-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-400/40">
          <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="text-xs font-bold tracking-[0.2em] text-[#00f0ff] uppercase">ENGINE CAPABILITIES</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tight">
          Next-Gen Game <span className="text-gradient-blue">Engine Features</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Discover the technology powering the next generation of interactive 3D worlds, AAA visual experiences, and high-framerate action games.
        </p>
      </div>

      {/* Feature Deep Dive Grid */}
      <div className="space-y-12">
        {detailedFeatures.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <div
              key={idx}
              className="glass-panel rounded-3xl p-8 sm:p-10 border border-cyan-500/30 relative overflow-hidden group hover:border-cyan-400 transition-all duration-500 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
            >
              {/* Ambient backdrop */}
              <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-br ${feat.gradient} rounded-full blur-3xl opacity-30 group-hover:opacity-60 transition-opacity`} />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-400/40 text-cyan-300">
                      <Icon className="w-7 h-7" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white tracking-wide">{feat.title}</h2>
                      <span className="text-xs font-semibold text-cyan-400 tracking-wider uppercase">{feat.subtitle}</span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{feat.description}</p>
                  <ul className="space-y-2 pt-2">
                    {feat.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-center gap-2 text-xs font-medium text-slate-200">
                        <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-4 flex justify-center">
                  <div className="w-full aspect-video rounded-2xl bg-slate-950/80 border border-cyan-500/20 p-6 flex flex-col items-center justify-center text-center space-y-3 group-hover:border-cyan-400/50 transition">
                    <Zap className="w-10 h-10 text-cyan-400 animate-pulse" />
                    <span className="text-xs font-bold text-slate-300">REAL-TIME MONITOR</span>
                    <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-500/30">
                      144 FPS @ 4K ULTRA
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA Bottom Box */}
      <div className="glass-panel rounded-3xl p-8 sm:p-12 text-center border border-cyan-400/30 bg-gradient-to-r from-blue-950/40 via-slate-950 to-cyan-950/40 space-y-6">
        <h2 className="text-2xl sm:text-3xl font-black text-white">READY TO TEST CRYVEX STUDIO?</h2>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
          Start building your dream game today. Download the community edition free for projects up to $250k revenue.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/pricing" className="glow-blue-btn px-8 py-3.5 rounded-xl text-xs font-bold text-white tracking-wider border border-cyan-400/30">
            VIEW PRICING & LICENSES
          </Link>
        </div>
      </div>
    </div>
  );
}
