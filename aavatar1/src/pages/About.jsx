import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Heart, Sparkles, Users } from 'lucide-react';

const About = () => (
  <div className="pt-32 pb-20 bg-white">
    <div className="max-w-6xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-5xl font-black text-slate-900 mb-8 uppercase tracking-tighter">Our Mission</h1>
          <p className="text-xl text-slate-600 leading-relaxed mb-6 font-medium">
            At Aavatar, <span className="text-[#E31B23]">you are never alone.</span>
          </p>
          <p className="text-lg text-slate-500 leading-relaxed mb-8">
            We understand that life is not just about work or business. It is also about mental peace, confidence, clarity, and inner strength. That is why we bring together experts from HR, digital marketing, emotional support, and spiritual learning — all in one place.
          </p>
          <div className="flex items-center gap-4 p-6 bg-rose-50 rounded-[2rem] border border-rose-100">
            <Sparkles className="text-[#E31B23]" size={32} />
            <p className="text-slate-800 font-bold italic">"We stand with you as your mentor, supporter, and trusted guide."</p>
          </div>
        </motion.div>
        <div className="relative">
          <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" className="rounded-[3rem] shadow-2xl" alt="About Aavatar" />
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#E31B23] rounded-full blur-3xl opacity-20"></div>
        </div>
      </div>
    </div>
  </div>
);

export default About;