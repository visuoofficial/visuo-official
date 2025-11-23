import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-950" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Let's Build Something <br />
            <span className="text-visuo-500">Amazing Together</span>
          </h2>
          <p className="text-slate-400 text-lg mb-12 max-w-lg mx-auto">
            Have an idea? Ready to take your business to the next level? 
            Visuo is ready to help. Reach out to us directly via email.
          </p>

          <div className="grid md:grid-cols-3 gap-8 text-left justify-items-center">
            <div className="flex flex-col items-center text-center p-6 bg-slate-900/50 rounded-2xl border border-slate-800 hover:border-visuo-500/30 transition-all w-full">
              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center shrink-0 text-visuo-400 mb-4">
                <Mail className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white mb-1">Email Us</h4>
              <a href="mailto:visuoofficial@gmail.com" className="text-slate-400 hover:text-white transition-colors">
                visuoofficial@gmail.com
              </a>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-slate-900/50 rounded-2xl border border-slate-800 hover:border-visuo-500/30 transition-all w-full">
              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center shrink-0 text-indigo-400 mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white mb-1">Location</h4>
              <p className="text-slate-400">
                Global / Remote First
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-slate-900/50 rounded-2xl border border-slate-800 hover:border-visuo-500/30 transition-all w-full">
              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center shrink-0 text-purple-400 mb-4">
                <Phone className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white mb-1">Schedule a Call</h4>
              <p className="text-slate-400">
                Available Mon-Fri, 9am - 6pm EST
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};