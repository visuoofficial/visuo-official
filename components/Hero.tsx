import React from 'react';
import { MousePointer2 } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-visuo-600/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[128px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/50 border border-slate-700/50 mb-8 backdrop-blur-sm animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-xs font-medium text-slate-300 uppercase tracking-wider">Available for new projects</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-tight mb-8 tracking-tight">
          Crafting Digital <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-visuo-400 via-indigo-400 to-purple-400">
            Masterpieces
          </span>
        </h1>

        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Visuo is a premium creative agency dedicated to building immersive web experiences that elevate your brand and drive real business growth.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="px-8 py-4 bg-gradient-to-r from-visuo-600 to-indigo-600 hover:from-visuo-500 hover:to-indigo-500 text-white rounded-full font-bold text-lg transition-all shadow-lg shadow-visuo-900/20"
          >
            Contact Us
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#services"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 hover:text-white transition-colors animate-bounce"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <MousePointer2 className="w-5 h-5" />
      </a>
    </section>
  );
};