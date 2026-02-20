 "use client";

import React, { useState, ChangeEvent, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { FcGoogle } from 'react-icons/fc';
import { FaGithub } from 'react-icons/fa';
import { HiOutlineUser, HiOutlineMail } from 'react-icons/hi';

import { useRouter } from 'next/navigation';

export default function PearlThoughtLoginFinal() {
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);
  const [inputValue, setInputValue] = useState<string>('');
  const [rememberMe, setRememberMe] = useState<boolean>(false);

  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    
    setTimeout(() => {
      setLoading(false);
     
      router.push('/otp'); 
    }, 1500);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] relative overflow-hidden font-sans">
     
      <div className="absolute top-[-15%] left-[-10%] w-[600px] h-[600px] bg-sky-100/50 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-white rounded-full blur-[100px]" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-[460px] px-6"
      >
        <div className="bg-white/90 backdrop-blur-2xl shadow-[0_50px_120px_-20px_rgba(186,230,253,0.5)] rounded-[52px] p-10 md:p-14 border border-white/80 transition-all">
          <div className="text-center mb-10">
            <motion.div 
              whileHover={{ rotate: 5, scale: 1.05 }}
              className="w-20 h-20 bg-gradient-to-br from-sky-600 to-blue-500 rounded-[26px] mx-auto mb-6 flex items-center justify-center shadow-2xl shadow-sky-200 border-4 border-white"
            >
              <div className="relative flex items-center justify-center">
                <div className="w-8 h-10 border-r-4 border-t-4 border-white rounded-tr-xl" />
                <div className="absolute w-4 h-4 bg-white rounded-full -top-1 -right-1" />
              </div>
            </motion.div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-none">PearlThought</h1>
            <p className="text-slate-500 font-medium text-sm mt-3 px-4 italic">Log in to your account</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2 text-center">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Login with Mobile or Email</label>
              <div className="relative group mt-2">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-sky-500 transition-colors z-20">
                  {inputValue.includes('@') ? <HiOutlineMail size={22}/> : <HiOutlineUser size={22} />}
                </div>
                <input 
                  required
                  type="text" 
                  value={inputValue}
                  onChange={handleInputChange}
                  placeholder="login with Mobile or Email"
                  className="w-full pl-16 pr-6 py-5 bg-white border-2 border-slate-50 rounded-[28px] outline-none transition-all duration-300 text-slate-900 font-bold placeholder:text-slate-200 shadow-sm group-hover:shadow-md focus:shadow-lg focus:shadow-sky-100 focus:border-sky-400 text-center"
                />
              </div>
            </div>

            <div className="flex items-center justify-between px-3">
              <label className="flex items-center gap-3 cursor-pointer group" onClick={() => setRememberMe(!rememberMe)}>
                <div className={`h-6 w-6 rounded-lg border-2 transition-all flex items-center justify-center ${rememberMe ? 'bg-sky-500 border-sky-500 shadow-md shadow-sky-200' : 'bg-white border-slate-200'}`}>
                  {rememberMe && (
                    <motion.svg initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </motion.svg>
                  )}
                </div>
                <span className="text-sm font-bold text-slate-400 group-hover:text-slate-800 transition-colors tracking-tight">Remember me</span>
              </label>
              <button type="button" className="text-xs font-black text-red-500/80 hover:text-red-600 transition-colors uppercase tracking-tight">Forgot?</button>
            </div>

            <motion.button 
              type="submit"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              disabled={loading}
              className="w-full py-5 bg-sky-500 hover:bg-sky-600 text-white font-black rounded-[28px] shadow-2xl shadow-sky-100 transition-all flex items-center justify-center uppercase text-sm tracking-[2px]"
            >
              {loading ? <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" /> : "Login"}
            </motion.button>
          </form>

          <div className="relative my-10 flex items-center">
            <div className="flex-1 h-[1.5px] bg-slate-100"></div>
            <span className="px-5 text-[9px] font-black text-slate-300 uppercase tracking-[4px]">OR LOGIN WITH</span>
            <div className="flex-1 h-[1.5px] bg-slate-100"></div>
          </div>

          <div className="space-y-4">
            <button type="button" className="w-full py-4 bg-[#f8faff] hover:bg-sky-50 border-2 border-sky-100/50 text-slate-900 font-bold rounded-[24px] flex items-center justify-center gap-4 transition-all shadow-sm hover:shadow-md active:scale-95">
              <FcGoogle size={24} />
              <span className="text-[13px] tracking-tight">Continue with Google</span>
            </button>
            <button type="button" className="w-full py-4 bg-[#24292F] hover:bg-black text-white font-bold rounded-[24px] flex items-center justify-center gap-4 transition-all shadow-lg active:scale-95">
              <FaGithub size={22} />
              <span className="text-[13px] tracking-tight text-white/90">Continue with GitHub</span>
            </button>
          </div>

          <div className="text-center mt-12 pt-8 border-t border-slate-50">
            <p className="text-slate-400 text-sm font-bold tracking-tight">
              Don't have an account? 
              <button type="button" className="ml-2 text-sky-500 font-black hover:text-sky-700 hover:underline underline-offset-8 transition-all uppercase text-[11px] tracking-widest">Sign up</button>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}