 "use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineUser, HiOutlineMail, HiSparkles } from 'react-icons/hi';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function SignUpPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ fullName: '', contact: '' });

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (formData.fullName.length < 3) {
      alert("Please enter your full name");
      setLoading(false);
      return;
    }

    // --- Save User Data ---
    const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    
    // Check if user already exists
    const userExists = existingUsers.some((u: any) => u.contact === formData.contact);

    if (!userExists) {
      const newUser = { contact: formData.contact, name: formData.fullName, role: 'Patient' };
      existingUsers.push(newUser);
      localStorage.setItem('registeredUsers', JSON.stringify(existingUsers));
    }

    // Registration successful - Redirect to Login
    setTimeout(() => {
      setLoading(false);
      router.push('/login');
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FDFEFF] relative overflow-hidden font-sans">
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-sky-100/40 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-indigo-50/50 rounded-full blur-[100px]" />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-[500px] px-6 relative z-10">
        <div className="bg-white/80 backdrop-blur-xl shadow-[0_40px_80px_-15px_rgba(0,0,0,0.05)] rounded-[4rem] p-10 md:p-14 border border-white/50">
          
          <div className="text-center mb-12">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-16 h-16 bg-sky-500 rounded-3xl flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-sky-200">
              <HiSparkles size={30} />
            </motion.div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">Create<br/>Account</h1>
            <p className="text-slate-400 text-[10px] font-black mt-4 uppercase tracking-[3px]">Start your healthcare journey</p>
          </div>

          <form onSubmit={handleSignUp} className="space-y-5">
            <div className="relative group">
              <HiOutlineUser className="absolute left-7 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-sky-500 transition-colors" size={22} />
              <input required placeholder="FULL NAME" className="w-full pl-16 pr-8 py-5 bg-slate-50 border-2 border-transparent rounded-[2.2rem] outline-none focus:border-sky-400 focus:bg-white font-black text-xs tracking-widest transition-all uppercase" onChange={(e) => setFormData({...formData, fullName: e.target.value})} />
            </div>

            <div className="relative group">
              <HiOutlineMail className="absolute left-7 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-sky-500 transition-colors" size={22} />
              <input required placeholder="EMAIL OR MOBILE" className="w-full pl-16 pr-8 py-5 bg-slate-50 border-2 border-transparent rounded-[2.2rem] outline-none focus:border-sky-400 focus:bg-white font-black text-xs tracking-widest transition-all uppercase" onChange={(e) => setFormData({...formData, contact: e.target.value})} />
            </div>

            <motion.button type="submit" whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }} disabled={loading} className="w-full py-6 bg-slate-900 text-white font-black rounded-[2.5rem] shadow-2xl shadow-slate-200 uppercase text-xs tracking-[4px] mt-6 flex items-center justify-center transition-all hover:bg-sky-500">
              {loading ? "Registering..." : "Register & Login"}
            </motion.button>
          </form>

          <p className="text-center mt-10 text-[10px] font-black uppercase tracking-[2px] text-slate-400">
            Already a member? <Link href="/login" className="text-sky-500 ml-2 hover:underline italic">Login Now</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}