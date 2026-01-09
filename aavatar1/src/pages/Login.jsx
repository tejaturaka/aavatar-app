import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, Sparkles, Loader2, AlertCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post("http://localhost:8080/api/users/login", formData);
      
      if (response.data) {
        // Store user info in localStorage (Optional)
        localStorage.setItem("user", JSON.stringify(response.data));
        
        // Redirect to Home page after successful login
        navigate('/');
      }
    } catch (err) {
      setError(err.response?.data || "Could not connect to server. Is Spring Boot running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6 pt-20">
      <motion.div initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} className="max-w-md w-full bg-white p-10 rounded-[2.5rem] shadow-2xl border border-slate-100">
        <div className="flex justify-center mb-8 text-[#E31B23]">
          <Sparkles size={40} />
        </div>
        <h2 className="text-3xl font-black text-center mb-2">Welcome Back</h2>
        <p className="text-slate-500 text-center mb-8">Continue your divine journey</p>
        
        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl flex items-center gap-2 text-sm font-bold">
            <AlertCircle size={18}/> {error}
          </div>
        )}

        <form className="space-y-5" onSubmit={handleLogin}>
          <div className="relative">
            <Mail className="absolute left-4 top-4 text-slate-400" size={18} />
            <input 
              required name="email" value={formData.email} onChange={handleChange}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-rose-500 transition-all" 
              placeholder="Email Address" 
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-4 text-slate-400" size={18} />
            <input 
              required type="password" name="password" value={formData.password} onChange={handleChange}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-rose-500 transition-all" 
              placeholder="Password" 
            />
          </div>
          <button 
            disabled={loading}
            className="w-full py-4 bg-[#E31B23] text-white rounded-2xl font-bold shadow-lg shadow-rose-200 hover:bg-rose-700 transition-all flex items-center justify-center"
          >
            {loading ? <Loader2 className="animate-spin" /> : "Sign In"}
          </button>
        </form>
        
        <p className="mt-8 text-center text-sm text-slate-500">
          New to Aavatar? <Link to="/register" className="text-[#E31B23] font-bold">Create an account</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;