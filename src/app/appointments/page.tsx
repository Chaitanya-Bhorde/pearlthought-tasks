"use client";
import { ChevronLeft, Trash2, Clock, CalendarDays, RefreshCw, Calendar as CalendarIcon, X, MapPin, UserPlus, ShieldCheck, CheckCircle2, AlertCircle, Calendar, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function AppointmentsPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Upcoming');
  const [myAppointments, setMyAppointments] = useState<any[]>([]);
  const [selectedApp, setSelectedApp] = useState<any>(null);
  const [showTickToast, setShowTickToast] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('userAppointments');
    if (saved) setMyAppointments(JSON.parse(saved));
  }, []);

  const handleInternalCalendar = (app: any) => {
    const bookedDates = JSON.parse(localStorage.getItem('bookedCalendarDates') || '[]');
    const dateParts = app.date.split(' '); 
    const dayMonthKey = `${dateParts[0]}-${dateParts[1]}`; 
    
    if (!bookedDates.includes(dayMonthKey)) {
      localStorage.setItem('bookedCalendarDates', JSON.stringify([...bookedDates, dayMonthKey]));
    }
    setShowTickToast(true);
    setTimeout(() => setShowTickToast(false), 2000);
  };

  const handleDelete = (id: string) => {
    const updated = myAppointments.map(app => 
      app.id === id ? { ...app, status: 'Canceled' } : app
    );
    setMyAppointments(updated);
    localStorage.setItem('userAppointments', JSON.stringify(updated));
    setSelectedApp(null);
    setActiveTab('Canceled');
  };

  const handlePermanentDelete = (id: string) => {
    const updated = myAppointments.filter(app => app.id !== id);
    setMyAppointments(updated);
    localStorage.setItem('userAppointments', JSON.stringify(updated));
  };

  const handleReschedule = (app: any) => {
    const updated = myAppointments.filter(item => item.id !== app.id);
    setMyAppointments(updated);
    localStorage.setItem('userAppointments', JSON.stringify(updated));
    router.push(`/booking/${app.doc.id}`);
  };

  return (
    <div className="max-w-md mx-auto bg-[#F8FAFF] min-h-screen pb-32 font-sans relative overflow-x-hidden">
      
       
      <div className="p-7 pt-14 bg-white/80 backdrop-blur-xl border-b border-slate-100 sticky top-0 z-[100] flex items-center gap-6 shadow-[0_2px_15px_-5px_rgba(0,0,0,0.05)]">
        <motion.button 
          whileHover={{ scale: 1.1 }} 
          whileTap={{ scale: 0.9 }} 
          onClick={() => router.push('/')} 
          className="p-3 bg-white shadow-lg rounded-2xl text-slate-800 border border-slate-50"
        >
          <ChevronLeft size={20} />
        </motion.button>
        <h1 className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic">My Schedule</h1>
      </div>

     
      <div className="mx-4 mt-6 p-1.5 bg-slate-200/50 backdrop-blur-md rounded-[2rem] flex gap-1 sticky top-[105px] z-[90]">
        {['Upcoming', 'Completed', 'Canceled'].map((tab) => (
          <button 
            key={tab} 
            onClick={() => setActiveTab(tab)} 
            className={`flex-1 py-3.5 rounded-[1.6rem] text-[10px] font-black uppercase tracking-wider transition-all duration-500 relative ${activeTab === tab ? 'text-white' : 'text-slate-500 hover:text-slate-700'}`}
          >
            {activeTab === tab && (
              <motion.div 
                layoutId="activeTabGlow" 
                className="absolute inset-0 bg-slate-900 rounded-[1.6rem] shadow-[0_10px_20px_-5px_rgba(15,23,42,0.3)]" 
              />
            )}
            <span className="relative z-10">{tab}</span>
          </button>
        ))}
      </div>

      
      <div className="px-6 space-y-6 mt-8 relative z-10">
        <AnimatePresence mode='popLayout'>
          {myAppointments.filter(app => app.status === activeTab).length > 0 ? (
            myAppointments.filter(app => app.status === activeTab).map((app) => (
              <motion.div 
                key={app.id} 
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                onClick={() => activeTab !== 'Canceled' && setSelectedApp(app)}
                className={`bg-white p-6 rounded-[2.5rem] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.04)] border border-white/60 transition-all flex items-center justify-between group ${activeTab !== 'Canceled' ? 'cursor-pointer active:scale-[0.96]' : 'cursor-default'}`}
              >
                <div className="flex gap-5 flex-1">
                  <div className="relative">
                    <img src={app.doc.image} className="w-16 h-16 rounded-[1.4rem] object-cover ring-4 ring-slate-50 group-hover:ring-sky-50 transition-all duration-500" />
                    <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white flex items-center justify-center ${app.status === 'Upcoming' ? 'bg-emerald-500 shadow-[0_0_10px_#10b98166]' : 'bg-red-500 shadow-[0_0_10px_#ef444466]'}`}>
                       {app.status === 'Upcoming' ? <CheckCircle2 size={10} className="text-white" /> : <X size={10} className="text-white" />}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h2 className="font-black text-sm text-slate-900 uppercase tracking-tight leading-none mb-1">{app.doc.name}</h2>
                    <p className="text-sky-500 text-[8px] font-black uppercase tracking-[2px] opacity-80">{app.doc.specialty}</p>
                    <div className="mt-4 flex gap-2">
                      <div className="px-3 py-1.5 bg-slate-50 rounded-xl border border-slate-100/50 text-[9px] font-black text-slate-600 flex items-center gap-1.5">
                        <Calendar size={10} className="text-sky-400" /> {app.date}
                      </div>
                      <div className="px-3 py-1.5 bg-sky-50/50 rounded-xl border border-sky-100/50 text-[9px] font-black text-sky-700 flex items-center gap-1.5">
                        <Clock size={10} className="text-sky-400" /> {app.time}
                      </div>
                    </div>
                  </div>
                </div>

                {activeTab === 'Canceled' && (
                  <motion.button 
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePermanentDelete(app.id);
                    }}
                    className="p-4 bg-red-50 text-red-500 rounded-[1.4rem] border border-red-100/50 hover:bg-red-500 hover:text-white transition-all shadow-sm"
                  >
                    <Trash2 size={18} />
                  </motion.button>
                )}
              </motion.div>
            ))
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
              <div className="w-20 h-20 bg-slate-100 rounded-[2.5rem] flex items-center justify-center mx-auto mb-4">
                <AlertCircle size={30} className="text-slate-300" />
              </div>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 italic">No schedules found</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

     
      <AnimatePresence>
        {selectedApp && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedApp(null)} className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[110]" />
            <motion.div 
              initial={{ y: "100%" }} 
              animate={{ y: 0 }} 
              exit={{ y: "100%" }} 
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white rounded-t-[4rem] z-[120] p-10 pb-12 shadow-[0_-20px_50px_-20px_rgba(0,0,0,0.2)] border-t border-slate-100"
            >
              <div className="w-16 h-1.5 bg-slate-100 rounded-full mx-auto mb-10" />
              
              <div className="flex justify-between items-start mb-10">
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <img src={selectedApp.doc.image} className="w-24 h-24 rounded-[2.5rem] object-cover ring-[10px] ring-slate-50 shadow-2xl shadow-slate-200" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-slate-900 uppercase leading-none mb-2 tracking-tighter">{selectedApp.doc.name}</h2>
                    <span className="bg-sky-50 text-sky-600 text-[9px] font-black px-4 py-1.5 rounded-full uppercase border border-sky-100/50 tracking-widest">{selectedApp.doc.specialty}</span>
                    <div className="flex items-center gap-1.5 mt-4 text-slate-400">
                       <MapPin size={12} className="text-sky-300" />
                       <span className="text-[10px] font-bold tracking-tight">City Medical Center, Pune</span>
                    </div>
                  </div>
                </div>
                <motion.button whileTap={{ scale: 0.8 }} onClick={() => setSelectedApp(null)} className="p-3 bg-slate-100 rounded-2xl text-slate-400 hover:text-red-400 transition-colors"><X size={20}/></motion.button>
              </div>

              <div className="flex flex-col gap-5">
                <div className="grid grid-cols-2 gap-4">
                  <motion.button 
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleInternalCalendar(selectedApp)} 
                    className="flex items-center justify-center gap-3 py-6 bg-white border-2 border-slate-100 rounded-[2.2rem] text-[10px] font-black uppercase tracking-widest text-slate-600 hover:border-sky-200 hover:bg-sky-50/30 transition-all shadow-sm group"
                  >
                    <CalendarIcon size={18} className="text-sky-500 group-hover:scale-110 transition-transform"/> Add to Calender
                  </motion.button>
                  <motion.button 
                    whileTap={{ scale: 0.95 }}
                    onClick={() => router.push(`/patient-details?docId=${selectedApp.doc.id}`)} 
                    className="flex items-center justify-center gap-3 py-6 bg-sky-500 rounded-[2.2rem] text-[10px] font-black uppercase tracking-widest text-white shadow-xl shadow-sky-200"
                  >
                 <UserPlus size={18}/>Add Patient Details
                  </motion.button>
                </div>

                {selectedApp.status === 'Upcoming' && (
                  <div className="flex gap-4">
                    <motion.button 
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleReschedule(selectedApp)} 
                      className="flex-1 py-6 bg-slate-900 rounded-[2.2rem] text-[11px] font-black uppercase tracking-[4px] text-white shadow-2xl shadow-slate-300 active:bg-slate-800"
                    >
                      Reschedule
                    </motion.button>
                    <motion.button 
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleDelete(selectedApp.id)} 
                      className="p-6 bg-red-50 rounded-[2.2rem] text-red-500 border border-red-100/50 hover:bg-red-500 hover:text-white transition-all shadow-lg shadow-red-100"
                    >
                      <Trash2 size={22}/>
                    </motion.button>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

     
      <AnimatePresence>
        {showTickToast && (
          <motion.div 
            initial={{ opacity: 0, y: 70 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: 70 }} 
            className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[200] bg-slate-900 text-white px-10 py-5 rounded-[2rem] flex items-center gap-4 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] border border-white/10"
          >
            <div className="w-8 h-8 bg-emerald-500 rounded-xl flex items-center justify-center shadow-[0_0_15px_#10b98166]">
               <Check size={18} className="text-white" />
            </div>
            <span className="text-[11px] font-black uppercase tracking-widest">Added to Calendar</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}