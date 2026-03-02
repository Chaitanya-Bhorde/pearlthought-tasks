 "use client";
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HiOutlineCalendar, HiOutlineBell, HiOutlineLogout, HiOutlinePencil, HiX, 
  HiOutlineDocumentText, HiOutlineBookmark, HiOutlineChatAlt2, HiOutlineHeart, 
  HiOutlineClipboardList, HiOutlineBeaker, HiOutlineExclamation, HiOutlineUpload, 
  HiOutlineShieldCheck, HiOutlineUserCircle, HiOutlineClock, HiOutlineStar, HiOutlinePaperClip, HiOutlineEye, HiOutlineTrash, HiOutlineRefresh
} from 'react-icons/hi';
import { useRouter } from 'next/navigation';

const initialDoctors = [
  { id: '1', name: 'Kumar Das', specialty: 'Ophthalmologist', rating: 4.8, image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=800' },
  { id: '2', name: 'Aditi Sharma', specialty: 'Dermatologist', rating: 4.9, image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800' },
  { id: '3', name: 'Sameer Khan', specialty: 'Neurologist', rating: 5.0, image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800' }
];

export default function PatientDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Doctors');
  const [user, setUser] = useState<any>(null);
  const [notifs, setNotifs] = useState<any[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const fetchGlobalData = useCallback(() => {
    try {
      const loggedInUser = JSON.parse(localStorage.getItem('userLogin') || 'null');
      if (!loggedInUser || loggedInUser.role !== 'Patient') { router.push('/login'); return; }
      setUser(loggedInUser);
      setNotifs(JSON.parse(localStorage.getItem(`notifs_${loggedInUser.contact}`) || '[]'));
      setIsLoaded(true);
    } catch(e) { console.error(e); }
  }, [router]);

  useEffect(() => { fetchGlobalData(); const interval = setInterval(fetchGlobalData, 3000); return () => clearInterval(interval); }, [fetchGlobalData]);

  const removeNotif = (id: string) => {
    const updated = notifs.filter(n => n.id !== id);
    setNotifs(updated);
    localStorage.setItem(`notifs_${user?.contact}`, JSON.stringify(updated));
  };

  if (!isLoaded || !user) return <div className="h-screen flex items-center justify-center font-black text-blue-600 animate-pulse bg-white tracking-[10px] uppercase">Secure PHR Vault...</div>;

  return (
    <div className="min-h-screen bg-[#F4F7FE] text-slate-800 font-sans text-left text-sm selection:bg-blue-600 selection:text-white">
      <nav className="fixed top-0 w-full z-[100] bg-white/80 backdrop-blur-2xl border-b border-slate-200/60 px-6 py-2 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-left text-sm font-sans uppercase font-black">
          <div className="flex items-center gap-10">
            <div className="flex items-center gap-2 cursor-pointer text-left" onClick={() => setActiveTab('Doctors')}>
              <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-xl shadow-blue-500/20"><HiOutlineShieldCheck size={24}/></div>
              <span className="text-xl font-black text-slate-900 tracking-tighter leading-none text-left uppercase">PearlThought.</span>
            </div>
            <div className="hidden lg:flex gap-1 bg-slate-200/40 p-1 rounded-2xl text-left">
              {['Doctors', 'Appointments', 'Calendar', 'Profile'].map((tab) => (
                <button key={`pt-nav-tab-${tab}`} onClick={() => setActiveTab(tab)} className={`px-8 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 ${activeTab === tab ? 'bg-white text-blue-600 shadow-xl shadow-blue-500/10' : 'text-slate-500 hover:text-slate-900'}`}>{tab}</button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-6 text-left">
            <div onClick={() => setActiveTab('Notifications')} className="relative p-2.5 bg-white border border-slate-200 rounded-2xl cursor-pointer hover:shadow-lg transition-all active:scale-90">
              <HiOutlineBell size={22} className={activeTab === 'Notifications' ? 'text-blue-600' : 'text-slate-500'} />
              {notifs.length > 0 && <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full animate-bounce" />}
            </div>
            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.contact}`} className="w-11 h-11 rounded-2xl bg-blue-50 border-2 border-white shadow-xl cursor-pointer hover:rotate-6 transition-transform" onClick={() => setActiveTab('Profile')} alt="pfp" />
            <HiOutlineLogout onClick={() => { localStorage.removeItem('userLogin'); router.push('/'); }} className="text-slate-400 cursor-pointer hover:text-red-500 transition-colors" size={24}/>
          </div>
        </div>
      </nav>

      <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'Doctors' && <DoctorsModule router={router} key="p-docs-mod" />}
          {activeTab === 'Appointments' && <AppointmentsModule user={user} router={router} key="p-apps-mod" />}
          {activeTab === 'Profile' && <MedicalVault user={user} setUser={setUser} key="p-vault-mod" />}
          {activeTab === 'Calendar' && <PatientTimeline key="p-timeline-mod" />}
          {activeTab === 'Notifications' && <NotificationModule notifs={notifs} removeNotif={removeNotif} key="p-notifs-mod" />}
        </AnimatePresence>
      </main>
    </div>
  );
}

function MedicalVault({ user, setUser }: any) {
  const sections = [
    { id: 'personal', label: 'Identity Vault', icon: <HiOutlineUserCircle/>, bg: 'bg-blue-50', c: 'text-blue-600', b: 'border-blue-100' },
    { id: 'physical', label: 'Anthropometric Measurements', icon: <HiOutlineHeart/>, bg: 'bg-emerald-50', c: 'text-emerald-600', b: 'border-emerald-100' },
    { id: 'lifestyle', label: 'Addictions', icon: <HiOutlineStar/>, bg: 'bg-indigo-50', c: 'text-indigo-600', b: 'border-indigo-100' },
    { id: 'insurance', label: 'clinical Cover', icon: <HiOutlineShieldCheck/>, bg: 'bg-amber-50', c: 'text-amber-600', b: 'border-amber-100' },
    { id: 'medical', label: 'Conditions', icon: <HiOutlineExclamation/>, bg: 'bg-red-50', c: 'text-red-600', b: 'border-red-100' },
    { id: 'allergies', label: 'Sensitivities', icon: <HiOutlineBeaker/>, bg: 'bg-yellow-50', c: 'text-yellow-600', b: 'border-yellow-100' }
  ];

  const [data, setData] = useState<any>(user.medicalProfile || {
    personal: { Age: '25', Gender: 'Male', Blood_Group: 'A+' },
    physical: { Height: '175cm', Weight: '70kg', BMI: '22.8' },
    lifestyle: { Smoking: 'No', Alcohol: 'No' },
    insurance: { Provider: 'HealthSure', Number: 'PH-9921' },
    medical: { Condition_Summary: 'Normal' },
    allergies: { Sensitivities: 'None' },
    docs: { filename: '', uploaded: false }
  });

  const saveVault = () => {
    const updated = { ...user, medicalProfile: data };
    const all = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    localStorage.setItem('registeredUsers', JSON.stringify(all.map((u:any)=>u.contact === user.contact ? updated : u)));
    localStorage.setItem('userLogin', JSON.stringify(updated));
    setUser(updated); alert("Vault Synced! ✅");
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 text-left font-sans">
      <div className="flex justify-between items-center mb-8 px-4 text-left">
         <h3 className="text-3xl font-black text-slate-900 tracking-tighter uppercase text-left">PHR clinical Vault</h3>
         <button onClick={saveVault} className="px-12 py-4 bg-blue-600 text-white rounded-[2rem] font-black text-[11px] uppercase tracking-[4px] shadow-2xl hover:bg-blue-700 transition-all">Push to cloud</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
        {sections.map(s => (
          <div key={s.id} className={`bg-white border ${s.b} p-8 rounded-[3.5rem] shadow-xl shadow-blue-900/5 relative group transition-all hover:scale-[1.02] text-left`}>
             <div className={`${s.bg} ${s.c} w-10 h-10 rounded-xl flex items-center justify-center mb-6 shadow-inner`}>{s.icon}</div>
             <h4 className="text-sm font-black text-slate-800 mb-6 tracking-tight leading-none text-left uppercase">{s.label}</h4>
             <div className="space-y-4 text-left">
                {Object.entries(data[s.id] || {}).map(([k, v]: any) => (
                  <div key={k} className="flex justify-between items-center border-b border-slate-50 pb-2 text-left">
                     <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest text-left">{k.replace('_', ' ')}:</p>
                     <input value={v} onChange={(e)=>{
                        const newData = {...data}; newData[s.id][k] = e.target.value; setData(newData);
                     }} className={`text-right bg-transparent border-none outline-none text-xs font-black ${s.c} w-1/2 p-0 focus:ring-0`} />
                  </div>
                ))}
             </div>
          </div>
        ))}
      </div>

      <div className="bg-white border p-12 rounded-[4rem] flex flex-col items-center border-dashed border-slate-200 shadow-xl shadow-blue-900/5 text-center">
          <HiOutlineUpload size={50} className="text-blue-200 mb-6" />
          <input type="file" id="patient-vault-final-v4" className="hidden" onChange={e => { const newData = {...data}; newData.docs = { filename: e.target.files?.[0]?.name, uploaded: true }; setData(newData); }} />
          <div className="flex gap-4">
             <label htmlFor="patient-vault-final-v4" className="px-16 py-5 bg-slate-900 text-white rounded-[2rem] font-black text-[12px] cursor-pointer hover:bg-blue-600 transition-all uppercase tracking-[4px] shadow-2xl">Browse files</label>
             {data.docs?.uploaded && <button onClick={()=>alert(`Opening: ${data.docs.filename}`)} className="p-5 bg-emerald-50 text-emerald-600 rounded-[2rem] shadow-lg hover:bg-emerald-600 hover:text-white transition-all"><HiOutlineEye size={24}/></button>}
          </div>
          {data.docs?.uploaded && <div className="mt-8 flex items-center gap-3 bg-blue-50 px-6 py-2 rounded-2xl text-blue-600 font-black text-xs uppercase tracking-widest animate-pulse font-sans"><HiOutlinePaperClip size={18}/> Encrypted PHR Link established</div>}
      </div>
    </div>
  );
}

function DoctorsModule({ router }: any) {
  const [doctors, setDoctors] = useState<any[]>([]);
  useEffect(() => {
    const registered = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const dynamic = registered.filter((u: any) => u.role === 'Doctor').map((d: any) => ({
      id: d.contact, name: d.name, specialty: d.specialty || 'General Practitioner', image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${d.contact}`, rating: 5.0, exp: d.exp || 'Qualified', fee: d.fee || '₹800'
    }));
    setDoctors([...initialDoctors, ...dynamic]);
  }, []);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left font-sans font-black">
      {doctors.map(dr => (
        <motion.div key={dr.id} whileHover={{ y: -12 }} className="bg-white border border-slate-100 rounded-[3.5rem] p-8 shadow-xl shadow-blue-900/5 transition-all text-left group">
          <div className="relative mb-8 text-left">
             <img src={dr.image} className="w-full h-44 rounded-[2.5rem] object-cover shadow-inner bg-slate-50" alt="dr" />
             <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-4 py-1.5 rounded-2xl flex items-center gap-1.5 shadow-xl font-sans"><HiOutlineStar className="text-amber-500" size={16}/><span className="text-xs font-black">{dr.rating}</span></div>
          </div>
          <h3 className="text-xl font-black text-slate-900 tracking-tighter leading-none mb-2 text-left uppercase">Dr. {dr.name}</h3>
          <p className="text-[11px] text-blue-600 font-black uppercase tracking-[3px] mb-3 text-left font-sans">{dr.specialty}</p>
          <div className="flex gap-4 text-[9px] font-black text-slate-400 uppercase tracking-widest mb-8 text-left font-sans">
             <span>{dr.exp} Experience</span> • <span>{dr.fee} Fee</span>
          </div>
          <button onClick={() => router.push(`/booking/${dr.id}`)} className="w-full py-5 bg-slate-900 text-white rounded-[2rem] font-black text-[11px] uppercase tracking-[4px] hover:bg-blue-600 shadow-2xl transition-all font-sans">View Schedule</button>
        </motion.div>
      ))}
    </div>
  );
}

function AppointmentsModule({ user, router }: any) {
  const [filter, setFilter] = useState('Upcoming');
  const [apps, setApps] = useState<any[]>([]);
  const [activeReport, setActiveReport] = useState<any>(null);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const syncApps = () => {
      const all = JSON.parse(localStorage.getItem('userAppointments') || '[]');
      setApps(all.map((a: any) => {
        const drApps = JSON.parse(localStorage.getItem(`dr_appointments_${a.doc.id}`) || '[]');
        return drApps.find((d: any) => d.id === a.id) || a;
      }));
    };
    syncApps();
    const interval = setInterval(syncApps, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleAction = (id: string, docId: string, type: 'cancel' | 'reschedule') => {
    const confirmMsg = type === 'cancel' ? "Cancel this appointment permanently?" : "Reschedule this appointment? (Old slot will be freed)";
    if (!window.confirm(confirmMsg)) return;

    const allApps = JSON.parse(localStorage.getItem('userAppointments') || '[]');
    const drApps = JSON.parse(localStorage.getItem(`dr_appointments_${docId}`) || '[]');

    if (type === 'cancel') {
      const updatedP = allApps.map((a: any) => a.id === id ? { ...a, status: 'Canceled' } : a);
      const updatedD = drApps.map((a: any) => a.id === id ? { ...a, status: 'Canceled' } : a);
      localStorage.setItem('userAppointments', JSON.stringify(updatedP));
      localStorage.setItem(`dr_appointments_${docId}`, JSON.stringify(updatedD));
      setApps(updatedP);
    } else {
      const cleanedP = allApps.filter((a: any) => a.id !== id);
      const cleanedD = drApps.filter((a: any) => a.id !== id);
      localStorage.setItem('userAppointments', JSON.stringify(cleanedP));
      localStorage.setItem(`dr_appointments_${docId}`, JSON.stringify(cleanedD));
      router.push(`/booking/${docId}`);
    }
  };

  const submitFeedback = (app: any) => {
    if(!feedback) return;
    const all = JSON.parse(localStorage.getItem('userAppointments') || '[]');
    const drApps = JSON.parse(localStorage.getItem(`dr_appointments_${app.doc.id}`) || '[]');
    const updateLocal = all.map((a:any)=>a.id === app.id ? {...a, feedback} : a);
    const updateDr = drApps.map((a:any)=>a.id === app.id ? {...a, feedback} : a);
    localStorage.setItem('userAppointments', JSON.stringify(updateLocal));
    localStorage.setItem(`dr_appointments_${app.doc.id}`, JSON.stringify(updateDr));
    alert("Feedback Published! ⭐");
    setActiveReport(null); setFeedback("");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 text-left text-sm font-sans font-black">
      <div className="flex gap-2 p-1.5 bg-slate-200/50 rounded-2xl w-fit shadow-inner mx-auto lg:mx-0">
        {['Upcoming', 'Completed', 'Canceled'].map(t => (
          <button key={`filt-p-${t}`} onClick={() => setFilter(t)} className={`px-10 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filter === t ? 'bg-white text-blue-600 shadow-xl shadow-blue-500/10' : 'text-slate-500'}`}>{t}</button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-8 text-left font-sans">
        {apps.filter(a => a.status === filter).map(a => (
          <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} key={`p-app-row-${a.id}-${Math.random()}`} className="bg-white border border-slate-100 p-10 rounded-[4rem] flex flex-col lg:flex-row justify-between items-center gap-10 shadow-xl shadow-blue-900/5 transition-all hover:border-blue-200 text-left">
            <div className="flex items-center gap-8 w-full text-left font-sans">
              <img src={a.doc?.image} className="w-24 h-24 rounded-[2rem] object-cover ring-8 ring-slate-50 shadow-xl" alt="dr" />
              <div className="flex-1 space-y-1 text-left">
                 <h4 className="font-black text-2xl text-slate-900 tracking-tighter leading-none text-left font-sans uppercase">Dr. {a.doc?.name}</h4>
                 <p className="text-[11px] text-blue-600 font-black uppercase tracking-[3px] block mt-2 text-left font-sans">{a.doc?.specialty} • {a.status}</p>
                 <div className="flex gap-4 mt-4 text-slate-400 font-bold uppercase text-[10px] text-left font-sans tracking-widest">
                    <span className="flex items-center gap-1.5"><HiOutlineCalendar size={16}/> {a.date}</span>
                    <span className="flex items-center gap-1.5"><HiOutlineClock size={16}/> {a.time}</span>
                 </div>
              </div>
            </div>
            <div className="flex gap-4 w-full lg:w-auto text-left">
              {filter === 'Upcoming' && (
                <div className="flex gap-2">
                   <button onClick={() => handleAction(a.id, a.doc.id, 'reschedule')} className="px-6 py-4 bg-blue-50 text-blue-600 rounded-2xl font-black uppercase text-[10px] flex items-center gap-2 hover:bg-blue-100"><HiOutlineRefresh size={18}/> Reschedule</button>
                   <button onClick={() => handleAction(a.id, a.doc.id, 'cancel')} className="px-6 py-4 bg-red-50 text-red-500 rounded-2xl font-black uppercase text-[10px] flex items-center gap-2 hover:bg-red-100"><HiOutlineTrash size={18}/> Cancel</button>
                </div>
              )}
              {filter === 'Completed' && (
                <button onClick={() => setActiveReport(a)} className="w-full lg:w-auto px-12 py-4 bg-blue-600 text-white rounded-[1.5rem] font-black uppercase text-[10px] tracking-widest shadow-xl active:scale-95 transition-all flex items-center justify-center gap-3 font-sans uppercase tracking-[2px]"><HiOutlineDocumentText size={18}/> Review diagnostic Report</button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {activeReport && (
           <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
              <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="bg-white w-full max-w-5xl rounded-[4rem] p-12 shadow-2xl space-y-10 text-left max-h-[90vh] overflow-y-auto custom-scroll text-left">
                 <div className="flex justify-between items-start border-b pb-8 border-slate-100 text-left">
                    <div className="space-y-1 text-left">
                      <h3 className="text-4xl font-black text-slate-900 tracking-tighter text-left uppercase font-sans">Clinical protocol Summary</h3>
                      <p className="text-[11px] font-black text-blue-600 uppercase tracking-[4px] text-left font-sans">Practitioner: Dr. {activeReport.doc.name} • Session: {activeReport.id.slice(0,8)}</p>
                    </div>
                    <HiX onClick={()=>setActiveReport(null)} className="cursor-pointer text-slate-300 hover:text-red-500 transition-all scale-150 hover:rotate-90" />
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
                    <div className="space-y-8 bg-slate-50 p-10 rounded-[3.5rem] shadow-inner text-left font-sans tracking-widest uppercase">
                       <div className="space-y-3 text-left">
                          <h4 className="font-black text-xs uppercase text-emerald-600 tracking-[3px] bg-emerald-50 w-fit px-4 py-1 rounded-xl text-left">Professional clinical Advice</h4>
                          <p className="text-lg font-bold text-slate-700 leading-relaxed italic text-left normal-case">"{activeReport.prescription || "Diagnosis pending clinical review"}"</p>
                       </div>
                    </div>

                    <div className="space-y-8 text-left font-sans uppercase tracking-widest">
                       {!activeReport.feedback ? (
                         <div className="space-y-6 text-left">
                            <h4 className="font-black text-xs uppercase text-amber-600 tracking-[3px] bg-amber-50 w-fit px-4 py-1 rounded-xl text-left font-sans">Practitioner Testimonial</h4>
                            <textarea value={feedback} onChange={e=>setFeedback(e.target.value)} placeholder="Type review..." className="w-full p-8 bg-slate-50 border-none rounded-[3rem] font-bold text-sm h-48 outline-none shadow-inner focus:ring-4 ring-amber-50 transition-all font-sans normal-case" />
                            <button onClick={()=>submitFeedback(activeReport)} className="w-full py-6 bg-amber-500 text-white rounded-[2rem] font-black uppercase text-[11px] tracking-widest shadow-xl active:scale-95 transition-all font-sans">Sync Review</button>
                         </div>
                       ) : (
                         <div className="p-12 bg-amber-50/50 rounded-[4rem] border-2 border-amber-100 text-center relative overflow-hidden font-sans uppercase font-black">
                            <div className="absolute top-4 right-6 text-amber-200"><HiOutlineChatAlt2 size={64}/></div>
                            <p className="text-[10px] font-black text-amber-600 uppercase tracking-[4px] mb-6 relative z-10 text-center font-sans">Feedback Indexed</p>
                            <p className="text-xl font-bold text-amber-900 italic leading-relaxed text-center font-sans normal-case">"{activeReport.feedback}"</p>
                         </div>
                       )}
                    </div>
                 </div>
              </motion.div>
           </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function PatientTimeline() {
  const [apps, setApps] = useState<any[]>([]);
  useEffect(() => { setApps(JSON.parse(localStorage.getItem('userAppointments') || '[]').filter((a:any)=>a.status !== 'Canceled')); }, []);
  return (
    <div className="bg-white border rounded-[4rem] p-12 shadow-sm text-left relative overflow-hidden font-sans">
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-50/50 rounded-full -mr-40 -mt-40 blur-[100px] pointer-events-none" />
      <h3 className="text-3xl font-black mb-12 tracking-tight flex items-center gap-4 text-slate-900 uppercase tracking-tighter relative z-10 text-left font-sans">Medical chronology</h3>
      <div className="space-y-12">
        {apps.map(a => (
          <div key={`timeline-${a.id}-${Math.random()}`} className="flex gap-10 items-start border-b border-slate-50 pb-12 last:border-0 relative z-10 text-left">
             <div className="w-24 text-center shrink-0">
                <span className="text-xs font-black text-slate-300 uppercase tracking-widest text-center font-sans">{new Date(a.date).toLocaleString('default', { month: 'short' })}</span>
                <span className="text-5xl font-black text-slate-900 block mt-1 text-center font-sans">{new Date(a.date).getDate()}</span>
             </div>
             <div className={`flex-1 p-10 rounded-[3.5rem] border-l-[14px] shadow-xl ${a.status === 'Completed' ? 'bg-emerald-50/50 border-emerald-500 shadow-emerald-900/5' : 'bg-blue-50/50 border-blue-500 shadow-blue-900/5'} text-left`}>
                <p className="text-[11px] font-black text-blue-600 uppercase mb-3 tracking-[3px] leading-none text-left font-sans">{a.time}</p>
                <h4 className="font-black text-2xl text-slate-800 tracking-tighter text-left uppercase font-sans">PHR Session: Dr. {a.doc.name}</h4>
                <p className="text-xs font-bold text-slate-400 mt-2 uppercase tracking-widest text-left font-sans">{a.doc.specialty} • {a.status}</p>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NotificationModule({ notifs, removeNotif }: any) {
  return (
    <div className="max-w-2xl mx-auto space-y-6 text-left font-sans">
      <h3 className="font-black text-3xl text-left px-4 tracking-tighter text-slate-900 uppercase font-sans">System alerts</h3>
      <AnimatePresence mode="popLayout">
        {notifs.map((n: any) => (
          <motion.div initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 100, opacity: 0 }} key={`p-notif-${n.id}-${Math.random()}`} className="bg-white border border-slate-100 p-8 rounded-[3rem] flex justify-between items-center shadow-xl shadow-blue-900/5 hover:border-blue-200 transition-all text-left group">
            <div className="flex-1 pr-6 relative text-left">
              <div className="w-1.5 h-10 bg-blue-600 absolute -left-4 top-0 rounded-full opacity-0 group-hover:opacity-100 transition-all text-left font-sans" />
              <p className="text-sm font-black text-slate-800 leading-relaxed text-left font-sans">{n.msg}</p>
              <span className="text-[10px] text-slate-400 font-black uppercase tracking-[2px] block mt-3 text-left font-sans">{n.time}</span>
            </div>
            <button onClick={() => removeNotif(n.id)} className="p-4 bg-slate-50 text-slate-300 hover:text-red-500 hover:rotate-90 rounded-2xl transition-all"><HiX size={20} /></button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}