import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const navigate = useNavigate();
  
  // States for handling UI
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', msg: '' });

  // State for Form Data (Must match Spring Boot User model field names)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: ''
  });

  // Dynamically get the API URL (Works for Localhost and Railway Cloud)
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

  // Handle Form Submission
  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', msg: '' });

    try {
      // POST request to Spring Boot
      const response = await axios.post(`${API_BASE_URL}/api/users/register`, formData);
      
      if (response.data) {
        setStatus({ 
          type: 'success', 
          msg: 'Registration Successful! Redirecting to login...' 
        });
        
        // Auto-redirect to login page after 2 seconds
        setTimeout(() => navigate('/login'), 2000);
      }
    } catch (error) {
      console.error("Connection Error:", error);
      
      // Detailed error messages
      if (!error.response) {
        setStatus({ 
          type: 'error', 
          msg: 'Server is down. Make sure Spring Boot is running.' 
        });
      } else {
        setStatus({ 
          type: 'error', 
          msg: error.response.data.message || 'Registration failed. Try again.' 
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6 pt-20">
      <motion.div 
        initial={{ y: 20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        className="max-w-md w-full bg-white p-10 rounded-[2.5rem] shadow-2xl border border-slate-100"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black text-slate-900 mb-2 uppercase tracking-tighter">Join Aavatar</h2>
          <p className="text-slate-500 text-sm italic">"Your trusted guide, every step of the way"</p>
        </div>

        {/* Status Notification Box */}
        {status.msg && (
          <motion.div 
            initial={{ scale: 0.9 }} 
            animate={{ scale: 1 }} 
            className={`mb-6 p-4 rounded-2xl flex items-center gap-3 text-sm font-bold ${
              status.type === 'success' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
            }`}
          >
            {status.type === 'success' ? <CheckCircle size={18}/> : <AlertCircle size={18}/>}
            {status.msg}
          </motion.div>
        )}

        <form className="space-y-4" onSubmit={handleRegister}>
          {/* Full Name Input */}
          <div className="relative">
            <User className="absolute left-4 top-4 text-slate-400" size={18} />
            <input 
              required 
              name="fullName" 
              value={formData.fullName} 
              onChange={handleChange}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-[#E31B23] transition-all" 
              placeholder="Full Name" 
            />
          </div>

          {/* Email Input */}
          <div className="relative">
            <Mail className="absolute left-4 top-4 text-slate-400" size={18} />
            <input 
              required 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-[#E31B23] transition-all" 
              placeholder="Email Address" 
            />
          </div>

          {/* Password Input */}
          <div className="relative">
            <Lock className="absolute left-4 top-4 text-slate-400" size={18} />
            <input 
              required 
              type="password" 
              name="password" 
              value={formData.password} 
              onChange={handleChange}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-[#E31B23] transition-all" 
              placeholder="Create Password" 
            />
          </div>
          
          {/* Submit Button */}
          <button 
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-[#E31B23] text-white rounded-2xl font-black text-sm tracking-widest shadow-lg shadow-rose-200 hover:bg-rose-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" /> : "REGISTER NOW"}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-slate-500 font-medium">
          Already a member? 
          <Link to="/login" className="text-[#E31B23] font-bold hover:underline ml-1">
            Sign In
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;