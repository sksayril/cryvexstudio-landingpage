'use client';

import React from 'react';
import { X, Play } from 'lucide-react';

interface TrailerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TrailerModal({ isOpen, onClose }: TrailerModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="relative w-full max-w-5xl bg-[#060c1d] border border-cyan-500/40 rounded-2xl overflow-hidden shadow-[0_0_80px_rgba(0,240,255,0.25)]">
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-cyan-500/20 bg-[#070e24]">
          <div className="flex items-center gap-3">
            <Play className="w-5 h-5 text-cyan-400 fill-cyan-400" />
            <h3 className="font-bold text-white tracking-wide text-sm sm:text-base">
              Cryvex Studio - Official 4K Tech Demo Trailer
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Video Embed */}
        <div className="relative aspect-video w-full bg-black">
          <iframe
            className="w-full h-full"
            src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&mute=0"
            title="Cryvex Studio Official Tech Trailer"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Trailer Footer Info */}
        <div className="px-6 py-4 bg-[#050a1a] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 border-t border-cyan-500/10">
          <span>Captured in real-time at 4K 120 FPS on Cryvex Engine v2.4</span>
          <span className="text-cyan-400 font-mono">DirectX 12 Ultimate / Vulkan 1.3</span>
        </div>
      </div>
    </div>
  );
}
