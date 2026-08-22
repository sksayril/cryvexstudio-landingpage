'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, Download, ChevronRight } from 'lucide-react';
import DownloadModal from './DownloadModal';

const navItems = [
  { name: 'HOME', href: '/' },
  { name: 'FEATURES', href: '/features' },
  { name: 'TECHNOLOGY', href: '/technology' },
  { name: 'SHOWCASE', href: '/showcase' },
  { name: 'DOCUMENTATION', href: '/documentation' },
  { name: 'PRICING', href: '/pricing' },
  { name: 'CONTACT', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-[#040814]/80 border-b border-cyan-500/20 shadow-[0_4px_30px_rgba(0,112,243,0.15)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/images/logo.jpg"
                alt="Cryvex Studio Logo"
                fill
                sizes="44px"
                className="object-contain rounded-lg shadow-[0_0_15px_rgba(0,240,255,0.4)]"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-wider text-white flex items-center gap-1">
                CRYVEX <span className="text-[#00f0ff] text-2xl font-black">X</span>
              </span>
              <span className="text-[10px] tracking-[0.3em] font-semibold text-cyan-400 -mt-1 uppercase">
                Studio
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-3">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative px-3 py-2 text-xs xl:text-sm font-semibold tracking-wider transition-all duration-300 ${
                    isActive
                      ? 'text-[#00f0ff] font-bold'
                      : 'text-slate-300 hover:text-white hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.8)]'
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-[#0070f3] to-[#00f0ff] rounded-full shadow-[0_0_10px_#00f0ff]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Button */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => setDownloadModalOpen(true)}
              className="glow-blue-btn px-5 py-2.5 rounded-lg text-xs font-bold tracking-wider text-white flex items-center gap-2 group border border-cyan-400/30"
            >
              <Download className="w-4 h-4 text-cyan-300 group-hover:animate-bounce" />
              GET STARTED
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white bg-slate-900/60 border border-cyan-500/20"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-cyan-400" /> : <Menu className="w-6 h-6 text-cyan-400" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#060c1e] border-b border-cyan-500/20 px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top-4 duration-300">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-cyan-500/10 text-[#00f0ff] border border-cyan-500/30'
                      : 'text-slate-300 hover:bg-slate-800/40 hover:text-white'
                  }`}
                >
                  <span>{item.name}</span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </Link>
              );
            })}
            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setDownloadModalOpen(true);
                }}
                className="w-full glow-blue-btn py-3 rounded-lg text-xs font-bold tracking-wider text-white flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4 text-cyan-300" />
                GET STARTED
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Download Modal Trigger */}
      <DownloadModal isOpen={downloadModalOpen} onClose={() => setDownloadModalOpen(false)} />
    </>
  );
}
