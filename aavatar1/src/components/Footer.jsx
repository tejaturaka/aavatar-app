import React from 'react';
import { Facebook, Twitter, Instagram, Sparkles } from 'lucide-react';

const Footer = () => (
  <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-12">
      <div className="col-span-2">
        <div className="flex items-center gap-2 mb-6 text-[#E31B23]">
          <Sparkles size={24} />
          <span className="text-xl font-black tracking-tighter text-gray-900">AAVATAR</span>
        </div>
        <p className="text-gray-500 max-w-sm mb-6 italic">
          Career • Business • Emotional • Spiritual Support
        </p>
        <div className="flex gap-4">
          <Facebook className="text-gray-400 hover:text-[#E31B23] cursor-pointer transition-colors" size={20}/>
          <Twitter className="text-gray-400 hover:text-[#E31B23] cursor-pointer transition-colors" size={20}/>
          <Instagram className="text-gray-400 hover:text-[#E31B23] cursor-pointer transition-colors" size={20}/>
        </div>
      </div>
      <div>
        <h4 className="font-bold mb-6">Services</h4>
        <ul className="space-y-4 text-gray-500 text-sm">
          <li>Skill Training</li>
          <li>Digital Growth</li>
          <li>Emotional Wellness</li>
          <li>Spiritual Guidance</li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-6">Company</h4>
        <ul className="space-y-4 text-gray-500 text-sm">
          <li>About Us</li>
          <li>Our Mission</li>
          <li>Privacy Policy</li>
          <li>Contact</li>
        </ul>
      </div>
    </div>
    <div className="text-center text-xs text-gray-400 border-t border-gray-50 pt-8">
      © 2026 Aavatar Platform. "Your trusted guide — every step of the way."
    </div>
  </footer>
);

export default Footer;