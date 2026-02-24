 "use client";
import { ChevronLeft, CheckCircle2, Clock, Share2, CalendarDays } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function ScheduledPage() {
  const router = useRouter();
  const [booking, setBooking] = useState<any>(null);

  useEffect(() => {
    const data = localStorage.getItem("latest_booking");
    if (data) setBooking(JSON.parse(data));
  }, []);

  if (!booking) return null;

  return (
    <div className="max-w-md mx-auto bg-slate-50 min-h-screen relative overflow-hidden font-sans">
      <div className="absolute top-0 left-0 right-0 h-80 bg-slate-900 -z-10" />
      
      <nav className="p-6 flex items-center justify-between text-white">
        <button onClick={() => router.push('/appointments')} className="p-3 bg-white/10 rounded-2xl backdrop-blur-md"><ChevronLeft size={20} /></button>
        <h1 className="text-xs font-black uppercase tracking-widest">Confirmation</h1>
        <button className="p-3 bg-white/10 rounded-2xl backdrop-blur-md"><Share2 size={18} /></button>
      </nav>

      <div className="px-6 text-center mt-8">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 bg-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-cyan-500/50">
          <CheckCircle2 size={40} className="text-white" />
        </motion.div>
        <h2 className="text-3xl font-black text-white mb-8 tracking-tighter">Success!</h2>

        <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white rounded-[3rem] shadow-2xl text-left overflow-hidden">
          <div className="p-6 bg-slate-800 flex items-center gap-4">
            <img src={booking.docImage} className="w-16 h-16 rounded-2xl object-cover ring-2 ring-white/20" />
            <div>
              <h3 className="text-white font-bold leading-tight">{booking.docName}</h3>
              <p className="text-cyan-400 text-[10px] font-black uppercase tracking-widest mt-1">{booking.specialty}</p>
            </div>
          </div>

          <div className="p-8">
            <div className="flex justify-between items-end border-b pb-6 border-slate-50">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Queue No.</p>
                <p className="text-5xl font-black text-slate-900 italic tracking-tighter">#{String(booking.token).padStart(2, '0')}</p>
              </div>
              <div className="text-right space-y-2">
                <div className="flex items-center gap-2 text-[11px] font-bold bg-slate-50 px-3 py-2 rounded-xl text-slate-700">
                  <CalendarDays size={14} className="text-cyan-500" /> {booking.date}
                </div>
                <div className="flex items-center gap-2 text-[11px] font-bold bg-slate-50 px-3 py-2 rounded-xl text-slate-700">
                  <Clock size={14} className="text-cyan-500" /> {booking.time}
                </div>
              </div>
            </div>
            <p className="mt-6 text-[11px] text-slate-400 font-medium leading-relaxed">Please arrive 15 minutes before your slot. Show this digital ticket at the reception.</p>
          </div>
        </motion.div>

        <button onClick={() => router.push('/appointments')} className="w-full mt-10 py-5 bg-slate-900 text-white rounded-[2rem] font-black uppercase text-[11px] tracking-widest shadow-2xl active:scale-95 transition-all">Go to My Schedule</button>
      </div>
    </div>
  );
}