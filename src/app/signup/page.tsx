 "use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineUser, HiOutlineMail, HiSparkles, HiUser, HiUserGroup } from 'react-icons/hi';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function SignUpPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<'Patient' | 'Doctor'>('Patient');
  const [formData, setFormData] = useState({ fullName: '', contact: '' });

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const userExists = existingUsers.find((u: any) => u.contact === formData.contact);

    if (userExists) {
      alert("User already exists!");
      setLoading(false);
      router.push('/login');
      return;
    }

    existingUsers.push({ contact: formData.contact.toLowerCase(), name: formData.fullName, role });
    localStorage.setItem('registeredUsers', JSON.stringify(existingUsers));

    setTimeout(() => {
      setLoading(false);
      router.push('/login');
    }, 800);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-500" />
      
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-[460px]">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 mb-4">
            <HiSparkles size={24} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Create your account</h1>
          <p className="text-slate-500 mt-2 font-medium">Join PearlThought medical network</p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-8">
          {['Patient', 'Doctor'].map((r) => (
            <button 
              key={r} 
              onClick={() => setRole(r as any)} 
              className={`py-3 px-4 rounded-xl border text-sm font-bold transition-all ${
                role === r ? 'border-sky-500 bg-sky-50 text-sky-700' : 'border-slate-200 text-slate-500 hover:bg-slate-50'
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <form onSubmit={handleSignUp} className="space-y-4">
          <div className="relative">
            <HiOutlineUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              required 
              placeholder="Full Name" 
              className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl outline-none focus:border-sky-500 focus:ring-4 focus:ring-sky-500/5 transition-all text-sm" 
              onChange={(e) => setFormData({...formData, fullName: e.target.value})} 
            />
          </div>

          <div className="relative">
            <HiOutlineMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              required 
              placeholder="Email or Phone" 
              className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl outline-none focus:border-sky-500 focus:ring-4 focus:ring-sky-500/5 transition-all text-sm" 
              onChange={(e) => setFormData({...formData, contact: e.target.value})} 
            />
          </div>

          <button type="submit" disabled={loading} className="w-full py-4 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl shadow-lg shadow-sky-200 transition-all active:scale-[0.98] disabled:opacity-70">
            {loading ? "Creating account..." : "Get Started"}
          </button>
        </form>

        <p className="text-center mt-8 text-sm text-slate-500">
          Already have an account? <Link href="/login" className="text-sky-600 font-bold hover:text-sky-700">Login</Link>
        </p>
      </motion.div>
    </div>
  );
}