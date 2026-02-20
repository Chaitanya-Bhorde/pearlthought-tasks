 "use client";
import { ChevronLeft, Calendar as CalendarIcon, Heart, Search, ClipboardList, User, ShieldCheck, Users, Star, MessageSquare, Activity, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { doctors } from '../../../data/mockData';
import { useRouter, useParams } from 'next/navigation';
import { useState } from 'react';

export default function BookingPage() {
  const router = useRouter();
  const params = useParams();
  
  const [isBookingFlow, setIsBookingFlow] = useState(false);
  const [selectedDate, setSelectedDate] = useState(1);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [showErrorBox, setShowErrorBox] = useState(false);

  const doc = doctors.find(d => d.id === params.id) || doctors[0];

  const dates = [
    { day: "13", label: "MON" }, { day: "14", label: "TUE" },
    { day: "16", label: "WED", unavailable: true },
    { day: "17", label: "THU" }, { day: "18", label: "FRI" },
  ];

  const morningSlots = ["09:30 AM - 9:45AM", "10:00 AM - 10:15AM", "10:30 AM - 10:45AM", "11:00 AM - 11:15AM", "11:30 AM - 11:45AM", "12:00 PM - 12:15PM", "12:30 PM - 12:45PM", "01:00 PM - 01:15PM"];
  const eveningSlots = ["11:30 AM - 11:45AM", "12:00 PM - 12:15PM", "01:00 PM - 01:15PM", "01:00 PM - 01:15PM"];

  const handleBookingClick = () => {
    if (dates[selectedDate].unavailable) {
      setShowErrorBox(true);
      setTimeout(() => setShowErrorBox(false), 5000);
    } else {
      setShowErrorBox(false);
    
      router.push(`/appointment-scheduled?docId=${doc.id}`);
    }
  };

  const handleDateClick = (index: number, isUnavailable: boolean) => {
    setSelectedDate(index);
    if (!isUnavailable) {
      setShowErrorBox(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen font-sans pb-32 relative overflow-x-hidden selection:bg-cyan-100">
      
      <div className="bg-gradient-to-br from-cyan-400 via-cyan-400 to-cyan-500 p-6 pt-10 rounded-b-[3.5rem] shadow-2xl shadow-cyan-100 relative">
        <div className="flex items-center justify-between mb-8 relative z-10 text-white">
          <motion.button 
            whileHover={{ scale: 1.1, backgroundColor: "rgba(255, 255, 255, 0.3)" }}
            whileTap={{ scale: 0.9 }}
            onClick={() => isBookingFlow ? setIsBookingFlow(false) : router.back()}
            className="p-3 bg-white/20 backdrop-blur-lg rounded-2xl border border-white/20 shadow-sm transition-all"
          >
            <ChevronLeft size={24} />
          </motion.button>
          <h1 className="text-xl font-black tracking-tight uppercase">Book Appointment</h1>
          <motion.button whileHover={{ scale: 1.1, color: "#ef4444" }} whileTap={{ scale: 0.8 }} className="p-3 bg-white/20 backdrop-blur-lg rounded-2xl border border-white/20">
            <Heart size={20} />
          </motion.button>
        </div>
        
        <motion.div layout className="bg-white rounded-[2.5rem] p-5 flex gap-5 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.1)] translate-y-12 border border-slate-50 relative z-20 group">
          <div className="relative shrink-0">
            <img src={doc.image} className="w-28 h-28 rounded-[2rem] object-cover bg-slate-50 shadow-inner group-hover:scale-[1.03] transition-transform duration-500" alt={doc.name} />
            <div className="absolute -bottom-1 -right-1 bg-emerald-500 w-6 h-6 rounded-full border-4 border-white shadow-md"></div>
          </div>
          <div className="flex-1 py-1">
            <h2 className="font-black text-xl text-slate-900 tracking-tight group-hover:text-cyan-500 transition-colors">{doc.name}</h2>
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[1.5px] mt-1">{doc.specialty}</p>
            <div className="mt-3">
               <span className="text-cyan-600 text-[9px] font-black px-3 py-1.5 bg-cyan-50 rounded-xl border border-cyan-100/50 uppercase shadow-sm">
                 {doc.education || 'MBBS, MS (Surgeon)'}
               </span>
            </div>
          </div>
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        {!isBookingFlow ? (
          <motion.div key="details" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="p-8 pt-24">
            <div className="grid grid-cols-4 gap-4 mb-10">
              {[ { label: 'patients', val: doc.patients, icon: <Users size={18}/> }, { label: 'exper..', val: doc.experience, icon: <Activity size={18}/> }, { label: 'rating', val: doc.rating, icon: <Star size={18}/> }, { label: 'reviews', val: '4,942', icon: <MessageSquare size={18}/> } ].map((s, i) => (
                <motion.div key={i} whileHover={{ y: -5 }} className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-cyan-50/50 rounded-full flex items-center justify-center text-cyan-500 mb-2 border border-cyan-100/30 shadow-sm">{s.icon}</div>
                  <p className="font-black text-[12px] text-cyan-600 tracking-tighter">{s.val}</p>
                  <p className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter text-center leading-tight">{s.label}</p>
                </motion.div>
              ))}
            </div>

            <div className="mb-10">
              <h3 className="text-[11px] font-black text-slate-900 uppercase tracking-[2px] mb-4 flex items-center gap-2"><ShieldCheck size={18} className="text-cyan-500" /> About Doctor</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-medium text-justify opacity-80 italic">{doc.about}</p>
            </div>

            <div className="space-y-6 mb-12">
              <div className="space-y-4">
                <h3 className="text-[11px] font-black text-slate-800 uppercase tracking-[2px]">Service & Specialization</h3>
                <motion.div whileHover={{ x: 5 }} className="flex justify-between items-center text-[13px] bg-slate-50/50 p-3 rounded-xl border border-slate-100 transition-all">
                  <span className="text-slate-400 font-semibold uppercase text-[10px]">Service</span>
                  <span className="text-slate-600 font-black">Medicare</span>
                </motion.div>
                <motion.div whileHover={{ x: 5 }} className="flex justify-between items-center text-[13px] bg-slate-50/50 p-3 rounded-xl border border-slate-100 transition-all">
                  <span className="text-slate-400 font-semibold uppercase text-[10px]">Specialization</span>
                  <span className="text-cyan-600 font-black">{doc.specialty}</span>
                </motion.div>
              </div>
              <div className="space-y-4">
                <h3 className="text-[11px] font-black text-slate-800 uppercase tracking-[2px]">Availability For Consulting</h3>
                <motion.div whileHover={{ x: 5 }} className="flex justify-between items-center text-[13px] bg-slate-50/50 p-4 rounded-2xl border border-slate-100 shadow-sm transition-all">
                  <span className="text-slate-400 font-semibold uppercase text-[10px]">Monday to Friday</span>
                  <span className="text-slate-800 font-black">10 PM To 5 PM</span>
                </motion.div>
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.03, boxShadow: "0 20px 40px -10px rgba(34, 211, 238, 0.4)" }} whileTap={{ scale: 0.97 }}
              onClick={() => setIsBookingFlow(true)}
              className="w-full bg-cyan-400 text-white py-5 rounded-[2.5rem] font-black shadow-xl shadow-cyan-200 uppercase text-[13px] tracking-[3px]"
            >
              Book Appointment
            </motion.button>
          </motion.div>
        ) : (
          <motion.div key="slots" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-8 pt-24">
            
            <div className="mb-6">
              <div className="flex justify-between items-center mb-5 px-1">
                <h3 className="font-black text-slate-900 text-xl tracking-tight uppercase">July, 2023</h3>
                <CalendarIcon size={22} className="text-slate-300" />
              </div>
              <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                {dates.map((date, i) => (
                  <motion.button
                    key={i} whileTap={{ scale: 0.9 }}
                    onClick={() => handleDateClick(i, !!date.unavailable)}
                    className={`min-w-[80px] py-6 rounded-[2.5rem] border-2 transition-all flex flex-col items-center ${
                      selectedDate === i ? 'bg-cyan-400 border-cyan-400 text-white shadow-lg shadow-cyan-100' : 'bg-white border-slate-100 text-slate-300 hover:border-cyan-200'
                    }`}
                  >
                    <span className="text-2xl font-black">{date.day}</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest">{date.label}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="mb-8 mt-8">
              <h3 className="font-black text-slate-800 mb-5 text-[11px] uppercase tracking-[2px]">Select slot</h3>
              <div className="grid grid-cols-2 gap-4">
                {morningSlots.map((slot, i) => (
                  <motion.button key={i} whileHover={{ y: -3, scale: 1.02 }} onClick={() => setSelectedSlot(slot)} className={`py-4 rounded-2xl border-2 text-[10px] font-black transition-all ${selectedSlot === slot ? 'bg-cyan-50 border-cyan-400 text-cyan-600 shadow-sm' : 'bg-white border-slate-100 text-slate-400 hover:border-cyan-100'}`}>
                    {slot}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="font-black text-slate-800 mb-5 text-[11px] uppercase tracking-[2px]">Evening Slot</h3>
              <div className="grid grid-cols-2 gap-4">
                {eveningSlots.map((slot, i) => (
                  <motion.button key={i} whileHover={{ y: -3, scale: 1.02 }} onClick={() => setSelectedSlot(slot)} className={`py-4 rounded-2xl border-2 text-[10px] font-black transition-all ${selectedSlot === slot ? 'bg-cyan-50 border-cyan-400 text-cyan-600 shadow-sm' : 'bg-white border-slate-100 text-slate-400 hover:border-cyan-100'}`}>
                    {slot}
                  </motion.button>
                ))}
              </div>
            </div>

            <AnimatePresence>
              {showErrorBox && (
                <motion.div 
                  initial={{ opacity: 0, height: 0, y: 10 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0, y: 10 }}
                  className="mb-4 overflow-hidden"
                >
                  <div className="bg-red-50 border border-red-100 rounded-2xl p-4 flex items-start gap-3 shadow-sm shadow-red-100/50">
                    <AlertCircle size={18} className="text-red-500 mt-0.5 shrink-0" />
                    <p className="text-[11px] text-red-600 font-bold leading-relaxed tracking-tight uppercase">
                      Sorry Apt slot/consulting time is over would you like to make appointment with the next available slot?
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button 
              whileHover={{ scale: 1.03, boxShadow: "0 25px 50px -12px rgba(34, 211, 238, 0.5)" }} 
              whileTap={{ scale: 0.97 }}
              onClick={handleBookingClick}
              className="w-full bg-cyan-400 text-white py-5 rounded-[2.5rem] font-black shadow-2xl shadow-cyan-200 uppercase text-[13px] tracking-[3px]"
            >
              Book Appointment
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/90 backdrop-blur-xl border-t border-slate-50 px-8 py-6 flex justify-between items-center z-50 shadow-[0_-15px_40px_rgba(0,0,0,0.04)]">
        <div onClick={() => router.push('/home')} className="flex flex-col items-center gap-1.5 text-slate-300 hover:text-cyan-500 cursor-pointer transition-all"><Search size={24} /><span className="text-[9px] font-black uppercase tracking-tighter text-center">Find Doctor</span></div>
        <div className="flex flex-col items-center gap-1.5 text-cyan-500 scale-110 transition-transform"><CalendarIcon size={24} strokeWidth={2.5} /><span className="text-[9px] font-black uppercase tracking-tighter text-center leading-none">Appoint..</span></div>
        <div className="flex flex-col items-center gap-1.5 text-slate-300 hover:text-cyan-500 cursor-pointer"><ClipboardList size={24} /><span className="text-[9px] font-black uppercase text-center leading-none">Records</span></div>
        <div className="flex flex-col items-center gap-1.5 text-slate-300 hover:text-cyan-500 cursor-pointer"><User size={24} /><span className="text-[9px] font-black uppercase tracking-widest text-center leading-none">Profile</span></div>
      </div>
    </div>
  );
}