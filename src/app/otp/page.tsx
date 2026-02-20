 "use client";
import { ChevronLeft, Delete } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function OTPPage() {
  const router = useRouter();
  const [otp, setOtp] = useState(['', '', '', '']);

  const handleNumberClick = (num: string) => {
    const firstEmptyIndex = otp.findIndex(digit => digit === '');
    if (firstEmptyIndex !== -1) {
      const newOtp = [...otp];
      newOtp[firstEmptyIndex] = num;
      setOtp(newOtp);
    }
  };

  const handleDelete = () => {
    const lastFilledIndex = otp.map(d => d !== '').lastIndexOf(true);
    if (lastFilledIndex !== -1) {
      const newOtp = [...otp];
      newOtp[lastFilledIndex] = '';
      setOtp(newOtp);
    }
  };

  const handleVerify = () => {
    if (otp.every(digit => digit !== '')) {
      router.push('/home');
    } else {
      alert("Please enter 4-digit OTP");
    }
  };

  const keypadNumbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0'];

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white flex flex-col p-6 font-sans">
      <button onClick={() => router.back()} className="mb-6 w-fit p-2 hover:bg-gray-100 rounded-full transition-all">
        <ChevronLeft size={24} />
      </button>

      <h1 className="text-2xl font-bold mb-2 text-slate-900 leading-tight">OTP Code Verification</h1>
      <p className="text-slate-500 text-sm mb-8">
        Code has been sent to +91 111 ******99
      </p>

      <div className="flex justify-between gap-3 mb-8">
        {otp.map((digit, i) => (
          <div
            key={i}
            className={`w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center text-2xl font-black border-2 rounded-2xl transition-all ${
              digit ? 'border-cyan-400 bg-cyan-50 shadow-lg shadow-cyan-100' : 'border-slate-100 bg-slate-50'
            }`}
          >
            {digit}
          </div>
        ))}
      </div>

      <p className="text-center text-sm text-slate-500 mb-6">
        Resend code in <span className="text-cyan-500 font-bold">55 s</span>
      </p>

      <button 
        onClick={handleVerify}
        className="w-full bg-cyan-400 text-white py-4 rounded-2xl font-bold shadow-xl shadow-cyan-100 mb-8 transition-all active:scale-95"
      >
        Verify
      </button>

      <div className="grid grid-cols-3 gap-y-2 mt-auto pb-4">
        {keypadNumbers.map((num, i) => (
          <button
            key={i}
            onClick={() => num && handleNumberClick(num)}
            className={`h-14 sm:h-16 text-xl sm:text-2xl font-bold text-slate-800 flex items-center justify-center rounded-full active:bg-slate-100 transition-colors ${!num ? 'pointer-events-none' : ''}`}
          >
            {num}
          </button>
        ))}
        <button 
          onClick={handleDelete}
          className="h-14 sm:h-16 flex items-center justify-center text-slate-800 active:bg-slate-100 rounded-full"
        >
          <Delete size={22} />
        </button>
      </div>
    </div>
  );
}