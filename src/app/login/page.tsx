 "use client";
import React, { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineUser, HiOutlineMail, HiLightningBolt } from 'react-icons/hi';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);
  const [inputValue, setInputValue] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    // --- Check if Account Exists (Matching with Objects) ---
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const user = registeredUsers.find((u: any) => u.contact === inputValue);

    if (!user) {
      setError('Account not found! Please register first.');
      return;
    }

    // --- Validation & OTP Generation ---
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;

    if (emailRegex.test(inputValue) || phoneRegex.test(inputValue)) {
      setLoading(true);
      const generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();
      
      localStorage.setItem('validOtp', generatedOtp);
      localStorage.setItem('tempLoginContact', inputValue);

      alert(`SECURITY ALERT: Your PearlThought Verification Code is: ${generatedOtp}`);

      setTimeout(() => {
        setLoading(false);
        router.push('/otp'); 
      }, 1000);
    } else {
      setError('Enter valid 10-digit mobile or email');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FDFEFF] relative overflow-hidden font-sans">
      <div className="absolute top-[-15%] left-[-10%] w-[600px] h-[600px] bg-sky-100/50 rounded-full blur-[120px] animate-pulse" />
      
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 w-full max-w-[500px] px-6">
        <div className="bg-white/80 backdrop-blur-2xl shadow-[0_40px_80px_-15px_rgba(0,0,0,0.05)] rounded-[4rem] p-10 md:p-14 border border-white">
          
          <div className="text-center mb-12">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-16 h-16 bg-slate-900 rounded-3xl flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-slate-200">
              <HiLightningBolt size={30} className="text-sky-400" />
            </motion.div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">Welcome<br/>Back</h1>
            <p className="text-slate-400 text-[10px] font-black mt-4 uppercase tracking-[3px]">Verify your account to continue</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[2px] ml-4">Contact Detail</label>
              <div className="relative group">
                <div className="absolute left-7 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-sky-500 transition-colors z-20">
                  {inputValue.includes('@') ? <HiOutlineMail size={22}/> : <HiOutlineUser size={22} />}
                </div>
                <input 
                  required 
                  type="text" 
                  value={inputValue} 
                  onChange={(e) => setInputValue(e.target.value)} 
                  placeholder="MOBILE OR EMAIL" 
                  className={`w-full pl-16 pr-8 py-5 bg-slate-50 border-2 rounded-[2.2rem] outline-none transition-all text-slate-900 font-black text-xs tracking-widest uppercase ${error ? 'border-red-400' : 'border-transparent focus:border-sky-400 focus:bg-white'}`} 
                />
              </div>
              {error && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-[10px] font-black mt-2 uppercase tracking-widest text-center">{error}</motion.p>}
            </div>

            <motion.button type="submit" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} disabled={loading} className="w-full py-6 bg-sky-500 text-white font-black rounded-[2.5rem] shadow-2xl shadow-sky-100 transition-all flex items-center justify-center uppercase text-xs tracking-[4px]">
              {loading ? "Verifying..." : "Send OTP"}
            </motion.button>
          </form>

          <div className="text-center mt-10">
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-[2px]">
                New here? <button onClick={() => router.push('/signup')} className="text-slate-900 hover:text-sky-500 transition-colors italic ml-2 underline underline-offset-4">Register Account</button>
              </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}