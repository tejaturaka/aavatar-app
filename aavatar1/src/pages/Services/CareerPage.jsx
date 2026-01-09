import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Users, CheckCircle, ArrowRight, Target } from 'lucide-react';

const CareerPage = () => {
  return (
    <div className="pt-20 bg-white">
      {/* 1. HERO SECTION WITH FULL IMAGE VISIBILITY */}
      <section className="relative h-[60vh] flex items-center overflow-hidden bg-slate-900">
        <img 
          src="https://images.unsplash.com/photo-1521791136064-7986c2923216?q=80&w=2000&auto=format&fit=crop" 
          className="absolute inset-0 w-full h-full object-cover opacity-50" 
          alt="Career Guidance Hero"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/60 to-transparent" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -50 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="text-[#E31B23] font-black uppercase tracking-[0.4em] text-xs mb-4 block">Professional Excellence</span>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight uppercase tracking-tighter">
              Shape Your <span className="text-[#E31B23]">Future.</span>
            </h1>
            <p className="text-xl text-slate-300 mt-6 leading-relaxed">
              Direct mentorship from industry leaders and HR experts to help you grow into the best version of yourself.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. THE HR EXPERTISE CONTENT SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            
            {/* Image Block - Guaranteed Visibility */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -top-6 -left-6 w-64 h-64 bg-rose-100 rounded-full blur-3xl opacity-30" />
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop" 
                className="rounded-[3rem] shadow-2xl w-full h-[550px] object-cover relative z-10" 
                alt="HR Mentors"
              />
              <div className="absolute -bottom-8 -right-8 bg-[#0F172A] p-8 rounded-3xl shadow-2xl z-20 hidden md:block border border-white/10">
                <p className="text-4xl font-black text-[#E31B23] mb-1">85%</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">Success Rate</p>
              </div>
            </motion.div>

            {/* Text Block */}
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight uppercase tracking-tighter">
                Experts from HR <br/>At Your Service
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Aavatar brings together experts from HR to guide students and job seekers. We understand that life is not just about work; it's about confidence, clarity, and inner strength.
              </p>
              
              <div className="grid gap-6">
                {[
                  { title: "Mock Interviews", icon: Users },
                  { title: "Resume Building", icon: GraduationCap },
                  { title: "Placement Leads", icon: Target },
                  { title: "Career Mapping", icon: Briefcase }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-[#E31B23] transition-colors">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#E31B23] shadow-sm group-hover:scale-110 transition-transform">
                      <item.icon size={24} />
                    </div>
                    <span className="font-black text-slate-800 uppercase tracking-wide text-sm">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FINAL STATEMENT - YOU ARE NEVER ALONE */}
      <section className="py-24 bg-[#0F172A] text-white relative overflow-hidden text-center">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl md:text-5xl font-black mb-8 italic">"At Aavatar, you are never alone."</h3>
            <p className="text-xl text-slate-400 mb-12">
              We stand with you as your mentor, your supporter, and your trusted guide — every step of the way.
            </p>
            <div className="w-20 h-1 bg-[#E31B23] mx-auto rounded-full"></div>
          </motion.div>
        </div>
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#E31B23] blur-[120px] opacity-10" />
      </section>
    </div>
  );
};

export default CareerPage;