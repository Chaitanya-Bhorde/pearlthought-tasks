 "use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { HiUser, HiUserGroup, HiOutlineMail, HiArrowRight } from 'react-icons/hi';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<'Patient' | 'Doctor'>('Patient');
  const [contact, setContact] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const user = existingUsers.find(
      (u: any) => u.contact.toLowerCase() === contact.toLowerCase() && u.role === role
    );

    if (!user) {
      setError(`No ${role} account found with this contact.`);
      return;
    }

    const generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();
    localStorage.setItem('validOtp', generatedOtp);
    localStorage.setItem('tempLoginContact', contact);
    localStorage.setItem('tempUserRole', role);
    
    alert(`Your Security Code: ${generatedOtp}`);
    router.push('/otp');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-sky-200/30 blur-[120px] rounded-full" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-indigo-200/30 blur-[120px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="relative z-10 w-full max-w-[440px] bg-white border border-slate-200 shadow-2xl shadow-slate-200/50 rounded-3xl p-8 md:p-10"
      >
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Welcome back</h2>
          <p className="text-slate-500 mt-2">Enter your details to access your account</p>
        </div>

        <div className="flex p-1 bg-slate-100 rounded-xl mb-8">
          {[
            { id: 'Patient', icon: <HiUserGroup className="text-lg" /> },
            { id: 'Doctor', icon: <HiUser className="text-lg" /> }
          ].map((type) => (
            <button
              key={type.id}
              onClick={() => setRole(type.id as any)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                role === type.id ? 'bg-white text-sky-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {type.icon} {type.id}
            </button>
          ))}
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 ml-1">Email or Contact</label>
            <div className="relative">
              <HiOutlineMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                required 
                type="text" 
                placeholder="name@example.com" 
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all text-slate-900" 
                onChange={(e) => setContact(e.target.value)} 
              />
            </div>
          </div>

          {error && <p className="text-red-500 text-xs font-medium bg-red-50 p-3 rounded-lg border border-red-100">{error}</p>}

          <button className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-lg shadow-slate-900/10">
            Send OTP <HiArrowRight />
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-slate-500">
          New here? <Link href="/signup" className="text-sky-600 font-semibold hover:underline">Create an account</Link>
        </p>
      </motion.div>
    </div>
  );
}