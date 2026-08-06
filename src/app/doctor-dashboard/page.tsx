 "use client";
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HiOutlineBell, HiOutlineLogout, HiCheckCircle, HiOutlineClock, HiOutlinePencil,
  HiX, HiOutlineTrash, HiOutlineUserGroup, HiOutlineChatAlt, HiOutlineStar, 
  HiOutlineUserCircle, HiOutlineShieldCheck, HiOutlineAcademicCap,
  HiOutlineBriefcase, HiOutlineCurrencyRupee, HiOutlineLocationMarker, HiOutlineTranslate, HiOutlineHeart, HiOutlineExclamation, HiOutlineBeaker
} from 'react-icons/hi';
import { ShieldCheck, GraduationCap, Clock } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function DoctorDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Overview');
  const [user, setUser] = useState<any>(null);
  const [notifs, setNotifs] = useState<any[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [currentSlots, setCurrentSlots] = useState<string[]>([]);
  const [slotStart, setSlotStart] = useState("");
  const [slotEnd, setSlotEnd] = useState("");
  const [shift, setShift] = useState("Morning");

  const syncData = useCallback(() => {
    try {
      const loggedInUser = JSON.parse(localStorage.getItem('userLogin') || 'null');
      if (!loggedInUser || loggedInUser.role !== 'Doctor') { router.push('/login'); return; }
      setUser(loggedInUser);
      setNotifs(JSON.parse(localStorage.getItem(`dr_notifs_${loggedInUser.contact}`) || '[]'));
      
      // Fetch Slots for selected date
      const key = `slots_${loggedInUser.contact}_${selectedDate}`;
      setCurrentSlots(JSON.parse(localStorage.getItem(key) || '[]'));
      
      setIsLoaded(true);
    } catch (e) { console.error(e); }
  }, [router, selectedDate]);

  useEffect(() => { 
    syncData(); 
    const interval = setInterval(syncData, 3000); 
    return () => clearInterval(interval); 
  }, [syncData]);

  const addSlot = () => {
    if (!slotStart || !slotEnd) return;
    const timeStr = `${slotStart} - ${slotEnd} (${shift})`;
    const key = `slots_${user.contact}_${selectedDate}`;
    const updated = [...currentSlots, timeStr].sort();
    localStorage.setItem(key, JSON.stringify(updated));
    setCurrentSlots(updated);
    setSlotStart(""); setSlotEnd("");
    alert("Slot Added! 🕒");
  };

  const removeSlot = (idx: number) => {
    const updated = currentSlots.filter((_, i) => i !== idx);
    const key = `slots_${user.contact}_${selectedDate}`;
    localStorage.setItem(key, JSON.stringify(updated));
    setCurrentSlots(updated);
  };

  if (!isLoaded || !user) return <div className="h-screen flex items-center justify-center font-bold text-blue-600 animate-pulse bg-white tracking-[10px] font-black uppercase italic">Securing Portal...</div>;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans selection:bg-blue-600 selection:text-white font-black uppercase italic">
      <nav className="fixed top-0 w-full z-[100] bg-white/80 backdrop-blur-xl border-b border-slate-200 px-6 py-3 shadow-sm font-black">
        <div className="max-w-7xl mx-auto flex justify-between items-center font-black">
          <div className="flex items-center gap-8 font-black">
            <span className="text-xl font-black text-blue-600 tracking-tighter italic">PearlThought.</span>
            <div className="hidden lg:flex gap-1 bg-slate-100/50 p-1 rounded-xl font-black">
              {['Overview', 'Appointments', 'Feedback', 'Profile'].map(t => (
                <button key={t} onClick={() => setActiveTab(t)} className={`px-5 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${activeTab === t ? 'bg-white text-blue-600 shadow-sm ring-1 ring-slate-200' : 'text-slate-500 hover:text-slate-800'}`}>{t}</button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4 font-black">
            <div onClick={() => setActiveTab('Notifications')} className="relative p-2.5 bg-white border border-slate-200 rounded-xl cursor-pointer hover:shadow-md transition-all font-black">
              <HiOutlineBell size={20} className={activeTab === 'Notifications' ? 'text-blue-600' : 'text-slate-400'} />
              {notifs.length > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white" />}
            </div>
            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.contact}`} className="w-10 h-10 rounded-xl border border-slate-200 shadow-sm cursor-pointer hover:scale-105 transition-transform font-black" onClick={() => setActiveTab('Profile')} />
            <HiOutlineLogout onClick={() => { localStorage.removeItem('userLogin'); router.push('/'); }} className="text-slate-400 cursor-pointer hover:text-red-500 transition-colors font-black" size={22}/>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-20 px-6 max-w-7xl mx-auto font-black italic">
        <AnimatePresence mode="wait">
          {activeTab === 'Overview' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 font-black italic">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 font-black">
                  {[
                    {l:'Live Queue',v:'08',c:'text-blue-600',bg:'bg-blue-50',i:<HiOutlineUserGroup size={20}/>},
                    {l:'Patients',v:'1.2k',c:'text-emerald-600',bg:'bg-emerald-50',i:<HiCheckCircle size={20}/>},
                    {l:'Rating',v:'4.9',c:'text-amber-600',bg:'bg-amber-50',i:<HiOutlineStar size={20}/>},
                    {l:'Insights',v:notifs.length,c:'text-indigo-600',bg:'bg-indigo-50',i:<HiOutlineChatAlt size={20}/>}
                  ].map((s,i)=>(
                    <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm font-black">
                      <div className={`${s.bg} ${s.c} w-10 h-10 rounded-xl flex items-center justify-center mb-4 font-black`}>{s.i}</div>
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-[3px] mb-1 font-black">{s.l}</p>
                      <h3 className={`text-2xl font-black ${s.c} tracking-tighter font-black`}>{s.v}</h3>
                    </div>
                  ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 font-black">
                {/* Availability Form */}
                <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden font-black">
                  <h3 className="text-sm font-black mb-6 uppercase text-slate-400 tracking-[3px] flex items-center gap-2 font-black">
                    <HiOutlineClock className="text-blue-600"/> Availability Scheduler
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 font-black">
                    <div className="space-y-2 font-black">
                      <label className="text-[9px] text-slate-400 ml-2 font-black">SELECT DATE</label>
                      <input type="date" value={selectedDate} onChange={e=>setSelectedDate(e.target.value)} className="w-full p-4 bg-slate-50 border-none rounded-xl font-black text-blue-600 shadow-inner outline-none text-xs" />
                    </div>
                    <div className="space-y-2 font-black">
                      <label className="text-[9px] text-slate-400 ml-2 font-black">SHIFT</label>
                      <select value={shift} onChange={e=>setShift(e.target.value)} className="w-full p-4 bg-slate-50 border-none rounded-xl font-black text-[9px] uppercase tracking-widest shadow-inner cursor-pointer">
                        <option>Morning</option><option>Afternoon</option><option>Evening</option>
                      </select>
                    </div>
                    <input type="time" value={slotStart} onChange={e=>setSlotStart(e.target.value)} className="p-4 bg-slate-50 border-none rounded-xl font-black shadow-inner outline-none text-xs" />
                    <input type="time" value={slotEnd} onChange={e=>setSlotEnd(e.target.value)} className="p-4 bg-slate-50 border-none rounded-xl font-black shadow-inner outline-none text-xs" />
                  </div>
                  <button onClick={addSlot} className="w-full py-4 bg-blue-600 text-white rounded-xl font-black uppercase text-[9px] tracking-[4px] shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all font-black">Confirm & Add Slot</button>
                </div>

                {/* Slots List Display */}
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm font-black">
                   <h3 className="text-[10px] font-black mb-6 uppercase text-slate-400 tracking-[3px] font-black">Active Slots ({selectedDate})</h3>
                   <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 font-black">
                      {currentSlots.length > 0 ? currentSlots.map((s, idx) => (
                        <div key={idx} className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl border border-slate-100 font-black">
                          <span className="text-[10px] font-black text-slate-700 font-black italic">{s}</span>
                          <HiOutlineTrash onClick={()=>removeSlot(idx)} className="text-slate-300 hover:text-red-500 cursor-pointer font-black" size={18}/>
                        </div>
                      )) : <p className="text-[8px] text-slate-400 text-center py-10 font-black uppercase">No Slots Defined</p>}
                   </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Appointments' && <DoctorAppointments user={user} />}
          {activeTab === 'Feedback' && <FeedbackModule user={user} />}
          {activeTab === 'Profile' && <DoctorProfile user={user} setUser={setUser} />}
          {activeTab === 'Notifications' && <NotificationsPanel notifs={notifs} contact={user.contact} setNotifs={setNotifs} />}
        </AnimatePresence>
      </main>
    </div>
  );
}

function DoctorAppointments({ user }: any) {
  const [filter, setFilter] = useState('Upcoming');
  const [apps, setApps] = useState<any[]>([]);
  const [activeSession, setActiveSession] = useState<any>(null);
  const [rx, setRx] = useState("");
  const [timings, setTimings] = useState("");

  useEffect(() => { 
    const sync = () => setApps(JSON.parse(localStorage.getItem(`dr_appointments_${user.contact}`) || '[]'));
    sync();
    const interval = setInterval(sync, 3000);
    return () => clearInterval(interval);
  }, [user.contact]);

  const completeApp = () => {
    if(!rx || !activeSession) return;
    const updatedRecord = { ...activeSession, status: 'Completed', prescription: rx, timingInstructions: timings, completedAt: new Date().toLocaleString() };
    const allPApps = JSON.parse(localStorage.getItem('userAppointments') || '[]');
    localStorage.setItem('userAppointments', JSON.stringify(allPApps.map((a: any) => a.id === activeSession.id ? updatedRecord : a)));
    const updatedDApps = apps.map(a => a.id === activeSession.id ? updatedRecord : a);
    localStorage.setItem(`dr_appointments_${user.contact}`, JSON.stringify(updatedDApps));
    
    const pNotifs = JSON.parse(localStorage.getItem(`notifs_${activeSession.patientContact}`) || '[]');
    localStorage.setItem(`notifs_${activeSession.patientContact}`, JSON.stringify([{ id: Date.now(), msg: `Comprehensive PHR Report Dispatched by Dr. ${user.name}`, time: "Just now" }, ...pNotifs]));
    
    setActiveSession(null); setRx(""); setTimings("");
    alert("Full Clinical Record Dispatched! ✅");
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 font-black">
      <div className="flex gap-1 p-1 bg-slate-200/40 rounded-xl w-fit mx-auto border border-white font-black">
        {['Upcoming', 'Completed', 'Canceled'].map(t => (
          <button key={t} onClick={() => setFilter(t)} className={`px-8 py-2.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${filter === t ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>{t}</button>
        ))}
      </div>
      
      <div className="grid grid-cols-1 gap-4 font-black">
        {apps.filter(a => a.status === filter).map((a) => (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} key={a.id} className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm flex flex-col md:flex-row justify-between items-center gap-6 hover:border-blue-300 transition-all font-black italic">
            <div className="flex items-center gap-5 w-full font-black">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-xl font-black">{a.patientName?.[0]}</div>
              <div className="text-left font-black">
                <h4 className="font-black text-lg text-slate-900 tracking-tight leading-none uppercase italic font-black">Dr. {a.patientName}</h4>
                <p className="text-[9px] font-black text-blue-600 tracking-[2px] font-black">{a.date} | {a.time}</p>
              </div>
            </div>
            <button onClick={() => setActiveSession(a)} className="w-full md:w-auto px-8 py-3 bg-slate-900 text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-blue-600 font-black">Assessment</button>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {activeSession && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm font-black">
             <motion.div className="bg-white w-full max-w-6xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] font-black">
               <div className="px-6 py-4 bg-blue-600 text-white flex justify-between items-center font-black">
                 <h3 className="text-sm font-black uppercase font-black">Clinical Portal: {activeSession.patientName}</h3>
                 <HiX onClick={()=>setActiveSession(null)} className="cursor-pointer font-black" size={24}/>
               </div>

               {/* 3-COLUMN OPTIMIZED VIEW */}
               <div className="flex-1 overflow-y-auto p-8 grid grid-cols-1 lg:grid-cols-3 gap-8 bg-slate-50 font-black">
                {/* COLUMN 1: PATIENT DATA SHIELD (VAULT) */}
                <div className="bg-white p-6 rounded-2xl border shadow-sm space-y-4 font-black">
                   <h4 className="text-[9px] text-blue-600 tracking-widest mb-4 border-b pb-2 uppercase font-black">PATIENT_DATA_SHIELD</h4>
                   {activeSession.patientProfile ? Object.entries(activeSession.patientProfile).map(([section, details]: any) => (
                     <div key={section} className="mb-4 font-black">
                       <p className="text-[7px] text-slate-400 font-black mb-2 uppercase font-black">{section}</p>
                       {Object.entries(details).map(([k, v]: any) => (
                         <div key={k} className="flex justify-between text-[10px] bg-slate-50 p-2 rounded mb-1 font-black">
                           <span className="text-slate-400 font-black">{k}</span>
                           <span className="text-slate-900 font-black italic">{v || 'N/A'}</span>
                         </div>
                       ))}
                     </div>
                   )) : <p className="text-xs italic text-red-500 font-black">Vault Decryption Failed / No History</p>}
                </div>

                {/* COLUMN 2 & 3: SYMPTOMS & CLINICAL BOX */}
                <div className="lg:col-span-2 space-y-6 font-black">
                   <div className="bg-slate-900 p-8 rounded-2xl text-white shadow-xl italic font-black">
                      <p className="text-[8px] text-blue-400 tracking-[4px] mb-4 font-black">CHIEF_COMPLAINT_NARRATIVE</p>
                      <p className="text-xl font-medium font-black">"{activeSession.problem}"</p>
                   </div>
                   <div className="bg-white p-8 rounded-2xl border shadow-sm space-y-6 font-black">
                      <div className="space-y-2 font-black">
                        <label className="text-[9px] text-slate-400 font-black">DIAGNOSIS & PRESCRIPTION (RX)</label>
                        <textarea value={rx} onChange={e=>setRx(e.target.value)} placeholder="Type medications and diagnosis..." className="w-full p-4 bg-slate-50 border rounded-xl h-40 outline-none focus:ring-2 ring-blue-500 font-sans font-black" />
                      </div>
                      <div className="space-y-2 font-black">
                        <label className="text-[9px] text-slate-400 font-black">TIMING PROTOCOL</label>
                        <textarea value={timings} onChange={e=>setTimings(e.target.value)} placeholder="e.g. 1-0-1 After Food..." className="w-full p-4 bg-slate-50 border rounded-xl h-20 outline-none focus:ring-2 ring-blue-500 font-sans font-black" />
                      </div>
                      <button onClick={completeApp} className="w-full py-4 bg-blue-600 text-white rounded-xl font-black uppercase tracking-widest hover:bg-blue-700 font-black">Dispatch PHR Report</button>
                   </div>
                </div>
               </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FeedbackModule({ user }: any) {
  const [apps, setApps] = useState<any[]>([]);
  useEffect(() => { setApps(JSON.parse(localStorage.getItem(`dr_appointments_${user.contact}`) || '[]').filter((a:any)=>a.feedback)); }, [user.contact]);
  return (
    <div className="max-w-4xl mx-auto space-y-6 text-left font-black uppercase italic">
      <h3 className="text-xl font-black tracking-tighter text-slate-900 font-black">Patient Sentiments</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-black">
        {apps.map((a, idx) => (
          <div key={idx} className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm border-l-4 border-blue-600 font-black">
            <div className="flex gap-4 mb-4 font-black">
                <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center font-black text-lg font-black">{a.patientName[0]}</div>
                <div><p className="font-black text-slate-900 text-sm uppercase italic font-black">{a.patientName}</p><p className="text-[8px] text-slate-400 font-black">{a.date}</p></div>
            </div>
            <p className="text-xs font-bold text-slate-600 italic font-black">"{a.feedback}"</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function DoctorProfile({ user, setUser }: any) {
  const [edit, setEdit] = useState(false);
  const [prof, setProf] = useState(user);
  const save = () => {
    const updated = { ...user, ...prof };
    const all = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    localStorage.setItem('registeredUsers', JSON.stringify(all.map((u:any)=>u.contact === user.contact ? updated : u)));
    localStorage.setItem('userLogin', JSON.stringify(updated));
    setUser(updated); setEdit(false);
    alert("Profile Updated! ✅");
  };
  return (
    <div className="max-w-4xl mx-auto bg-white border border-slate-200 p-8 rounded-3xl shadow-sm font-black uppercase italic text-left">
      <div className="flex flex-col md:flex-row items-center gap-8 mb-8 border-b pb-8 font-black">
        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.contact}`} className="w-32 h-32 rounded-2xl bg-blue-50 border-4 border-white shadow-lg font-black" />
        <div className="flex-1 text-left space-y-3 font-black">
           <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic font-black">Dr. {user.name}</h2>
           <p className="text-[10px] font-black text-blue-600 tracking-[4px] bg-blue-50 px-4 py-1.5 rounded-full inline-block font-black">ID: PT-{user.contact}</p>
        </div>
        <button onClick={()=>setEdit(!edit)} className={`p-4 rounded-xl shadow-sm font-black ${edit ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}><HiOutlinePencil size={22}/></button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-black">
           <input disabled={!edit} value={prof.name} onChange={e=>setProf({...prof, name:e.target.value})} className="p-4 bg-slate-50 border-none rounded-xl font-black italic shadow-inner font-black" placeholder="Legal Name" />
           <input disabled={!edit} value={prof.specialty} onChange={e=>setProf({...prof, specialty:e.target.value})} className="p-4 bg-slate-50 border-none rounded-xl font-black italic shadow-inner font-black" placeholder="Specialty" />
      </div>
      {edit && <button onClick={save} className="w-full mt-8 py-5 bg-blue-600 text-white rounded-xl font-black uppercase tracking-[6px] shadow-lg font-black">Lock Changes</button>}
    </div>
  );
}

function NotificationsPanel({ notifs, contact, setNotifs }: any) {
  return (
    <div className="max-w-xl mx-auto space-y-4 font-black uppercase italic">
      <div className="flex justify-between items-center px-4 mb-4 font-black">
        <h3 className="font-black text-xl text-slate-900 tracking-tighter uppercase font-black">Alert Stream</h3>
        <button onClick={()=>{localStorage.removeItem(`dr_notifs_${contact}`); setNotifs([]);}} className="text-[9px] font-black text-red-500 uppercase tracking-widest underline font-black">Clear All</button>
      </div>
      <AnimatePresence mode="popLayout">
        {notifs.map((n, idx) => (
          <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0, x: 20 }} key={idx} className="bg-white border border-slate-200 p-6 rounded-2xl flex justify-between items-center shadow-sm hover:border-blue-200 transition-all font-black">
            <div className="flex-1 pr-6 font-black"><p className="text-xs font-bold text-slate-800 leading-snug uppercase font-black">{n.msg}</p><span className="text-[8px] text-slate-400 font-black mt-2 block tracking-widest font-black">{n.time}</span></div>
            <button onClick={() => {
               const up = notifs.filter((x:any)=>x.id !== n.id); setNotifs(up);
               localStorage.setItem(`dr_notifs_${contact}`, JSON.stringify(up));
            }} className="p-2 bg-slate-50 text-slate-300 hover:text-red-500 rounded-lg transition-all font-black"><HiX size={18} /></button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}