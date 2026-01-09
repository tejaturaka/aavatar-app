import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Brain, ArrowRight } from 'lucide-react';

const Services = () => (
  <div className="pt-32 pb-24 bg-white">
    <div className="max-w-7xl mx-auto px-6 text-center">
      <h1 className="text-5xl font-black mb-16 uppercase tracking-tighter">Our Services</h1>
      <div className="grid md:grid-cols-2 gap-8">
        <Link to="/wellness" className="p-16 bg-rose-50 rounded-[3rem] border border-white shadow-sm hover:shadow-xl transition-all">
          <Heart className="text-[#E31B23] mx-auto mb-6" size={56} />
          <h2 className="text-2xl font-black mb-4 uppercase">Wellness Guidance</h2>
          <p className="text-slate-500 mb-8">Emotional support for mental peace and inner strength.</p>
          <span className="font-bold flex items-center justify-center gap-2">Explore <ArrowRight size={16}/></span>
        </Link>
        <Link to="/spiritual" className="p-16 bg-amber-50 rounded-[3rem] border border-white shadow-sm hover:shadow-xl transition-all">
          <Brain className="text-amber-600 mx-auto mb-6" size={56} />
          <h2 className="text-2xl font-black mb-4 uppercase">Spiritual Guidance</h2>
          <p className="text-slate-500 mb-8">Divine direction and modern touch for a meaningful life.</p>
          <span className="font-bold flex items-center justify-center gap-2">Explore <ArrowRight size={16}/></span>
        </Link>
      </div>
    </div>
  </div>
);
export default Services;