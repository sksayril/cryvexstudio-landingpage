'use client';

import React, { useState } from 'react';
import { BookOpen, Search, Terminal, FileText, Check } from 'lucide-react';

const docCategories = [
  { name: 'Quickstart Guide', count: '5 min read' },
  { name: 'Engine Installation & SDK', count: 'Setup' },
  { name: 'C++ API Reference', count: 'v2.4' },
  { name: 'Shader Graph Nodes', count: 'Visual Materials' },
  { name: 'Multiplayer Netcode', count: 'Networking' },
  { name: 'Physics & Collision', count: 'Jolt Physics' },
];

export default function DocContent() {
  const [activeTab, setActiveTab] = useState('Quickstart Guide');
  const [copied, setCopied] = useState(false);

  const codeSnippet = `# Quickstart: Initialize Cryvex Engine project
git clone https://github.com/cryvexstudio/cryvex-sdk.git
cd cryvex-sdk
cmake -B build -DCRYVEX_ENABLE_VULKAN=ON
cmake --build build --config Release
./bin/CryvexEditor --project="./MyFirstGame"`;

  const copyCode = () => {
    navigator.clipboard.writeText(codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      
      {/* Title & Search */}
      <div className="text-center space-y-4 max-w-3xl mx-auto pt-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-400/40">
          <BookOpen className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-bold tracking-[0.2em] text-[#00f0ff] uppercase">DOCUMENTATION & SDK HUB</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tight">
          Cryvex Developer <span className="text-gradient-blue">Docs</span>
        </h1>
        
        {/* Search Bar */}
        <div className="relative max-w-xl mx-auto pt-4">
          <Search className="absolute left-4 top-7 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search API reference, C++ functions, Shader nodes..."
            className="w-full pl-12 pr-4 py-3.5 bg-slate-900/80 border border-cyan-500/30 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition shadow-[0_0_20px_rgba(0,112,243,0.15)]"
          />
        </div>
      </div>

      {/* Docs Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Sidebar */}
        <div className="lg:col-span-4 space-y-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-3 mb-2">Guides & Manuals</h3>
          {docCategories.map((c) => (
            <button
              key={c.name}
              onClick={() => setActiveTab(c.name)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-semibold transition ${
                activeTab === c.name
                  ? 'bg-cyan-500/15 border border-cyan-400 text-cyan-300'
                  : 'bg-slate-900/50 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>{c.name}</span>
              </div>
              <span className="text-[10px] text-slate-500 font-mono">{c.count}</span>
            </button>
          ))}
        </div>

        {/* Right Content Area */}
        <div className="lg:col-span-8 glass-panel rounded-3xl p-8 border border-cyan-500/30 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <h2 className="text-2xl font-bold text-white">{activeTab}</h2>
            <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-500/30">
              SDK v2.4 Release
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Welcome to the official Cryvex Studio Developer Documentation. This guide covers project bootstrapping, C++ engine initialization routines, custom component authoring, and build pipeline setup.
          </p>

          {/* Code Block with Copy */}
          <div className="bg-[#030712] border border-cyan-500/30 rounded-xl p-4 relative group font-mono text-xs text-slate-300">
            <button
              onClick={copyCode}
              className="absolute top-3 right-3 px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-[11px] text-cyan-400 flex items-center gap-1 transition"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Terminal className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>
            <pre className="overflow-x-auto pt-2">{codeSnippet}</pre>
          </div>

          <div className="space-y-3 text-xs text-slate-300">
            <h4 className="font-bold text-white text-sm">Key Concepts</h4>
            <ul className="list-disc list-inside space-y-1.5 text-slate-400">
              <li>Entity Component System (ECS) handles memory-contiguous struct layouts for ultra-fast iteration.</li>
              <li>Scene Graph management automatically performs frustum and occlusion culling via GPU compute.</li>
              <li>Shader compilation targets SPIR-V and DXIL natively.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
