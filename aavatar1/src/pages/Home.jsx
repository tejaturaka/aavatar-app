import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Rocket, Heart, Sparkles, Brain, GraduationCap, 
  Briefcase, Target, ShieldCheck, Zap, ArrowUpRight 
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';

// Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';

const LOGO_URL = "https://aavatar.co.uk/wp-content/uploads/2025/12/cropped-unnamed-removebg-preview.png";

const backgroundImages = [
  "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1920&q=90",
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1920&q=80"
];

const Home = () => {
  return (
    <div className="w-full bg-white selection:bg-rose-100 selection:text-rose-600">
      
      {/* 1. IMMERSIVE HERO SECTION (1.5s Pacing) */}
      <section className="relative w-full h-screen min-h-[750px] flex items-center overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <Swiper
            modules={[Autoplay, EffectFade]}
            effect="fade"
            speed={1000}
            autoplay={{ delay: 1500, disableOnInteraction: false }}
            className="h-full w-full"
          >
            {backgroundImages.map((img, i) => (
              <SwiperSlide key={i}>
                <motion.div 
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.5 }}
                  className="h-full w-full bg-cover bg-no-repeat opacity-50" 
                  style={{ backgroundImage: `url(${img})`, backgroundPosition: 'center 20%' }} 
                />
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/40 to-transparent z-10" />
        </div>

        <div className="relative z-20 px-6 lg:px-24 w-full max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            {/* HERO LOGO - HIGH BRIGHTNESS */}
            <motion.img 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              src={LOGO_URL} 
              alt="Aavatar Logo" 
              className="h-20 md:h-28 mb-10 drop-shadow-[0_10px_20px_rgba(227,27,35,0.3)] filter brightness-200 contrast-125 object-contain"
            />

            <div className="flex items-center gap-3 mb-8">
               <span className="w-12 h-[2px] bg-[#E31B23]"></span>
               <span className="text-[11px] font-black tracking-[0.4em] text-white uppercase bg-white/10 backdrop-blur-md px-4 py-1 rounded-full border border-white/20">
                 Professional & Trustworthy
               </span>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black text-white leading-none mb-4 uppercase tracking-tighter">
              Transforming <br /> <span className="text-[#E31B23]">Skills.</span>
            </h1>
            <h2 className="text-4xl md:text-7xl font-light text-slate-300 italic mb-12 tracking-tight">
              Shaping your future careers.
            </h2>
            
            <div className="flex flex-wrap gap-6">
              <Link to="/register" className="px-10 py-5 bg-[#E31B23] text-white rounded-full font-black text-sm tracking-widest hover:bg-rose-700 transition-all shadow-xl shadow-rose-900/40 group flex items-center gap-3">
                 SIGN UP TODAY <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="px-10 py-5 bg-white/5 backdrop-blur-lg border border-white/20 text-white rounded-full font-black text-sm tracking-widest hover:bg-white/10 transition-all">
                 EXPLORE MORE
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CORE PILLARS SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-end mb-16">
            <div className="lg:col-span-8">
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight uppercase tracking-tighter">
                A Unique Platform Designed <br /> to Support Your Journey
              </h2>
            </div>
            <div className="lg:col-span-4">
              <p className="text-lg text-slate-500 leading-relaxed border-l-4 border-[#E31B23] pl-6 py-2">
                HR, Digital, Wellness, and Spiritual Learning — integrated guidance for a meaningful life.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Rocket, title: "Career", path: "/career", bg: "bg-blue-50", color: "text-blue-600" },
              { icon: Sparkles, title: "Digital", path: "/digital", bg: "bg-purple-50", color: "text-purple-600" },
              { icon: Heart, title: "Wellness", path: "/wellness", bg: "bg-rose-50", color: "text-[#E31B23]" },
              { icon: Brain, title: "Spiritual", path: "/spiritual", bg: "bg-amber-50", color: "text-amber-600" }
            ].map((item, i) => (
              <Link to={item.path} key={i}>
                <motion.div 
                  whileHover={{ y: -10 }} 
                  className={`${item.bg} h-64 p-8 rounded-[2rem] flex flex-col justify-between border border-white shadow-sm cursor-pointer group transition-all`}
                >
                  <div className={`${item.color} w-12 h-12 rounded-xl flex items-center justify-center bg-white shadow-sm`}>
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 uppercase tracking-widest text-xs mb-2">{item.title}</h4>
                    <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 group-hover:text-slate-900 transition-colors">
                        VIEW DETAILS <ArrowUpRight size={14} />
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. COLORFUL GOALS GRID */}
      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl font-black mb-4 uppercase tracking-tight text-slate-900 font-sans">Built for Every Goal</h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto italic">"Helping you grow into the best version of yourself."</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto px-6">
           {[
             { title: "Students", icon: GraduationCap, color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-100", desc: "Foundations for future careers." },
             { title: "Job Seekers", icon: Briefcase, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100", desc: "HR guidance for placements." },
             { title: "Entrepreneurs", icon: Rocket, color: "text-purple-600", bg: "bg-purple-50", border: "border-purple-100", desc: "Growth for modern businesses." },
             { title: "Professionals", icon: Target, color: "text-rose-600", bg: "bg-rose-50", border: "border-rose-100", desc: "Wellness and leadership strength." }
           ].map((box, i) => (
             <motion.div 
              key={i} 
              whileHover={{ y: -5, scale: 1.02 }}
              className={`${box.bg} ${box.border} p-10 rounded-[2.5rem] border-2 shadow-sm transition-all group overflow-hidden relative`}
             >
                <div className={`absolute -right-4 -top-4 opacity-5 ${box.color}`}><box.icon size={120} /></div>
                <box.icon className={`${box.color} mb-6`} size={32} />
                <h4 className="text-xl font-black mb-3 text-slate-900">{box.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed font-medium mb-6">{box.desc}</p>
                <div className={`w-8 h-[2px] ${box.color.replace('text', 'bg')}`}></div>
             </motion.div>
           ))}
        </div>
      </section>

      {/* 4. SUCCESS METRICS SECTION */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative order-2 lg:order-1">
             <img 
               src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80" 
               className="rounded-[3rem] shadow-2xl w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-700" 
               alt="Aavatar Impact"
             />
          </div>
          <div className="order-1 lg:order-2">
            <span className="text-[#E31B23] font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">Our Impact</span>
            <h2 className="text-4xl md:text-5xl font-black mb-10 leading-tight uppercase tracking-tighter">Proven Excellence</h2>
            <div className="space-y-12">
               <div>
                  <div className="flex justify-between items-end mb-4">
                    <span className="font-bold text-slate-800 uppercase tracking-widest text-[11px]">Student Success Rate</span>
                    <span className="text-4xl font-black text-[#E31B23]">85%</span>
                  </div>
                  <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div initial={{width: 0}} whileInView={{width: '85%'}} transition={{duration: 1.5, ease: "easeOut"}} className="h-full bg-[#E31B23]" />
                  </div>
               </div>
               <div>
                  <div className="flex justify-between items-end mb-4">
                    <span className="font-bold text-slate-800 uppercase tracking-widest text-[11px]">Placement Accuracy</span>
                    <span className="text-4xl font-black text-slate-900">75%</span>
                  </div>
                  <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div initial={{width: 0}} whileInView={{width: '75%'}} transition={{duration: 1.5, delay: 0.2, ease: "easeOut"}} className="h-full bg-slate-900" />
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. THE MENTORSHIP PROMISE (WHITE LOGO) */}
      <section className="py-32 bg-slate-950 text-white text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#E31B23]/10 blur-[150px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            {/* LOGO IN WHITE COLOR - FULL HD FILTER APPLIED */}
            <img 
              src={LOGO_URL} 
              alt="Aavatar White Logo" 
              className="h-28 md:h-36 w-auto mx-auto mb-10 filter brightness-0 invert"
              style={{ filter: 'brightness(0) invert(1)' }}
            />

            <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight uppercase tracking-tighter">
              You Are <span className="text-[#E31B23]">Never Alone.</span>
            </h2>
            <p className="text-2xl text-slate-300 font-light leading-relaxed mb-16 max-w-2xl mx-auto">
              We stand with you as your mentor, your supporter, and your trusted guide — every step of the way.
            </p>
            <Link to="/register" className="inline-flex items-center gap-4 px-14 py-6 bg-white text-[#0F172A] rounded-full font-black text-sm tracking-[0.2em] hover:bg-[#E31B23] hover:text-white transition-all duration-300 shadow-2xl">
              JOIN THE JOURNEY <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;