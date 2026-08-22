'use client';

import React, { useState } from 'react';
import { X, Download, ShieldCheck, Monitor, Terminal, Cpu, CheckCircle2 } from 'lucide-react';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DownloadModal({ isOpen, onClose }: DownloadModalProps) {
  const [downloadStarted, setDownloadStarted] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState<'win' | 'linux' | 'mac'>('win');

  if (!isOpen) return null;

  const handleDownload = () => {
    setDownloadStarted(true);
    setTimeout(() => {
      setDownloadStarted(false);
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#070e24] border border-cyan-500/30 rounded-2xl p-6 sm:p-8 shadow-[0_0_50px_rgba(0,112,243,0.3)] text-white overflow-hidden">
        
        {/* Decorative ambient glow */}
        <div className="absolute -top-20 -right-20 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800/60 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-xl">
            <Download className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white tracking-wide">Download Cryvex Studio Engine v2.4</h3>
            <p className="text-xs text-slate-400">Next-Generation Real-Time Engine (SDK & Editor)</p>
          </div>
        </div>

        {/* Platform Selection */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <button
            onClick={() => setSelectedPlatform('win')}
            className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition ${
              selectedPlatform === 'win'
                ? 'bg-cyan-500/15 border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.2)]'
                : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            <Monitor className="w-6 h-6" />
            <span className="text-xs font-bold">Windows x64</span>
            <span className="text-[10px] text-slate-400">DX12 / Vulkan</span>
          </button>

          <button
            onClick={() => setSelectedPlatform('linux')}
            className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition ${
              selectedPlatform === 'linux'
                ? 'bg-cyan-500/15 border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.2)]'
                : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            <Terminal className="w-6 h-6" />
            <span className="text-xs font-bold">Linux x64</span>
            <span className="text-[10px] text-slate-400">Vulkan 1.3</span>
          </button>

          <button
            onClick={() => setSelectedPlatform('mac')}
            className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition ${
              selectedPlatform === 'mac'
                ? 'bg-cyan-500/15 border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.2)]'
                : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            <Cpu className="w-6 h-6" />
            <span className="text-xs font-bold">macOS Silicon</span>
            <span className="text-[10px] text-slate-400">Metal 3</span>
          </button>
        </div>

        {/* System Requirements snippet */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 mb-6 text-xs space-y-2">
          <div className="font-semibold text-slate-300 flex items-center justify-between">
            <span>Minimum System Specs:</span>
            <span className="text-cyan-400 font-mono">Build 2026.8.23</span>
          </div>
          <p className="text-slate-400">GPU: DirectX 12 Ultimate / Vulkan 1.3 | VRAM: 6 GB+ | RAM: 16 GB</p>
        </div>

        {/* Action Button */}
        {downloadStarted ? (
          <div className="p-4 bg-emerald-950/40 border border-emerald-500/40 rounded-xl text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto animate-bounce" />
            <p className="text-sm font-bold text-emerald-300">CryvexStudio_v2.4_Installer.exe Download Started!</p>
            <p className="text-xs text-slate-400">Check your browser downloads. Free community engine license active.</p>
          </div>
        ) : (
          <button
            onClick={handleDownload}
            className="w-full glow-blue-btn py-4 rounded-xl text-sm font-bold tracking-wider text-white flex items-center justify-center gap-3 border border-cyan-400/40"
          >
            <Download className="w-5 h-5 text-cyan-300" />
            DOWNLOAD CRYVEX STUDIO ENGINE (1.8 GB)
          </button>
        )}

        <div className="mt-4 text-center flex items-center justify-center gap-2 text-[11px] text-slate-500">
          <ShieldCheck className="w-4 h-4 text-cyan-500" />
          <span>100% Virus-free signed binary. Includes C++ SDK, Shader Graph Editor & Demo Projects.</span>
        </div>
      </div>
    </div>
  );
}
