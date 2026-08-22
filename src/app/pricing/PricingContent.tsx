'use client';

import React, { useState } from 'react';
import { Check, Zap, Shield, Sparkles, Building2, Crown } from 'lucide-react';
import DownloadModal from '@/components/DownloadModal';

const plans = [
  {
    name: 'COMMUNITY',
    price: '$0',
    sub: 'Forever Free',
    royalty: '0% Royalty up to $250k Lifetime Revenue',
    desc: 'Perfect for indie developers, game jam participants, and students learning game architecture.',
    icon: Sparkles,
    features: [
      'Full Engine Source & C++ SDK',
      'Vulkan 1.3 & DirectX 12 Renderers',
      'Complete Shader Graph Editor',
      'Community Discord Support',
      'Single-player & Local Co-op Tools',
    ],
    cta: 'DOWNLOAD COMMUNITY',
    highlighted: false,
  },
  {
    name: 'PRO STUDIO',
    price: '$49',
    sub: 'per seat / month',
    royalty: '2.5% Royalty on revenue above $1,000,000',
    desc: 'Designed for professional indie teams and AA game studios releasing commercial titles.',
    icon: Zap,
    features: [
      'Everything in Community tier',
      'Dedicated Multiplayer Netcode Server',
      'Console Porting SDK (PS5, Xbox Series X, Switch)',
      'NVIDIA DLSS 3.5 & Ray Tracing Priority Support',
      '24/7 Priority Support Desk',
    ],
    cta: 'START 30-DAY PRO TRIAL',
    highlighted: true,
  },
  {
    name: 'ENTERPRISE',
    price: 'CUSTOM',
    sub: 'Custom Licensing',
    royalty: '0% Royalty Options Available',
    desc: 'Tailored for AAA studios, simulation companies, and custom engine modifications.',
    icon: Building2,
    features: [
      'Everything in Pro Studio tier',
      'Full Engine Source Code License',
      'On-Premise Engine Engineer Support',
      'Custom Render Pipeline Development',
      'Custom SLA & Legal Indemnification',
    ],
    cta: 'CONTACT ENTERPRISE SALES',
    highlighted: false,
  },
];

export default function PricingContent() {
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      
      {/* Title */}
      <div className="text-center space-y-4 max-w-3xl mx-auto pt-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-400/40">
          <Crown className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-bold tracking-[0.2em] text-[#00f0ff] uppercase">TRANSPARENT LICENSING</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tight">
          Simple, Developer-Friendly <span className="text-gradient-blue">Pricing</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-300">
          No hidden fees, no per-user microtransactions. Free to start, pay only when your game succeeds.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {plans.map((p, idx) => {
          const Icon = p.icon;
          return (
            <div
              key={idx}
              className={`glass-panel rounded-3xl p-8 border flex flex-col justify-between relative transition-all duration-300 ${
                p.highlighted
                  ? 'border-cyan-400 shadow-[0_0_50px_rgba(0,112,243,0.3)] bg-gradient-to-b from-[#0a1838]/80 to-[#04091a]/90 scale-105 z-10'
                  : 'border-cyan-500/20 hover:border-cyan-400/60'
              }`}
            >
              {p.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-cyan-400 text-black text-[10px] font-black tracking-widest px-4 py-1 rounded-full uppercase shadow-[0_0_10px_#00f0ff]">
                  MOST POPULAR FOR STUDIOS
                </div>
              )}

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-400/30">
                    <Icon className="w-6 h-6 text-cyan-300" />
                  </div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{p.name}</span>
                </div>

                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black text-white">{p.price}</span>
                    <span className="text-xs text-slate-400">{p.sub}</span>
                  </div>
                  <p className="text-[11px] font-semibold text-cyan-400 mt-1">{p.royalty}</p>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">{p.desc}</p>

                <div className="pt-4 border-t border-slate-800 space-y-3">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">What&apos;s Included:</span>
                  <ul className="space-y-2.5">
                    {p.features.map((f, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2.5 text-xs text-slate-200">
                        <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-8">
                <button
                  onClick={() => setDownloadModalOpen(true)}
                  className={`w-full py-3.5 rounded-xl text-xs font-bold tracking-wider transition ${
                    p.highlighted
                      ? 'glow-blue-btn text-white border border-cyan-400/40'
                      : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 hover:border-cyan-400/40'
                  }`}
                >
                  {p.cta}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <DownloadModal isOpen={downloadModalOpen} onClose={() => setDownloadModalOpen(false)} />
    </div>
  );
}
