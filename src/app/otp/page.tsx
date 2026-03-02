 "use client";
import { ChevronLeft, Delete, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function OTPPage() {
  const router = useRouter();
  const [otp, setOtp] = useState(['', '', '', '']);
  const [sentTo, setSentTo] = useState('');

  useEffect(() => {
    setSentTo(localStorage.getItem('tempLoginContact') || 'your device');
  }, []);

  const handleNumberClick = (num: string) => {
    const firstEmptyIndex = otp.findIndex(digit => digit === '');
    if (firstEmptyIndex !== -1) {
      const newOtp = [...otp];
      newOtp[firstEmptyIndex] = num;
      setOtp(newOtp);
    }
  };

  const handleVerify = () => {
    const enteredOtp = otp.join('');
    if (enteredOtp === localStorage.getItem('validOtp')) {
      const contact = localStorage.getItem('tempLoginContact');
      const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const user = registeredUsers.find((u: any) => u.contact === contact);
      const role = localStorage.getItem('tempUserRole');

      localStorage.setItem('userLogin', JSON.stringify(user));
      localStorage.removeItem('validOtp');
      localStorage.removeItem('tempUserRole');
      
      router.push(role === 'Doctor' ? '/doctor-dashboard' : '/home');
    } else {
      alert("Incorrect OTP!");
      setOtp(['', '', '', '']);
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white flex flex-col p-6 font-sans">
      <button onClick={() => router.back()} className="mt-4 mb-10 p-2 w-fit hover:bg-slate-50 rounded-full transition-colors">
        <ChevronLeft size={24} className="text-slate-600" />
      </button>

      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Verify Identity</h1>
        <p className="text-slate-500 mt-2">We sent a 4-digit code to <span className="text-slate-900 font-semibold">{sentTo}</span></p>
      </div>

      <div className="flex justify-between gap-3 mb-10">
        {otp.map((digit, i) => (
          <div key={i} className={`flex-1 h-16 flex items-center justify-center text-2xl font-bold rounded-2xl border-2 transition-all ${digit ? 'border-sky-500 bg-sky-50 text-sky-700' : 'border-slate-100 bg-slate-50'}`}>
            {digit}
          </div>
        ))}
      </div>

      <button onClick={handleVerify} className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold shadow-xl mb-12 transition-all active:scale-[0.98]">
        Verify & Continue
      </button>

      <div className="grid grid-cols-3 gap-4 mt-auto">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0'].map((num, i) => (
          <button key={i} onClick={() => num && handleNumberClick(num)} className="h-14 text-xl font-bold text-slate-700 hover:bg-slate-50 active:bg-slate-100 rounded-xl transition-all">
            {num}
          </button>
        ))}
        <button onClick={() => setOtp(prev => {const n=[...prev]; const idx=n.findLastIndex(d=>d!==''); if(idx!==-1) n[idx]=''; return n;})} className="h-14 flex items-center justify-center text-slate-400 hover:bg-red-50 hover:text-red-500 rounded-xl transition-all">
          <Delete size={20} />
        </button>
      </div>
    </div>
  );
}