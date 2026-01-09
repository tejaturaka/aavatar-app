import React from 'react';
import { Sparkles } from 'lucide-react';

const SpiritualPage = () => (
  <div className="pt-32 pb-24 bg-[#0F172A] text-white min-h-screen">
    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
      <div>
        <Sparkles className="text-amber-400 mb-6" size={48} />
        <h1 className="text-5xl font-black mb-8 leading-tight">Divine Touch for Inner Strength</h1>
        <p className="text-xl text-slate-300 leading-relaxed italic">"At Aavatar, you are never alone."</p>
        <p className="mt-6 text-slate-400">Seeking spiritual direction with care and professionalism? We stand with you as your mentor and supporter.</p>
      </div>
      <div className="rounded-[4rem] overflow-hidden shadow-2xl h-[550px] border-4 border-white/5">
        <img src="https://images.unsplash.com/photo-1528715471579-d1bcf0ba5e83?auto=format&fit=crop&w=800&q=80" 
          className="w-full h-full object-cover" style={{objectPosition: 'center 20%'}} alt="Spiritual" />
      </div>
    </div>
  </div>
);
export default SpiritualPage;