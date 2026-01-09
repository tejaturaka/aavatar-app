import React from 'react';
import { Send, Phone, Mail } from 'lucide-react';

const Contact = () => (
  <div className="pt-32 pb-20 bg-white">
    <div className="max-w-4xl mx-auto px-6 text-center">
      <h1 className="text-5xl font-black mb-8 uppercase tracking-tighter text-slate-900">Get in Touch</h1>
      <p className="text-xl text-slate-500 mb-16 max-w-2xl mx-auto">Facing stress or seeking direction? Reach out to us. We give you the right people at the right time.</p>
      
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        <div className="p-10 bg-slate-50 rounded-[2.5rem] border border-slate-100 flex flex-col items-center">
          <Mail className="text-[#E31B23] mb-4" />
          <h3 className="font-bold">support@aavatar.com</h3>
        </div>
        <div className="p-10 bg-slate-50 rounded-[2.5rem] border border-slate-100 flex flex-col items-center">
          <Phone className="text-[#E31B23] mb-4" />
          <h3 className="font-bold">+91 98765 43210</h3>
        </div>
      </div>

      <form className="space-y-4 max-w-xl mx-auto">
        <input className="w-full p-5 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-[#E31B23]" placeholder="Your Name" />
        <textarea className="w-full p-5 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-[#E31B23] h-40" placeholder="How can we help you?" />
        <button className="w-full py-5 bg-[#E31B23] text-white rounded-2xl font-black flex items-center justify-center gap-3">
          Send Message <Send size={18}/>
        </button>
      </form>
    </div>
  </div>
);
export default Contact;