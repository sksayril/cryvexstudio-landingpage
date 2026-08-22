'use client';

import React, { useState } from 'react';
import { Mail, MessageSquare, MapPin, Send, CheckCircle2, Disc as Discord } from 'lucide-react';

export default function ContactContent() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    studio: '',
    inquiry: 'General License Inquiry',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      
      {/* Title */}
      <div className="text-center space-y-4 max-w-3xl mx-auto pt-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-400/40">
          <MessageSquare className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-bold tracking-[0.2em] text-[#00f0ff] uppercase">GET IN TOUCH</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tight">
          Contact Cryvex <span className="text-gradient-blue">Engine Team</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-300">
          Have questions about engine integration, console devkits, custom licenses, or technical support? We are here to help.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Contact Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/20 space-y-6">
            <h3 className="text-xl font-bold text-white">Cryvex Studio Headquarters</h3>
            
            <div className="space-y-4 text-xs text-slate-300">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-400/30 text-cyan-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-bold text-white block">Office Address</span>
                  <span>777 Quantum Way, Suite 400, San Francisco, CA 94107</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-400/30 text-cyan-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-bold text-white block">Email Inquiries</span>
                  <span>support@cryvexstudio.com | devkits@cryvexstudio.com</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-400/30 text-cyan-400">
                  <Discord className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-bold text-white block">Developer Discord</span>
                  <span>Join 45,000+ active game developers on Discord</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7 glass-panel p-8 sm:p-10 rounded-3xl border border-cyan-500/30">
          {submitted ? (
            <div className="p-8 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
              <h3 className="text-xl font-bold text-white">Message Sent Successfully!</h3>
              <p className="text-xs text-slate-300">Our engine engineering team will review your message and reply within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-xl font-bold text-white">Developer Inquiry Form</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Alex Mercer"
                    className="w-full px-4 py-3 bg-slate-900/80 border border-slate-800 focus:border-cyan-400 rounded-xl text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Work Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@studio.com"
                    className="w-full px-4 py-3 bg-slate-900/80 border border-slate-800 focus:border-cyan-400 rounded-xl text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Studio / Company Name</label>
                <input
                  type="text"
                  value={formData.studio}
                  onChange={(e) => setFormData({ ...formData, studio: e.target.value })}
                  placeholder="Apex Interactive Studios"
                  className="w-full px-4 py-3 bg-slate-900/80 border border-slate-800 focus:border-cyan-400 rounded-xl text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Inquiry Topic</label>
                <select
                  value={formData.inquiry}
                  onChange={(e) => setFormData({ ...formData, inquiry: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-900/80 border border-slate-800 focus:border-cyan-400 rounded-xl text-xs text-white focus:outline-none"
                >
                  <option>General License Inquiry</option>
                  <option>Console Devkit Request (PS5 / Xbox)</option>
                  <option>Enterprise Custom Engine Development</option>
                  <option>Bug Report / Technical Support</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Message</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your game project, target platforms, and questions..."
                  className="w-full px-4 py-3 bg-slate-900/80 border border-slate-800 focus:border-cyan-400 rounded-xl text-xs text-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full glow-blue-btn py-4 rounded-xl text-xs font-bold text-white tracking-wider flex items-center justify-center gap-2 border border-cyan-400/40"
              >
                <Send className="w-4 h-4" />
                SEND INQUIRY TO CRYVEX TEAM
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
