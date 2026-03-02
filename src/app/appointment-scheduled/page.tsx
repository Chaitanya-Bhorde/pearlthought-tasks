 "use client";
import { ChevronLeft, CheckCircle2, Clock, Share2, CalendarDays, Home, Plus, User, FileText, Calendar, Users2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function ScheduledPage() {
  const router = useRouter();
  const [booking, setBooking] = useState<any>(null);
  
  // Patient Details States
  const [pName, setPName] = useState("");
  const [pAge, setPAge] = useState("");
  const [pGender, setPGender] = useState("Male");
  const [pRelation, setPRelation] = useState("Self");
  const [pProblem, setPProblem] = useState("");
  
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const data = localStorage.getItem("latest_booking");
    if (data) {
      setBooking(JSON.parse(data));
      setIsLoading(false);
    } else {
      router.push('/home');
    }
  }, [router]);

  const saveToDoctorDashboard = () => {
    if (!pName || !pAge) {
      alert("Bhai, Name aur Age bharna zaroori hai!");
      return;
    }
    const drId = booking?.doc?.id;
    if (drId) {
      const entry = { 
        ...booking, 
        patientName: pName, 
        patientAge: pAge, 
        patientGender: pGender,
        patientRelation: pRelation,
        problem: pProblem, 
        bookedAt: new Date().toISOString() 
      };
      const key = `dr_appointments_${drId}`;
      const existing = JSON.parse(localStorage.getItem(key) || '[]');
      localStorage.setItem(key, JSON.stringify([entry, ...existing]));
      setSubmitted(true);
    }
  };

  if (isLoading) return <div className="min-h-screen bg-white flex items-center justify-center font-black text-[10px] tracking-widest text-slate-400">Loading Profile...</div>;

  return (
    <div className="max-w-5xl mx-auto bg-[#F8FAFC] min-h-screen font-sans selection:bg-blue-100 pb-10">
      <nav className="p-4 flex items-center justify-between border-b bg-white/70 backdrop-blur-md sticky top-0 z-50">
        <button onClick={() => router.push('/home')} className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-blue-600 transition-all">
          <ChevronLeft size={18} /> Back Home
        </button>
        <span className="text-[9px] font-black uppercase tracking-[3px] text-slate-400">Booking Confirmed</span>
        <div className="w-[80px]" />
      </nav>

      <main className="p-4 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        
        {/* LEFT: COMPACT TICKET */}
        <div className="md:col-span-5 space-y-4">
           <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden">
              <div className="p-5 bg-slate-900 text-white flex items-center gap-4">
                 <img src={booking?.doc?.image} className="w-12 h-12 rounded-2xl object-cover ring-2 ring-white/10" alt="dr" />
                 <div>
                    <h2 className="text-sm font-black tracking-tight leading-none">Dr. {booking?.doc?.name}</h2>
                    <p className="text-cyan-400 text-[8px] font-black uppercase tracking-widest mt-1">{booking?.doc?.specialty}</p>
                 </div>
              </div>

              <div className="p-6 space-y-6">
                 <div className="flex justify-between items-center">
                    <div>
                       <p className="text-[8px] font-black text-slate-300 uppercase tracking-widest">Digital Token</p>
                       <p className="text-4xl font-black text-slate-900 italic tracking-tighter">#{String(booking?.token || '01').padStart(2, '0')}</p>
                    </div>
                    <div className="text-right space-y-1">
                       <p className="text-[10px] font-bold text-slate-700 flex items-center justify-end gap-1"><CalendarDays size={12} className="text-blue-500"/> {booking?.date}</p>
                       <p className="text-[10px] font-bold text-slate-700 flex items-center justify-end gap-1"><Clock size={12} className="text-blue-500"/> {booking?.time}</p>
                    </div>
                 </div>

                 <button className="w-full py-3 bg-blue-50 text-blue-600 rounded-xl font-black uppercase text-[8px] tracking-widest border border-dashed border-blue-200 hover:bg-blue-100 flex items-center justify-center gap-2 transition-all">
                   <Calendar size={14}/> Add to Calendar
                 </button>
              </div>

              <div className="flex items-center px-1">
                 <div className="w-4 h-4 bg-[#F8FAFC] rounded-full -ml-2 border-r border-slate-100" />
                 <div className="border-t border-dashed border-slate-200 flex-1 mx-1" />
                 <div className="w-4 h-4 bg-[#F8FAFC] rounded-full -mr-2 border-l border-slate-100" />
              </div>
              <div className="p-4 bg-slate-50/50 text-center">
                 <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest leading-none tracking-[2px]">PearlThought Health Network</p>
              </div>
           </motion.div>

           <button onClick={() => router.push('/home')} className="w-full py-4 bg-white border border-slate-200 text-slate-900 rounded-2xl font-black uppercase text-[9px] tracking-[2px] shadow-sm flex items-center justify-center gap-2 hover:bg-slate-50 transition-all">
             <Home size={16}/> Go to Dashboard
           </button>
        </div>

        {/* RIGHT: DETAILED PATIENT FORM */}
        <div className="md:col-span-7">
           <AnimatePresence mode="wait">
             {!submitted ? (
               <motion.div initial={{ x: 10, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="bg-white p-6 md:p-8 rounded-[2rem] border border-slate-200 shadow-sm space-y-6">
                  <div>
                    <h3 className="text-lg font-black text-slate-900 leading-none">Patient Information</h3>
                    <p className="text-slate-400 text-[9px] font-bold uppercase tracking-widest mt-2">These details will be shared with your doctor</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="relative md:col-span-2">
                       <User className="absolute left-4 top-4 text-slate-400" size={16}/>
                       <input value={pName} onChange={e=>setPName(e.target.value)} placeholder="Full Patient Name" className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-none rounded-xl font-bold text-xs focus:ring-2 focus:ring-blue-100 outline-none" />
                    </div>

                    {/* Age */}
                    <div className="relative">
                       <Plus className="absolute left-4 top-4 text-slate-400" size={16}/>
                       <input value={pAge} onChange={e=>setPAge(e.target.value)} type="number" placeholder="Age" className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-none rounded-xl font-bold text-xs focus:ring-2 focus:ring-blue-100 outline-none" />
                    </div>

                    {/* Gender Dropdown */}
                    <div className="relative">
                       <select value={pGender} onChange={e=>setPGender(e.target.value)} className="w-full pl-4 pr-4 py-3.5 bg-slate-50 border-none rounded-xl font-bold text-xs focus:ring-2 focus:ring-blue-100 outline-none appearance-none cursor-pointer">
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                       </select>
                       <div className="absolute right-4 top-4 pointer-events-none text-slate-400 text-[10px]">▼</div>
                    </div>

                    {/* Relation Dropdown */}
                    <div className="relative md:col-span-2">
                       <Users2 className="absolute left-4 top-4 text-slate-400" size={16}/>
                       <select value={pRelation} onChange={e=>setPRelation(e.target.value)} className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-none rounded-xl font-bold text-xs focus:ring-2 focus:ring-blue-100 outline-none appearance-none cursor-pointer">
                          <option value="Self">Self (Myself)</option>
                          <option value="Mother">Mother</option>
                          <option value="Father">Father</option>
                          <option value="Son">Son</option>
                          <option value="Daughter">Daughter</option>
                          <option value="Brother">Brother</option>
                          <option value="Sister">Sister</option>
                          <option value="Friend">Friend</option>
                          <option value="Other">Other</option>
                       </select>
                       <div className="absolute right-4 top-4 pointer-events-none text-slate-400 text-[10px]">▼</div>
                    </div>

                    {/* Symptoms/Problem */}
                    <div className="relative md:col-span-2">
                       <FileText className="absolute left-4 top-4 text-slate-400" size={16}/>
                       <textarea value={pProblem} onChange={e=>setPProblem(e.target.value)} placeholder="Symptoms / Health Issues (e.g. Cough, Back Pain...)" className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-none rounded-xl font-bold text-xs h-24 focus:ring-2 focus:ring-blue-100 resize-none outline-none" />
                    </div>
                  </div>

                  <button onClick={saveToDoctorDashboard} className="w-full py-4 bg-blue-600 text-white rounded-xl font-black uppercase text-[10px] tracking-widest shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95">
                    Submit Details to Doctor
                  </button>
               </motion.div>
             ) : (
               <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="bg-emerald-50 border border-emerald-100 p-10 rounded-[2.5rem] text-center">
                  <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white shadow-lg">
                    <CheckCircle2 size={24} />
                  </div>
                  <h3 className="text-lg font-black text-emerald-900 tracking-tight leading-none">Records Updated!</h3>
                  <p className="text-emerald-700/60 text-[10px] font-bold mt-3 uppercase tracking-widest leading-relaxed">The doctor has received the patient details.<br/>Appointment is fully synchronized.</p>
               </motion.div>
             )}
           </AnimatePresence>
        </div>
      </main>
    </div>
  );
}