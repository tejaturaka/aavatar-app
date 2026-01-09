import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sun, Umbrella } from 'lucide-react';

const WellnessPage = () => (
  <div className="pt-32 pb-24 bg-rose-50/20">
    <div className="max-w-4xl mx-auto px-6 text-center">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        <Heart className="text-[#E31B23] mx-auto mb-6" size={56} />
        <h1 className="text-5xl font-black mb-8">Emotional Wellness</h1>
        <p className="text-xl text-slate-600 leading-relaxed mb-12">
          Life is also about mental peace, confidence, clarity, and inner strength. Aavatar brings together emotional support experts to help you face stress with care.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
           <img src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400" className="w-64 h-80 object-cover rounded-[3rem] shadow-2xl" alt="Wellness 1"/>
           <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=400" className="w-64 h-80 object-cover rounded-[3rem] shadow-2xl mt-12" alt="Wellness 2"/>
        </div>
      </motion.div>
    </div>
  </div>
);
export default WellnessPage;