import React from 'react';
import type { Metadata } from 'next';
import { Cpu, Terminal, Layers, ShieldCheck, Zap, Server, Activity, Database } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Technology Stack & System Architecture',
  description: 'Deep dive into Cryvex Studio GPU command buffer dispatch, C++20 multi-threaded task graphs, and Jolt physics integration.',
};

const techItems = [
  {
    name: 'DirectX 12 Ultimate & Vulkan 1.3',
    category: 'Graphics Hardware API',
    desc: 'Native modern Low-Level Graphics API implementations with Mesh Shaders, Sampler Feedback, and Variable Rate Shading (VRS).',
  },
  {
    name: 'Hardware Ray Tracing Engine',
    category: 'Real-Time Lighting',
    desc: 'BVH structure acceleration with real-time global illumination (DDGI), ray-traced shadows, and ambient occlusion.',
  },
  {
    name: 'Lock-Free Multi-Threaded Task Graph',
    category: 'CPU Architecture',
    desc: 'Scales linearly across 64+ CPU cores. Asynchronous render pass dispatch, worker thread jobs, and audio thread prioritization.',
  },
  {
    name: 'Jolt Physics & PhysX 5 Integration',
    category: 'Physics & Simulation',
    desc: 'Simulate hundreds of thousands of rigid bodies, soft body cloth, fluid dynamics, and vehicle physics at 120Hz.',
  },
];

export default function TechnologyPage() {
  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      
      {/* Page Title */}
      <div className="text-center space-y-4 max-w-3xl mx-auto pt-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-400/40">
          <Cpu className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-bold tracking-[0.2em] text-[#00f0ff] uppercase">SYSTEM ARCHITECTURE</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tight">
          Engine <span className="text-gradient-blue">Technology Stack</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-300">
          Built for raw computational speed, low latency, and infinite scalability across modern PC and Console hardware.
        </p>
      </div>

      {/* Code & Architecture Visualizer */}
      <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-cyan-500/30 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-cyan-400 bg-cyan-950/60 px-3 py-1.5 rounded-lg border border-cyan-500/30">
            <Terminal className="w-4 h-4" /> C++20 Rendering Engine Loop
          </div>
          <h2 className="text-2xl font-bold text-white">Direct-to-GPU Command Buffer Submissions</h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Cryvex Studio bypasses high-level driver overhead by assembling Vulkan and DX12 command lists directly in parallel worker threads, enabling sub-0.5ms draw submission times.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
              <span className="text-xl font-bold text-[#00f0ff]">0.42 ms</span>
              <p className="text-[11px] text-slate-400">Frame Command Latency</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
              <span className="text-xl font-bold text-emerald-400">100,000+</span>
              <p className="text-[11px] text-slate-400">Instanced Mesh Objects</p>
            </div>
          </div>
        </div>

        {/* Code Snippet Display */}
        <div className="bg-[#030712] rounded-2xl border border-cyan-500/30 p-6 font-mono text-xs overflow-x-auto text-slate-300 shadow-2xl space-y-2">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-[11px] text-slate-400">
            <span className="text-cyan-400">// CryvexEngine PipelineInit.cpp</span>
            <span>Vulkan 1.3 / DX12</span>
          </div>
          <p><span className="text-purple-400">auto</span> engine = Cryvex::RenderEngine::<span className="text-blue-400">Create</span>(config);</p>
          <p>engine-&gt;<span className="text-yellow-400">EnableRayTracing</span>(&amp;bvhOptions);</p>
          <p>engine-&gt;<span className="text-yellow-400">SetTaskGraphWorkerThreads</span>(std::thread::hardware_concurrency());</p>
          <p className="text-slate-500">// Initialize GPU async compute queues</p>
          <p>engine-&gt;<span className="text-yellow-400">SubmitCommandBufferAsync</span>(ComputeQueueType::DirectX12);</p>
          <div className="pt-2 text-emerald-400 text-[11px]">
            ✓ Render Pipeline Initialized: 4K 144Hz Active
          </div>
        </div>
      </div>

      {/* Tech Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {techItems.map((item, idx) => (
          <div key={idx} className="glass-panel p-6 sm:p-8 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/60 transition space-y-3">
            <span className="text-[10px] font-bold tracking-widest text-cyan-400 uppercase bg-cyan-950/60 px-2.5 py-1 rounded border border-cyan-500/30">
              {item.category}
            </span>
            <h3 className="text-lg font-bold text-white">{item.name}</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
