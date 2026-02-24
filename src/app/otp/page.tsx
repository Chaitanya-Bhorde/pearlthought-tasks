 "use client";
import { ChevronLeft, Delete, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function OTPPage() {
  const router = useRouter();
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(55);
  const [sentTo, setSentTo] = useState('');

  useEffect(() => {
    const savedContact = localStorage.getItem('tempLoginContact') || 'your device';
    setSentTo(savedContact);
    const interval = setInterval(() => setTimer((prev) => (prev > 0 ? prev - 1 : 0)), 1000);
    return () => clearInterval(interval);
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
    const actualOtp = localStorage.getItem('validOtp');
    
    if (enteredOtp === actualOtp) {
      // --- LOGIC FIX: Get Name instead of Number ---
      const contact = localStorage.getItem('tempLoginContact');
      const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      
      // User dhundo contact match karke
      const user = registeredUsers.find((u: any) => u.contact === contact);

      if (user) {
        localStorage.setItem('userLogin', user.name); // NAAM SAVE HO RAHA HAI
      } else {
        localStorage.setItem('userLogin', contact || 'User'); // Fallback
      }

      localStorage.removeItem('validOtp');
      router.push('/home');
    } else {
      alert("Incorrect OTP! Please check the code shown in the alert.");
      setOtp(['', '', '', '']);
    }
  };

  const keypadNumbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0'];

  return (
    <div className="max-w-md mx-auto min-h-screen bg-[#FDFEFF] flex flex-col p-8 font-sans relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-[-10%] right-[-10%] w-[300px] h-[300px] bg-sky-100/50 rounded-full blur-[80px] -z-10" />

      <motion.button 
        initial={{ x: -20, opacity: 0 }} 
        animate={{ x: 0, opacity: 1 }}
        onClick={() => router.back()} 
        className="mb-8 w-fit p-3 bg-white shadow-lg rounded-2xl text-slate-800 border border-slate-50 transition-all active:scale-90"
      >
        <ChevronLeft size={20} />
      </motion.button>

      <div className="mb-10 text-center md:text-left">
        <div className="w-14 h-14 bg-sky-500 rounded-2xl flex items-center justify-center text-white mb-6 shadow-xl shadow-sky-100">
          <ShieldCheck size={28} />
        </div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">Security<br/>Check</h1>
        <p className="text-slate-400 text-[10px] font-black mt-4 uppercase tracking-[3px] leading-relaxed">
          Code sent to <span className="text-sky-500">{sentTo}</span>
        </p>
      </div>

      <div className="flex justify-between gap-4 mb-10">
        {otp.map((digit, i) => (
          <motion.div 
            key={i} 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className={`flex-1 h-20 flex items-center justify-center text-3xl font-black rounded-[1.5rem] border-2 transition-all duration-300 ${
              digit 
              ? 'border-sky-400 bg-white shadow-[0_15px_30px_-10px_rgba(14,165,233,0.3)] text-slate-900 scale-105' 
              : 'border-slate-100 bg-slate-50/50 text-slate-300'
            }`}
          >
            {digit}
          </motion.div>
        ))}
      </div>

      <div className="flex justify-between items-center mb-10 px-2">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
          Resend in <span className="text-sky-500">{timer}s</span>
        </p>
        <button className="text-[10px] font-black text-sky-500 uppercase tracking-widest opacity-50 cursor-not-allowed">Resend Now</button>
      </div>

      <motion.button 
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleVerify} 
        className="w-full bg-slate-900 text-white py-6 rounded-[2rem] font-black shadow-2xl shadow-slate-200 mb-12 transition-all uppercase tracking-[4px] text-xs"
      >
        Verify Identity
      </motion.button>

      {/* Modern Custom Keypad */}
      <div className="grid grid-cols-3 gap-y-2 mt-auto pb-6">
        {keypadNumbers.map((num, i) => (
          <motion.button 
            key={i} 
            whileTap={{ scale: 0.9 }}
            onClick={() => num && handleNumberClick(num)} 
            className="h-16 text-2xl font-black text-slate-800 flex items-center justify-center rounded-full hover:bg-slate-50 transition-colors"
          >
            {num}
          </motion.button>
        ))}
        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={() => setOtp(['','','',''])} 
          className="h-16 flex items-center justify-center text-red-400 hover:bg-red-50 rounded-full transition-colors"
        >
          <Delete size={24} />
        </motion.button>
      </div>
    </div>
  );
}