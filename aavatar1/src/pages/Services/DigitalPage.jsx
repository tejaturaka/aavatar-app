import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Globe, Zap, Target, Rocket } from 'lucide-react';

const DigitalPage = () => {
  return (
    <div className="pt-24 bg-white">
      {/* High-Tech Hero */}
      <section className="bg-[#0F172A] py-24 px-6 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#E31B23]/10 blur-[120px] rounded-full"></div>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <Sparkles className="text-[#E31B23] mb-6" size={40} />
            <h1 className="text-5xl md:text-7xl font-black mb-6 uppercase tracking-tighter leading-tight">
              Digital <span className="text-[#E31B23]">Success</span> & Innovation.
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed mb-10">
              Aavatar brings together experts from digital marketing to give you the right tools and the right people at the right time. Build your business with modern strategies.
            </p>
          </motion.div>
          <div className="relative">
             <img 
               src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=90" 
               className="rounded-[3rem] shadow-2xl border-4 border-white/5 h-[500px] object-cover" 
               alt="Digital Marketing"
             />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Globe, title: "Market Growth", bg: "bg-blue-50", color: "text-blue-600" },
            { icon: Zap, title: "Right Tools", bg: "bg-amber-50", color: "text-amber-600" },
            { icon: Target, title: "Strategic SEO", bg: "bg-purple-50", color: "text-purple-600" },
            { icon: Rocket, title: "Scaling Up", bg: "bg-emerald-50", color: "text-emerald-600" }
          ].map((item, i) => (
            <div key={i} className={`${item.bg} p-10 rounded-[2.5rem] text-center border border-white shadow-sm hover:scale-105 transition-all`}>
              <item.icon className={`mx-auto mb-4 ${item.color}`} size={44} />
              <h4 className="font-black text-slate-800 uppercase tracking-widest text-[10px]">{item.title}</h4>
            </div>
          ))}
        </div>
        <div className="mt-20 p-12 bg-slate-950 rounded-[3rem] text-center text-white">
           <h3 className="text-3xl font-black mb-6">"Our platform is built for entrepreneurs who want to improve their life in a meaningful way."</h3>
           <p className="text-slate-400">Personalized support with a modern + divine touch.</p>
        </div>
      </section>
    </div>
  );
};

export default DigitalPage;