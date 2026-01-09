import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  // Official Logo URL
  const LOGO_URL = "https://aavatar.co.uk/wp-content/uploads/2025/12/cropped-unnamed-removebg-preview.png";

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        
        {/* --- BRANDING SECTION (Logo & Red Name) --- */}
        <Link to="/" className="flex items-center gap-4 group transition-all duration-300">
          <div className="relative flex items-center justify-center">
            {/* Subtle glow behind the logo */}
            <div className="absolute inset-0 bg-[#E31B23]/15 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <img 
              src={LOGO_URL} 
              alt="Aavatar Logo" 
              className="h-16 md:h-20 w-auto object-contain relative z-10 filter brightness-110 contrast-125 drop-shadow-[0_4px_10px_rgba(227,27,35,0.2)] transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          <div className="flex flex-col">
            {/* NAME CHANGED TO BRAND RED TO MATCH 'SKILLS.' TEXT */}
            <span className="text-3xl md:text-4xl font-black tracking-tighter text-[#E31B23] uppercase leading-none drop-shadow-sm transition-transform duration-300 group-hover:scale-105 origin-left">
              Aavatar
            </span>
            <span className="text-[10px] font-bold tracking-[0.4em] text-slate-500 uppercase mt-1 ml-0.5">
              Guidance & Growth
            </span>
          </div>
        </Link>
        
        <div className="hidden lg:flex items-center">
          {/* NAVIGATION LINKS */}
          <div className="flex items-center gap-8 mr-8">
            {[
              { name: 'Home', path: '/' },
              { name: 'About', path: '/about' },
              { name: 'Services', path: '/services' },
              { name: 'Contact Us', path: '/contact' },
            ].map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className={`text-sm font-black uppercase tracking-widest transition-colors ${
                  isActive(link.path) ? 'text-[#E31B23]' : 'text-slate-600 hover:text-[#E31B23]'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* VERTICAL DIVIDER */}
          <div className="h-8 w-px bg-slate-200 mr-8" />

          {/* AUTH BUTTONS */}
          <div className="flex items-center gap-5">
            <Link to="/login" className="text-sm font-black uppercase tracking-widest text-slate-900 hover:text-[#E31B23] transition-colors">
              Sign In
            </Link>
            <Link 
              to="/register" 
              className="bg-[#E31B23] text-white px-8 py-3 rounded-full font-black text-xs uppercase tracking-[0.2em] hover:bg-rose-700 shadow-lg shadow-rose-900/20 transition-all active:scale-95"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;