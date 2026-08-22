'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Code, Globe, Disc as Discord, MessageSquare, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-[#030611] border-t border-cyan-500/20 text-slate-400 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-10 h-10">
                <Image
                  src="/images/logo.jpg"
                  alt="Cryvex Studio"
                  fill
                  sizes="40px"
                  className="object-contain rounded-md"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-lg tracking-wider text-white">
                  CRYVEX <span className="text-[#00f0ff]">X</span>
                </span>
                <span className="text-[9px] tracking-[0.3em] font-semibold text-cyan-400 uppercase -mt-1">
                  Studio Engine
                </span>
              </div>
            </Link>
            <p className="text-xs text-slate-300 max-w-sm leading-relaxed">
              Cryvex Studio is a high-performance, real-time game engine crafted for AAA game developers, indie studios, and visual artists demanding zero-compromise performance.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/50 hover:text-cyan-400 transition" title="Source Code">
                <Code className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/50 hover:text-cyan-400 transition" title="Global Network">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/50 hover:text-cyan-400 transition" title="Discord Community">
                <Discord className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/50 hover:text-cyan-400 transition" title="Dev Forum">
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold tracking-widest text-white uppercase mb-4">Engine</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/features" className="hover:text-cyan-400 transition">Features</Link></li>
              <li><Link href="/technology" className="hover:text-cyan-400 transition">Vulkan & DX12</Link></li>
              <li><Link href="/showcase" className="hover:text-cyan-400 transition">AAA Showcase</Link></li>
              <li><Link href="/pricing" className="hover:text-cyan-400 transition">Licensing & Pricing</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs font-bold tracking-widest text-white uppercase mb-4">Resources</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/documentation" className="hover:text-cyan-400 transition">Documentation</Link></li>
              <li><a href="#" className="hover:text-cyan-400 transition flex items-center gap-1">C++ API Reference <ArrowUpRight className="w-3 h-3"/></a></li>
              <li><a href="#" className="hover:text-cyan-400 transition flex items-center gap-1">Shader Graph SDK <ArrowUpRight className="w-3 h-3"/></a></li>
              <li><a href="#" className="hover:text-cyan-400 transition">Release Notes v2.4</a></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="text-xs font-bold tracking-widest text-white uppercase mb-4">Support</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/contact" className="hover:text-cyan-400 transition">Developer Support</Link></li>
              <li><a href="#" className="hover:text-cyan-400 transition">Discord Server</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition">GitHub Discussions</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition">Report Engine Bug</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-300 gap-4">
          <p>© {new Date().getFullYear()} Cryvex Studio Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-cyan-400 transition">Privacy Policy</a>
            <a href="#" className="hover:text-cyan-400 transition">Terms of Service</a>
            <a href="#" className="hover:text-cyan-400 transition">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
