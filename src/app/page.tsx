'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Download, ChevronRight, Play, MousePointerClick, Sparkles } from 'lucide-react';
import FeatureGrid from '@/components/FeatureGrid';
import StatsBar from '@/components/StatsBar';
import StudioLogos from '@/components/StudioLogos';
import TrailerModal from '@/components/TrailerModal';
import DownloadModal from '@/components/DownloadModal';

export default function Home() {
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [downloadOpen, setDownloadOpen] = useState(false);

  return (
    <div className="relative min-h-screen overflow-hidden">
      
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex flex-col justify-between pt-12 pb-16 px-4 sm:px-6 lg:px-8">
        
        {/* Background Image Container with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-bg.jpg"
            alt="Cryvex Engine Sci-Fi World"
            fill
            sizes="100vw"
            priority
            className="object-cover object-center brightness-[0.7] contrast-[1.1]"
          />
          {/* Dark Glass Radial Overlays matching image1 */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#040814] via-[#040814]/60 to-transparent" />
          <div className="absolute inset-0 bg-radial-vignette opacity-80" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full my-auto py-12">
          <div className="max-w-3xl space-y-6">
            
            {/* Top Subheading Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-400/40 backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span className="text-[11px] sm:text-xs font-black tracking-[0.25em] text-[#00f0ff] uppercase">
                NEXT-GENERATION GAME ENGINE
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-1">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white uppercase leading-[1.05]">
                BUILD BEYOND <br />
                <span className="text-gradient-silver">LIMITS.</span>
              </h1>
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-[#00f0ff] uppercase leading-[1.05] drop-shadow-[0_0_35px_rgba(0,112,243,0.8)]">
                CREATE WITHOUT <br />
                BOUNDARIES.
              </h2>
            </div>

            {/* Sub-paragraph */}
            <p className="text-sm sm:text-base text-slate-200 max-w-xl font-normal leading-relaxed drop-shadow">
              Cryvex Studio is a powerful, flexible, and feature-rich game engine built for developers who want performance, freedom, and next-gen capabilities.
            </p>

            {/* CTA Action Row */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={() => setDownloadOpen(true)}
                className="glow-blue-btn px-7 py-4 rounded-xl text-xs sm:text-sm font-bold tracking-wider text-white flex items-center gap-3 border border-cyan-400/50 group"
              >
                <Download className="w-5 h-5 text-cyan-300 group-hover:animate-bounce" />
                DOWNLOAD ENGINE
              </button>

              <Link
                href="/features"
                className="px-6 py-4 rounded-xl text-xs sm:text-sm font-bold tracking-wider text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 hover:border-cyan-500/50 flex items-center gap-2 backdrop-blur-md transition-all group"
              >
                EXPLORE FEATURES
                <ChevronRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Watch Trailer Link */}
            <div className="pt-2">
              <button
                onClick={() => setTrailerOpen(true)}
                className="inline-flex items-center gap-3 text-xs sm:text-sm font-bold tracking-widest text-cyan-400 hover:text-white transition group cursor-pointer"
              >
                <div className="p-2.5 rounded-full bg-cyan-500/20 border border-cyan-400/40 group-hover:bg-cyan-500/40 group-hover:scale-110 transition">
                  <Play className="w-4 h-4 text-cyan-300 fill-cyan-300" />
                </div>
                <span>WATCH TRAILER</span>
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="relative z-10 flex items-center justify-center gap-2 text-[10px] sm:text-xs font-bold tracking-[0.3em] text-slate-400 uppercase pt-8">
          <div className="w-4 h-6 border-2 border-cyan-500/50 rounded-full flex items-start justify-center p-1">
            <div className="w-1 h-1.5 bg-cyan-400 rounded-full animate-bounce" />
          </div>
          <span>SCROLL TO EXPLORE</span>
        </div>
      </section>

      {/* 5 FEATURE CARDS GRID (Match image1) */}
      <FeatureGrid />

      {/* STATS BAR */}
      <StatsBar />

      {/* TRUSTED STUDIOS */}
      <StudioLogos />

      {/* MODALS */}
      <TrailerModal isOpen={trailerOpen} onClose={() => setTrailerOpen(false)} />
      <DownloadModal isOpen={downloadOpen} onClose={() => setDownloadOpen(false)} />
    </div>
  );
}
