 "use client";
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HiOutlineBell, HiOutlineLogout, HiCheckCircle, HiOutlineClock, HiOutlinePencil,
  HiX, HiOutlineTrash, HiOutlineThumbUp, HiOutlineDocumentText, HiOutlineUserCircle, 
  HiOutlineShieldCheck, HiOutlineUserGroup, HiOutlineChatAlt, HiOutlineAcademicCap,
  HiOutlineBriefcase, HiOutlineCurrencyRupee, HiOutlineLocationMarker, HiOutlineTranslate, 
  HiOutlineInformationCircle, HiOutlineStar, HiOutlinePaperClip, HiOutlineEye, 
  HiOutlineHeart, HiOutlineExclamation, HiOutlineBeaker 
} from 'react-icons/hi';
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
      const key = `slots_${loggedInUser.contact}_${selectedDate}`;
      setCurrentSlots(JSON.parse(localStorage.getItem(key) || '[]'));
      setIsLoaded(true);
    } catch (e) { console.error(e); }
  }, [router, selectedDate]);

  useEffect(() => { syncData(); const interval = setInterval(syncData, 3000); return () => clearInterval(interval); }, [syncData]);

  const addSlot = () => {
    if (!slotStart || !slotEnd) return;
    const timeStr = `${slotStart} - ${slotEnd} (${shift})`;
    const key = `slots_${user.contact}_${selectedDate}`;
    const updated = [...currentSlots, timeStr].sort();
    localStorage.setItem(key, JSON.stringify(updated));
    setCurrentSlots(updated);
    setSlotStart(""); setSlotEnd("");
    alert("Slot range added!");
  };

  if (!isLoaded || !user) return <div className="h-screen flex items-center justify-center font-black text-blue-600 animate-pulse bg-white tracking-[8px]">INITIALISING DOCTOR CONSOLE...</div>;

  return (
    <div className="min-h-screen bg-[#F4F7FE] text-slate-800 font-sans text-left text-sm selection:bg-blue-600 selection:text-white">
      <nav className="fixed top-0 w-full z-[100] bg-white/70 backdrop-blur-2xl border-b border-slate-200/60 px-6 py-2 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-10">
            <span className="text-xl font-black text-blue-600 tracking-tighter cursor-pointer">PearlThought.</span>
            <div className="hidden lg:flex gap-1 bg-slate-100 p-1 rounded-2xl border border-slate-200">
              {['Overview', 'Appointments', 'Feedback', 'Profile'].map(t => (
                <button key={`nav-btn-${t}`} onClick={() => setActiveTab(t)} className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === t ? 'bg-white text-blue-600 shadow-md' : 'text-slate-500 hover:text-slate-800'}`}>{t}</button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div onClick={() => setActiveTab('Notifications')} className="relative p-2.5 bg-white border border-slate-200 rounded-2xl cursor-pointer hover:shadow-lg active:scale-90 transition-all group">
              <HiOutlineBell size={22} className={activeTab === 'Notifications' ? 'text-blue-600' : 'text-slate-400'} />
              {notifs.length > 0 && <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full animate-ping" />}
            </div>
            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.contact}`} className="w-11 h-11 rounded-2xl border-2 border-white shadow-xl cursor-pointer hover:rotate-6 transition-all" onClick={() => setActiveTab('Profile')} alt="dr-avatar" />
            <HiOutlineLogout onClick={() => { localStorage.removeItem('userLogin'); router.push('/'); }} className="text-slate-400 cursor-pointer hover:text-red-500" size={24} />
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-20 px-6 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'Overview' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-left font-sans">
                 {[{l:'Waiting List',v:'08',c:'text-blue-600',bg:'bg-blue-50',i:<HiOutlineUserGroup size={24}/>},
                   {l:'Total Cured',v:'1.2k',c:'text-emerald-600',bg:'bg-emerald-50',i:<HiCheckCircle size={24}/>},
                   {l:'Avg Rating',v:'4.9',c:'text-amber-600',bg:'bg-amber-50',i:<HiOutlineStar size={24}/>},
                   {l:'PHR Reviews',v:notifs.length,c:'text-indigo-600',bg:'bg-indigo-50',i:<HiOutlineChatAlt size={24}/>}
                 ].map((s,i)=>(
                   <div key={`stat-${i}`} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-blue-900/5 text-left transition-all hover:scale-[1.02]">
                     <div className={`${s.bg} ${s.c} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-inner`}>{s.i}</div>
                     <p className="text-[11px] font-black text-slate-400 uppercase tracking-[3px] mb-2">{s.l}</p>
                     <h3 className={`text-4xl font-black ${s.c} tracking-tighter`}>{s.v}</h3>
                   </div>
                 ))}
              </div>

              <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm text-left relative overflow-hidden">
                <div className="absolute top-0 right-0 w-80 h-80 bg-blue-50/50 rounded-full -mr-40 -mt-40 blur-[100px] pointer-events-none" />
                <h3 className="text-lg font-black mb-10 uppercase text-slate-400 text-[11px] tracking-[3px] flex items-center gap-2 relative z-10 font-sans"><HiOutlineClock className="text-blue-600"/> Clinical Scheduler</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 relative z-10">
                   <input type="date" value={selectedDate} onChange={e=>setSelectedDate(e.target.value)} className="p-4 bg-slate-50 border-none rounded-2xl font-black text-blue-600 shadow-inner focus:ring-4 ring-blue-50 transition-all outline-none" />
                   <div className="flex gap-2 md:col-span-2">
                      <input type="time" value={slotStart} onChange={e=>setSlotStart(e.target.value)} className="w-1/2 p-4 bg-slate-50 border-none rounded-2xl font-black shadow-inner outline-none" />
                      <input type="time" value={slotEnd} onChange={e=>setSlotEnd(e.target.value)} className="w-1/2 p-4 bg-slate-50 border-none rounded-2xl font-black shadow-inner outline-none" />
                   </div>
                   <select value={shift} onChange={e=>setShift(e.target.value)} className="p-4 bg-slate-50 border-none rounded-2xl font-black text-xs uppercase tracking-widest shadow-inner outline-none cursor-pointer">
                      <option>Morning</option><option>Afternoon</option><option>Evening</option>
                   </select>
                </div>
                <button onClick={addSlot} className="px-16 py-4 bg-blue-600 text-white rounded-[2rem] font-black uppercase text-[10px] tracking-[4px] shadow-2xl shadow-blue-500/30 active:scale-95 transition-all relative z-10 hover:bg-blue-700">Establish Session Timing</button>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-12 relative z-10 text-left">
                   {currentSlots.map((s, idx) => (
                     <div key={`slot-range-${idx}-${Math.random()}`} className="bg-white border border-slate-100 p-4 rounded-2xl flex justify-between items-center group hover:border-blue-200 transition-all shadow-sm">
                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-tighter">{s}</span>
                        <HiX onClick={()=>{
                           const updated = currentSlots.filter(x=>x!==s); setCurrentSlots(updated);
                           localStorage.setItem(`slots_${user.contact}_${selectedDate}`, JSON.stringify(updated));
                        }} className="text-slate-300 hover:text-red-500 cursor-pointer transition-colors scale-125 hover:rotate-90"/>
                     </div>
                   ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Appointments' && <DoctorAppointments user={user} key="dr-apps-mod" />}
          {activeTab === 'Feedback' && <FeedbackModule user={user} key="dr-feedback-mod" />}
          {activeTab === 'Profile' && <DoctorProfile user={user} setUser={setUser} key="dr-profile-mod" />}
          {activeTab === 'Notifications' && <NotificationsPanel notifs={notifs} contact={user.contact} setNotifs={setNotifs} key="dr-notifs-mod" />}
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

  useEffect(() => { 
    const sync = () => setApps(JSON.parse(localStorage.getItem(`dr_appointments_${user.contact}`) || '[]'));
    sync();
    const interval = setInterval(sync, 3000);
    return () => clearInterval(interval);
  }, [user.contact]);

  const completeApp = () => {
    if(!rx || !activeSession) return;
    const updated = apps.map(a => a.id === activeSession.id ? { ...a, status: 'Completed', prescription: rx } : a);
    localStorage.setItem(`dr_appointments_${user.contact}`, JSON.stringify(updated));
    const pNotifs = JSON.parse(localStorage.getItem(`notifs_${activeSession.patientContact}`) || '[]');
    const uniqueId = `rx-delivery-${Date.now()}-${Math.random()}`;
    localStorage.setItem(`notifs_${activeSession.patientContact}`, JSON.stringify([{ id: uniqueId, msg: `Treatment Report Shared by Dr. ${user.name}`, time: "Just now" }, ...pNotifs]));
    setApps(updated); setActiveSession(null); setRx("");
    alert("PHR Updated & Report Dispatched!");
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex gap-2 p-1.5 bg-slate-200/50 rounded-2xl w-fit mx-auto lg:mx-0 shadow-inner">
        {['Upcoming', 'Completed', 'Canceled'].map(t => (
          <button key={`tab-btn-${t}`} onClick={() => setFilter(t)} className={`px-10 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filter === t ? 'bg-white text-blue-600 shadow-xl' : 'text-slate-500 hover:text-slate-800'}`}>{t}</button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6">
        {apps.filter(a => a.status === filter).map((a) => (
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} key={`app-card-id-${a.id}-${Math.random()}`} className="bg-white border border-slate-100 p-10 rounded-[4rem] shadow-xl shadow-blue-900/5 text-left space-y-8 hover:border-blue-200 transition-all group">
            <div className="flex justify-between items-start">
               <div className="flex gap-6 text-left">
                  <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-[2rem] flex items-center justify-center text-3xl font-black shadow-inner ring-4 ring-white">{a.patientName?.[0]}</div>
                  <div className="space-y-1 text-left">
                     <h4 className="font-black text-2xl text-slate-900 tracking-tighter leading-none">{a.patientName}</h4>
                     <p className="text-[11px] text-blue-600 font-black uppercase tracking-widest">{a.date} • {a.time}</p>
                     <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Patient Contact: {a.patientContact}</p>
                  </div>
               </div>
               <span className={`px-6 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest ${a.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'}`}>{a.status}</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <button onClick={() => setActiveSession(a)} className="py-5 bg-slate-50 rounded-3xl text-[11px] font-black uppercase tracking-[2px] flex items-center justify-center gap-3 hover:bg-slate-100 transition-all border border-slate-100 shadow-sm"> <HiOutlineUserCircle size={22}/> Access Medical History</button>
               {a.status === 'Upcoming' && <button onClick={() => setActiveSession(a)} className="py-5 bg-blue-600 text-white rounded-3xl text-[11px] font-black uppercase tracking-[2px] shadow-xl shadow-blue-500/20 active:scale-95 transition-all">Start PHR Review</button>}
            </div>

            {a.status === 'Completed' && (
              <div className="p-8 bg-emerald-50/50 rounded-[3rem] border-2 border-emerald-100 shadow-inner text-left font-sans">
                 <p className="text-[10px] font-black uppercase text-emerald-600 mb-4 tracking-[3px] leading-none">Diagnostic Advice Sent</p>
                 <p className="text-base font-bold text-slate-700 leading-relaxed italic">"{a.prescription}"</p>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {activeSession && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md text-left">
             <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white w-full max-w-6xl rounded-[4rem] p-12 space-y-8 shadow-2xl max-h-[95vh] overflow-y-auto custom-scroll text-left font-sans">
               <div className="flex justify-between items-center border-b border-slate-100 pb-8 text-left">
                  <div className="flex items-center gap-5 text-left font-sans">
                    <div className="w-16 h-16 bg-blue-600 rounded-3xl flex items-center justify-center text-white font-black text-2xl shadow-xl">{activeSession.patientName[0]}</div>
                    <div className="text-left font-sans"><h3 className="text-3xl font-black text-slate-900 tracking-tighter leading-none font-sans">PHR Portal: {activeSession.patientName}</h3><p className="text-[11px] font-black text-blue-600 uppercase tracking-[4px] mt-1 text-left font-sans">Session UID: {activeSession.id.slice(0,10)}</p></div>
                  </div>
                  <HiX onClick={()=>setActiveSession(null)} className="cursor-pointer text-slate-300 hover:text-red-500 transition-all scale-150" size={24}/>
               </div>
               
               <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 text-left font-sans">
                  <div className="lg:col-span-2 space-y-10 text-left font-sans">
                     <h4 className="font-black text-xs uppercase text-blue-600 tracking-[4px] bg-blue-50 w-fit px-4 py-1.5 rounded-xl text-left">Verified patient History (6-Sections)</h4>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left font-sans">
                        {/* 6 Sections Rendering Logic */}
                        {[
                          {id:'personal', l:'Identity', i:<HiOutlineUserCircle/>, c:'text-blue-600', b:'border-blue-100', bg:'bg-blue-50'},
                          {id:'physical', l:'Body Stats', i:<HiOutlineHeart/>, c:'text-emerald-600', b:'border-emerald-100', bg:'bg-emerald-50'},
                          {id:'lifestyle', l:'Habits', i:<HiOutlineStar/>, c:'text-indigo-600', b:'border-indigo-100', bg:'bg-indigo-50'},
                          {id:'insurance', l:'clinical Cover', i:<HiOutlineShieldCheck/>, c:'text-amber-600', b:'border-amber-100', bg:'bg-amber-50'},
                          {id:'medical', l:'History', i:<HiOutlineExclamation/>, c:'text-red-600', b:'border-red-100', bg:'bg-red-50'},
                          {id:'allergies', l:'Sensitivities', i:<HiOutlineBeaker/>, c:'text-yellow-600', b:'border-yellow-100', bg:'bg-yellow-50'}
                        ].map(s => (
                          <div key={s.id} className={`p-8 bg-slate-50 rounded-[3.5rem] border ${s.b} shadow-inner transition-all hover:bg-white text-left font-sans`}>
                             <h4 className={`text-[11px] font-black ${s.c} uppercase mb-5 tracking-[3px] border-b pb-3 flex items-center gap-2 text-left uppercase`}>
                                {s.i} {s.l} Module
                             </h4>
                             <div className="grid grid-cols-1 gap-3 text-left font-sans font-black">
                                {Object.entries(activeSession.patientProfile?.[s.id] || {}).map(([k, v]: any) => (
                                  <div key={`det-modal-${k}`} className="flex justify-between items-center bg-white/50 px-4 py-1.5 rounded-xl text-left font-sans font-black">
                                     <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest text-left font-sans font-black">{k.replace('_',' ')}</p>
                                     <p className="text-sm font-black text-slate-800 capitalize leading-none font-sans font-black">{v || 'N/A'}</p>
                                  </div>
                                ))}
                             </div>
                          </div>
                        ))}
                     </div>
                     <div className="p-10 bg-slate-900 rounded-[3.5rem] border-2 border-slate-100 text-white shadow-inner relative overflow-hidden text-left font-sans">
                        <HiOutlinePaperClip className="absolute top-6 right-6 opacity-20 text-white" size={64}/>
                        <h4 className="font-black text-xs uppercase text-blue-400 tracking-[3px] mb-4 text-left uppercase">Patient Reported Problem</h4>
                        <p className="text-xl font-bold leading-relaxed italic text-slate-200 text-left">"{activeSession.problem || "No intake description provided."}"</p>
                        {activeSession.patientProfile?.docs?.filename && (
                          <button onClick={()=>alert(`Opening PHR Vault Secure File: ${activeSession.patientProfile.docs.filename}`)} className="mt-8 flex items-center gap-3 bg-blue-600 px-8 py-4 rounded-3xl text-white font-black text-xs hover:bg-white hover:text-blue-600 transition-all uppercase tracking-widest font-sans"><HiOutlineEye size={20}/> Access Clinical Attachment</button>
                        )}
                     </div>
                  </div>

                  <div className="space-y-8 text-left bg-white font-sans">
                     <h4 className="font-black text-xs uppercase text-emerald-600 tracking-[4px] bg-emerald-50 w-fit px-4 py-2 rounded-xl text-left font-sans">Diagnostic Treatment Console</h4>
                     <textarea value={rx} onChange={e=>setRx(e.target.value)} placeholder="Type medications, dosage and professional recovery instructions..." className="w-full p-8 bg-slate-50 border-none rounded-[3.5rem] font-bold text-sm h-[450px] outline-none shadow-inner focus:ring-4 ring-blue-50 transition-all text-left font-sans" />
                     <button onClick={completeApp} className="w-full py-7 bg-blue-600 text-white rounded-[3rem] font-black uppercase text-[12px] tracking-[5px] shadow-[0_20px_50px_rgba(37,99,235,0.3)] active:scale-95 transition-all hover:bg-blue-700 font-sans">Validate & Dispatch Report</button>
                  </div>
               </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DoctorProfile({ user, setUser }: any) {
  const [edit, setEdit] = useState(false);
  const [prof, setProf] = useState(user);
  const fields = [
    {id:'name',l:'Legal Name',i:<HiOutlineUserCircle/>},
    {id:'specialty',l:'Department Specialty',i:<HiOutlineShieldCheck/>},
    {id:'edu',l:'Clinical Certifications',i:<HiOutlineAcademicCap/>},
    {id:'exp',l:'Medical Experience',i:<HiOutlineBriefcase/>},
    {id:'fee',l:'Service Fee (PHR)',i:<HiOutlineCurrencyRupee/>},
    {id:'lang',l:'Linguistic Expert',i:<HiOutlineTranslate/>},
    {id:'address',l:'Practice Location',i:<HiOutlineLocationMarker/>},
  ];

  const save = () => {
    const updated = { ...user, ...prof };
    const all = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    localStorage.setItem('registeredUsers', JSON.stringify(all.map((u:any)=>u.contact === user.contact ? updated : u)));
    localStorage.setItem('userLogin', JSON.stringify(updated));
    setUser(updated); setEdit(false);
    alert("PHR Practitioner Profile Synced! ✅");
  };

  return (
    <div className="max-w-4xl mx-auto bg-white border border-slate-100 p-16 rounded-[5rem] shadow-2xl shadow-blue-900/5 text-left relative overflow-hidden font-sans uppercase">
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-50/50 rounded-full -mr-40 -mt-40 blur-[100px] pointer-events-none text-left font-sans" />
      <div className="flex flex-col md:flex-row items-center gap-12 border-b border-slate-100 pb-12 mb-12 relative z-10 text-center md:text-left font-sans uppercase">
        <div className="relative group font-sans">
          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.contact}`} className="w-44 h-44 rounded-[4rem] bg-blue-50 border-8 border-white shadow-2xl transition-all font-sans uppercase" alt="dr" />
          <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-4 rounded-3xl shadow-lg border-4 border-white group-hover:scale-110 transition-transform font-sans uppercase"><HiOutlineShieldCheck size={28}/></div>
        </div>
        <div className="flex-1 space-y-3 text-left font-sans uppercase">
           <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-none text-left uppercase font-sans font-black">Dr. {user.name}</h2>
           <p className="text-[12px] font-black text-blue-600 uppercase tracking-[6px] bg-blue-50 px-6 py-2 rounded-full inline-block text-left font-sans tracking-widest font-sans uppercase font-black">Practitioner UID: PT-{user.contact}</p>
        </div>
        <button onClick={()=>setEdit(!edit)} className={`p-6 rounded-[2rem] transition-all shadow-xl ${edit ? 'bg-blue-600 text-white shadow-lg' : 'bg-white text-slate-400 border border-slate-100'}`}><HiOutlinePencil size={28}/></button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10 text-left font-sans uppercase font-black font-sans uppercase font-black">
         {fields.map(f => (
           <div key={`field-prof-p-${f.id}`} className="space-y-3 text-left font-sans uppercase font-black font-sans uppercase font-black">
              <label className="text-[11px] font-black text-slate-400 uppercase ml-4 tracking-[3px] flex items-center gap-2 text-left font-sans uppercase font-black">{f.i} {f.l}</label>
              <input disabled={!edit} value={prof[f.id] || ""} onChange={e=>setProf({...prof, [f.id]:e.target.value})} className="w-full p-6 bg-slate-50 border-none rounded-[2.5rem] font-bold text-slate-800 outline-none focus:ring-4 ring-blue-50 transition-all shadow-inner text-left font-sans uppercase font-black" />
           </div>
         ))}
         <div className="md:col-span-2 space-y-3 text-left font-sans uppercase font-black font-sans uppercase font-black">
            <label className="text-[11px] font-black text-slate-400 uppercase ml-4 tracking-[3px] flex items-center gap-2 text-left font-sans uppercase font-black font-sans uppercase font-black"><HiOutlineInformationCircle/> About practitioner</label>
            <textarea disabled={!edit} value={prof.bio || ""} onChange={e=>setProf({...prof, bio:e.target.value})} className="w-full p-8 bg-slate-50 border-none rounded-[3.5rem] font-bold text-slate-800 h-40 outline-none focus:ring-4 ring-blue-50 transition-all resize-none shadow-inner text-left font-sans uppercase font-black font-sans uppercase font-black" />
         </div>
      </div>
      {edit && <motion.button initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} onClick={save} className="w-full mt-12 py-7 bg-blue-600 text-white rounded-[3rem] font-black uppercase text-[12px] tracking-[6px] shadow-2xl active:scale-95 transition-all hover:bg-blue-700 font-sans uppercase font-black">Synchronize practitioner Profile</motion.button>}
    </div>
  );
}

function FeedbackModule({ user }: any) {
  const [apps, setApps] = useState<any[]>([]);
  useEffect(() => { setApps(JSON.parse(localStorage.getItem(`dr_appointments_${user.contact}`) || '[]').filter((a:any)=>a.feedback)); }, [user.contact]);
  return (
    <div className="max-w-3xl mx-auto space-y-8 text-left font-sans uppercase font-black">
      <h3 className="font-black text-3xl tracking-tighter mb-12 flex items-center gap-4 text-slate-900 uppercase text-left font-sans uppercase font-black">Patient Testimonials</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left font-sans uppercase font-black">
        {apps.map((a, idx) => (
          <div key={`feedback-idx-${idx}-${Math.random()}`} className="bg-white border border-slate-100 p-10 rounded-[4rem] shadow-xl relative group transition-all hover:shadow-2xl text-left font-sans uppercase font-black">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-400" />
            <div className="flex gap-5 mb-8 text-left font-sans uppercase font-black text-left">
                <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center font-black text-slate-400 text-xl font-sans uppercase font-black font-sans uppercase font-black font-sans uppercase font-black">{a.patientName[0]}</div>
                <div className="text-left font-sans uppercase font-black font-sans uppercase font-black font-sans uppercase font-black"><p className="font-black text-slate-900 text-lg leading-none text-left font-sans uppercase font-black">{a.patientName}</p><p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mt-2 text-left font-sans uppercase font-black">{a.date}</p></div>
            </div>
            <p className="text-lg font-bold text-slate-700 italic leading-relaxed text-left font-sans uppercase font-black font-sans uppercase font-black font-sans uppercase font-black font-sans uppercase font-black font-sans uppercase font-black font-sans uppercase font-black font-sans uppercase font-black">"{a.feedback}"</p>
          </div>
        ))}
      </div>
      {apps.length === 0 && <div className="py-32 text-center text-slate-200 font-black uppercase text-xs tracking-[8px] font-sans uppercase font-black">No PHR Reviews Indexed</div>}
    </div>
  );
}

function NotificationsPanel({ notifs, contact, setNotifs }: any) {
  return (
    <div className="max-w-xl mx-auto space-y-6 text-left font-sans uppercase font-black">
      <div className="flex justify-between items-center px-4 mb-4 text-left font-sans uppercase font-black">
        <h3 className="font-black text-3xl text-slate-900 tracking-tighter text-left uppercase font-sans uppercase font-black font-sans uppercase font-black">System Alerts</h3>
        <button onClick={()=>{localStorage.removeItem(`dr_notifs_${contact}`); setNotifs([]);}} className="text-[11px] font-black text-red-500 uppercase tracking-widest hover:underline transition-all underline-offset-8 font-sans uppercase font-black">Flush Logs</button>
      </div>
      <AnimatePresence mode="popLayout">
        {notifs.map((n, idx) => (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0, x: 50 }} key={`notif-log-${idx}-${Math.random()}`} className="bg-white border border-slate-100 p-8 rounded-[3rem] flex justify-between items-center text-left shadow-xl shadow-blue-900/5 hover:border-blue-200 transition-all group text-left font-sans uppercase font-black">
            <div className="flex-1 pr-6 relative text-left font-sans tracking-tight uppercase font-black font-sans uppercase font-black font-sans uppercase font-black"><p className="text-sm font-bold text-slate-800 leading-snug text-left font-sans uppercase font-black font-sans uppercase font-black font-sans uppercase font-black">{n.msg}</p><span className="text-[9px] text-slate-400 font-black mt-2 block tracking-widest uppercase text-left font-sans uppercase font-black font-sans uppercase font-black font-sans uppercase font-black">{n.time}</span></div>
            <button onClick={() => {
               const up = notifs.filter((x:any)=>x.id !== n.id); setNotifs(up);
               localStorage.setItem(`dr_notifs_${contact}`, JSON.stringify(up));
            }} className="p-3 bg-slate-50 text-slate-300 hover:text-red-500 rounded-2xl transition-all group-hover:rotate-90 uppercase font-black font-sans uppercase font-black font-sans uppercase font-black"><HiX size={22} /></button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}