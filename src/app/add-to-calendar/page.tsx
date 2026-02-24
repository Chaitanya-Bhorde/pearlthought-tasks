 "use client";
import { ChevronLeft, Check, Calendar as CalendarIcon, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Suspense, useState, useEffect } from 'react';

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS_IN_MONTH: any = { Jan: 31, Feb: 28, Mar: 31, Apr: 30, May: 31, Jun: 30, Jul: 31, Aug: 31, Sep: 30, Oct: 31, Nov: 30, Dec: 31 };

function CalendarContent() {
  const router = useRouter();
  const [currentMonth, setCurrentMonth] = useState("Mar"); 
  const [bookedDates, setBookedDates] = useState<string[]>([]);

  useEffect(() => {
    const savedTicks = JSON.parse(localStorage.getItem('bookedCalendarDates') || '[]');
    setBookedDates(savedTicks);
  }, []);

  return (
    <div className="max-w-md mx-auto bg-[#F8FAFF] min-h-screen font-sans pb-32 pt-20 overflow-x-hidden">
      {/* Premium Header */}
      <div className="px-7 py-6 flex items-center gap-6 bg-white/80 backdrop-blur-xl border-b border-slate-100 sticky top-0 z-50 shadow-[0_2px_15px_-5px_rgba(0,0,0,0.05)]">
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => router.back()} 
          className="p-3 bg-white shadow-lg rounded-2xl text-slate-800 border border-slate-50"
        >
          <ChevronLeft size={20} />
        </motion.button>
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">My Calendar</h1>
          <p className="text-[8px] font-black text-sky-500 uppercase tracking-[3px] mt-1">Personal Schedule</p>
        </div>
      </div>

      {/* Modern Month Scrollbar */}
      <div className="mt-8 px-4">
        <div className="flex overflow-x-auto gap-3 no-scrollbar py-4 px-2 bg-slate-200/30 backdrop-blur-md rounded-[2.5rem] border border-white/50 shadow-inner">
          {MONTHS.map(m => (
            <button 
              key={m} 
              onClick={() => setCurrentMonth(m)} 
              className={`px-6 py-3 rounded-[1.8rem] text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all duration-500 relative ${
                currentMonth === m ? 'text-white' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {currentMonth === m && (
                <motion.div 
                  layoutId="activeMonthGlow" 
                  className="absolute inset-0 bg-slate-900 rounded-[1.8rem] shadow-[0_10px_20px_-5px_rgba(15,23,42,0.3)]" 
                />
              )}
              <span className="relative z-10">{m}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 space-y-8 mt-10">
        {/* Calendar Grid Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-white/60 rounded-[3rem] p-8 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-6 opacity-[0.03] text-slate-900">
            <CalendarIcon size={120} strokeWidth={3} />
          </div>

          <div className="flex items-center justify-between mb-8 px-2">
             <span className="text-sm font-black text-slate-900 uppercase tracking-tighter italic">{currentMonth} 2026</span>
             <div className="w-8 h-8 bg-sky-50 rounded-xl flex items-center justify-center text-sky-500">
                <Sparkles size={14} className="animate-pulse" />
             </div>
          </div>

          <div className="grid grid-cols-7 gap-y-4 text-center text-[9px] font-black text-slate-300 uppercase tracking-widest mb-6">
            {['Mo','Tu','We','Th','Fr','Sa','Su'].map(d => <div key={d}>{d}</div>)}
            
            <AnimatePresence mode="wait">
              {Array.from({length: DAYS_IN_MONTH[currentMonth]}, (_, i) => {
                const day = i + 1;
                const key = `${day}-${currentMonth}`;
                const isBooked = bookedDates.includes(key);

                return (
                  <motion.div 
                    key={key}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.01 }}
                    className={`relative py-3 rounded-2xl font-black text-[11px] transition-all duration-300 ${
                      isBooked ? 'bg-sky-50 text-sky-600 shadow-sm' : 'text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    {day}
                    {isBooked && (
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center border-2 border-white shadow-lg shadow-emerald-200"
                      >
                        <Check size={10} className="text-white font-bold" />
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </motion.div>
        
        {/* Info Card */}
        <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl shadow-slate-200 border border-slate-800 relative overflow-hidden group">
           <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-sky-500/10 rounded-full blur-2xl group-hover:bg-sky-500/20 transition-all duration-700" />
           <p className="text-[10px] font-black text-sky-400 uppercase tracking-[3px] mb-3">Schedule Summary</p>
           <p className="text-[11px] text-slate-400 leading-relaxed font-bold italic">
             Showing your activity for <span className="text-white">{currentMonth} 2026</span>. 
             Dates marked with <span className="text-emerald-400">Green Ticks</span> are your confirmed medical slots.
           </p>
        </div>
      </div>
    </div>
  );
}

export default function CalendarPage() { 
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-black text-slate-300 uppercase tracking-widest animate-pulse">Loading Calendar...</div>}>
      <CalendarContent />
    </Suspense>
  ); 
}