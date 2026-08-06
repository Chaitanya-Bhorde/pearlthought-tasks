 "use client";
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HiOutlineBell, HiOutlineLogout, HiOutlineShieldCheck, HiOutlineUserCircle, HiOutlineHeart, 
  HiOutlineStar, HiX, HiOutlineCalendar, HiOutlineClock, HiOutlineDocumentText, HiOutlineRefresh, HiOutlineTrash, HiOutlineSearch, HiOutlineBeaker, HiOutlineExclamation, HiOutlineDocumentDownload
} from 'react-icons/hi';
import { ShieldCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';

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

  if (!isLoaded || !user) return <div className="h-screen flex items-center justify-center font-bold text-blue-600 animate-pulse bg-white tracking-[12px] uppercase italic font-black">Decrypting PHR Vault...</div>;

  return (
    <div className="min-h-screen bg-[#F4F7FE] text-slate-800 font-sans selection:bg-blue-600 selection:text-white font-black uppercase italic">
      <nav className="fixed top-0 w-full z-[100] bg-white/70 backdrop-blur-md border-b border-slate-200 px-6 py-3 shadow-sm font-black uppercase italic">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-8 font-black uppercase italic">
            <div className="flex items-center gap-2 cursor-pointer group font-black uppercase italic" onClick={() => setActiveTab('Doctors')}>
              <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg font-black uppercase italic"><HiOutlineShieldCheck size={22}/></div>
              <span className="text-xl font-black text-slate-900 tracking-tighter uppercase font-black uppercase italic">PearlThought.</span>
            </div>
            <div className="hidden lg:flex gap-1 bg-slate-200/30 p-1 rounded-xl font-black uppercase italic">
              {['Doctors', 'Appointments', 'Calendar', 'Profile'].map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={`px-6 py-2.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all duration-300 ${activeTab === tab ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>{tab}</button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4 font-black uppercase italic">
            <div onClick={() => setActiveTab('Notifications')} className="relative p-2.5 hover:bg-slate-100 rounded-xl cursor-pointer transition-all font-black uppercase italic">
              <HiOutlineBell size={22} className={activeTab === 'Notifications' ? 'text-blue-600' : 'text-slate-400'} />
              {notifs.length > 0 && <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white animate-bounce" />}
            </div>
            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.contact}`} className="w-10 h-10 rounded-xl border border-slate-200 cursor-pointer shadow-sm hover:scale-105 transition-all font-black uppercase italic" onClick={() => setActiveTab('Profile')} />
            <HiOutlineLogout onClick={() => { localStorage.removeItem('userLogin'); router.push('/'); }} className="text-slate-400 cursor-pointer hover:text-red-500 transition-colors ml-2 font-black uppercase italic" size={24}/>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-20 px-6 max-w-7xl mx-auto font-black uppercase italic">
        <AnimatePresence mode="wait">
          {activeTab === 'Doctors' && <DoctorsModule router={router} key="p-docs" />}
          {activeTab === 'Appointments' && <AppointmentsModule user={user} router={router} key="p-apps" />}
          {activeTab === 'Profile' && <MedicalVault user={user} setUser={setUser} key="p-vault" />}
          {activeTab === 'Calendar' && <PatientTimeline key="p-timeline" />}
          {activeTab === 'Notifications' && <NotificationModule notifs={notifs} removeNotif={(id:any)=>{
            const updated = notifs.filter(n => n.id !== id);
            localStorage.setItem(`notifs_${user?.contact}`, JSON.stringify(updated));
            fetchGlobalData();
          }} key="p-notifs" />}
        </AnimatePresence>
      </main>
    </div>
  );
}

function DoctorsModule({ router }: any) {
  const [doctors, setDoctors] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [spec, setSpec] = useState("All");

  useEffect(() => {
    const registered = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const dynamic = registered.filter((u: any) => u.role === 'Doctor').map((d: any) => ({
      id: d.contact, name: d.name, specialty: d.specialty || 'General Practitioner', image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${d.contact}`, rating: 5.0, fee: d.fee || '₹800'
    }));
    setDoctors(dynamic);
  }, []);

  const filtered = doctors.filter(d => (spec === "All" || d.specialty === spec) && d.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-10 font-black uppercase italic">
      <div className="flex flex-col md:flex-row gap-4 bg-white p-6 rounded-3xl shadow-sm border border-slate-200 relative overflow-hidden font-black uppercase italic text-left">
         <div className="relative flex-1">
            <HiOutlineSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-blue-600" size={22}/>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search Specialized Practitioners..." className="w-full pl-14 pr-6 py-4 bg-slate-50 border-none rounded-2xl outline-none text-xs font-black uppercase italic tracking-tight focus:ring-4 ring-blue-50 transition-all shadow-inner" />
         </div>
         <select value={spec} onChange={e=>setSpec(e.target.value)} className="bg-slate-50 px-8 py-4 rounded-2xl font-black text-[9px] uppercase tracking-widest cursor-pointer border-none text-slate-700 shadow-inner font-black uppercase italic">
            <option value="All">Global Specialist</option>
            <option>Ophthalmologist</option>
            <option>Dermatologist</option>
         </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left font-black uppercase italic">
        {filtered.map(dr => (
          <motion.div key={dr.id} whileHover={{ y: -6 }} className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm hover:shadow-blue-200/20 transition-all group">
            <img src={dr.image} className="w-full h-32 rounded-2xl object-cover bg-slate-50 shadow-inner border border-slate-100 mb-5" alt="dr" />
            <h3 className="text-sm font-black text-slate-900 leading-tight">Dr. {dr.name}</h3>
            <p className="text-[8px] text-blue-600 font-black tracking-[3px] mt-1 bg-blue-50 px-3 py-0.5 rounded-full inline-block">{dr.specialty}</p>
            <div className="mt-5 pt-5 border-t border-slate-50 flex items-center justify-between">
               <div><p className="text-[7px] text-slate-400 tracking-[2px]">SESSION_FEE</p><p className="text-xs font-black text-slate-800">{dr.fee}</p></div>
               <button onClick={() => router.push(`/booking/${dr.id}`)} className="p-3 bg-slate-900 text-white rounded-xl hover:bg-blue-600 shadow-md transition-all active:scale-90"><ShieldCheck size={20}/></button>
            </div>
          </motion.div>
        ))}
      </div>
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

  const submitFeedback = (appId: string, docId: string) => {
    if (!feedback) return;
    const all = JSON.parse(localStorage.getItem('userAppointments') || '[]');
    const drKey = `dr_appointments_${docId}`;
    const drAll = JSON.parse(localStorage.getItem(drKey) || '[]');
    
    const update = (list: any[]) => list.map(a => a.id === appId ? {...a, feedback} : a);
    
    localStorage.setItem('userAppointments', JSON.stringify(update(all)));
    localStorage.setItem(drKey, JSON.stringify(update(drAll)));
    setFeedback("");
    alert("Review Synced to Doctor's Dashboard! ⭐");
  };

  const generatePDF = () => { window.print(); };

  return (
    <div className="max-w-4xl mx-auto space-y-10 font-black uppercase italic">
      <div className="flex gap-1 p-1 bg-slate-200/40 rounded-xl w-fit shadow-inner mx-auto border border-white">
        {['Upcoming', 'Completed', 'Canceled'].map(t => (
          <button key={t} onClick={() => setFilter(t)} className={`px-10 py-3 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${filter === t ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>{t}</button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 text-left">
        {apps.filter(a => a.status === filter).map(a => (
          <motion.div layout key={a.id} className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-8 shadow-sm hover:border-blue-300 transition-all">
            <div className="flex items-center gap-6 w-full text-left">
              <img src={a.doc?.image} className="w-16 h-16 rounded-xl object-cover border-4 border-slate-50 shadow-md" alt="dr" />
              <div className="flex-1 space-y-1">
                 <h4 className="font-black text-lg text-slate-900 tracking-tight leading-none uppercase">Dr. {a.doc?.name}</h4>
                 <p className="text-[9px] text-blue-600 font-black tracking-[3px] uppercase">{a.doc?.specialty} • {a.status}</p>
                 <div className="flex gap-5 mt-3 text-slate-400 font-bold text-[8px] uppercase tracking-[2px]">
                    <span className="flex items-center gap-1"><HiOutlineCalendar size={14}/> {a.date}</span>
                    <span className="flex items-center gap-1"><HiOutlineClock size={14}/> {a.time}</span>
                 </div>
              </div>
            </div>
            <div className="flex flex-col gap-3 w-full md:w-auto">
              {filter === 'Completed' && (
                <>
                  <button onClick={() => setActiveReport(a)} className="w-full px-10 py-3.5 bg-slate-900 text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-blue-600 flex items-center justify-center gap-2"><HiOutlineDocumentText size={16}/> View_PHR</button>
                  {!a.feedback ? (
                    <div className="flex gap-2">
                      <input value={feedback} onChange={e=>setFeedback(e.target.value)} placeholder="Review..." className="bg-slate-50 border p-2 rounded-lg text-[9px] outline-none font-black flex-1"/>
                      <button onClick={()=>submitFeedback(a.id, a.doc.id)} className="bg-blue-600 text-white px-3 py-1 rounded-lg text-[8px] font-black">SEND</button>
                    </div>
                  ) : <p className="text-[7px] text-emerald-600 bg-emerald-50 p-2 rounded-lg text-center font-black italic">Sent: "{a.feedback}"</p>}
                </>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {activeReport && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
             <motion.div initial={{ scale: 0.98 }} animate={{ scale: 1 }} className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl max-h-[85vh] overflow-hidden flex flex-col">
                <div className="flex justify-between items-center bg-slate-50 px-6 py-4 border-b border-slate-200">
                   <h3 className="text-sm font-black uppercase">Diagnostic_Summary</h3>
                   <div className="flex gap-3">
                      <button onClick={generatePDF} className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-[9px] font-black uppercase flex items-center gap-2"><HiOutlineDocumentDownload size={18}/> Export_PDF</button>
                      <button onClick={()=>setActiveReport(null)} className="p-2 bg-white border rounded-xl hover:text-red-500 transition-all"><HiX size={20}/></button>
                   </div>
                </div>
                <div id="report-printable" className="flex-1 overflow-y-auto p-12 bg-white text-left text-slate-800">
                    {/* Full PHR Data Display (already includes symptoms and RX) */}
                    <div className="flex justify-between border-b-2 border-blue-600 pb-8 mb-8 font-black">
                        <div className="text-left"><h2 className="text-3xl text-blue-600 tracking-tighter uppercase italic">PEARLTHOUGHT.</h2><p className="text-[8px] tracking-[6px] text-slate-400 mt-2 italic">CLINICAL DIAGNOSTICS LAYER</p></div>
                        <div className="text-right space-y-1 font-black"><p className="text-[10px] uppercase">UID: {activeReport.id.slice(-8)}</p><p className="text-[9px] text-slate-400 uppercase tracking-[2px]">INTAKE: {activeReport.date}</p></div>
                    </div>
                    <div className="grid grid-cols-2 gap-8 mb-8 font-black">
                        <div><p className="text-[8px] text-slate-400 tracking-[3px] mb-2 uppercase">Patient</p><p className="text-2xl uppercase italic">{activeReport.patientName}</p></div>
                        <div className="text-right"><p className="text-[8px] text-slate-400 tracking-[3px] mb-2 uppercase">Specialist</p><p className="text-2xl uppercase italic">Dr. {activeReport.doc.name}</p></div>
                    </div>
                    <div className="space-y-8 font-black">
                         <div className="p-8 bg-slate-900 rounded-2xl text-white shadow-xl italic">
                           <p className="text-[8px] text-blue-400 tracking-[4px] mb-3 uppercase">SYMPTOMS_REPORTED</p>
                           <p className="text-xl">"{activeReport.problem}"</p>
                         </div>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-black">
                           <div className="p-8 bg-emerald-50 rounded-2xl border-2 border-emerald-100 uppercase italic"><h4 className="text-[9px] text-emerald-600 tracking-[5px] mb-4 border-b border-emerald-100 pb-2 font-black">Clinical_Rx</h4><p className="text-xl text-slate-800">{activeReport.prescription}</p></div>
                           <div className="p-8 bg-amber-50 rounded-2xl border-2 border-amber-100 uppercase italic"><h4 className="text-[9px] text-amber-600 tracking-[5px] mb-4 border-b border-amber-100 pb-2 font-black">Timing_Protocol</h4><p className="text-xl text-slate-800">{activeReport.timingInstructions || "AS DIRECTED."}</p></div>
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

function MedicalVault({ user, setUser }: any) {
  const sections = [
    { id: 'personal', label: 'Identity', icon: <HiOutlineUserCircle/>, bg: 'bg-blue-50', c: 'text-blue-600' }, 
    { id: 'physical', label: 'Vitals', icon: <HiOutlineHeart/>, bg: 'bg-emerald-50', c: 'text-emerald-600' }, 
    { id: 'medical', label: 'Conditions', icon: <HiOutlineExclamation/>, bg: 'bg-red-50', c: 'text-red-600' }
  ];
  const [data, setData] = useState<any>(user.medicalProfile || { personal: { Age: '25', Gender: 'Male', Blood_Group: 'A+' }, physical: { Height: '175cm', Weight: '70kg' }, medical: { Summary: 'Normal' } });
  
  const saveVault = () => {
    const updated = { ...user, medicalProfile: data };
    const all = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    localStorage.setItem('registeredUsers', JSON.stringify(all.map((u:any)=>u.contact === user.contact ? updated : u)));
    localStorage.setItem('userLogin', JSON.stringify(updated));
    setUser(updated);
    alert("PHR VAULT SYNCED! DOCTORS CAN NOW ACCESS THIS DATA. ✅");
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 text-left font-black uppercase italic">
      <div className="flex justify-between items-center border-b pb-8">
          <div><h3 className="text-3xl font-black tracking-tighter uppercase italic leading-none">Health Record Matrix</h3><p className="text-[8px] text-slate-400 tracking-[8px] mt-2 italic">PEARLTHOUGHT_SECURE_VAULT_LAYER</p></div>
          <button onClick={saveVault} className="px-10 py-5 bg-blue-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-[5px] shadow-lg hover:bg-blue-700 transition-all italic">Sync & Share Records</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sections.map(s => (
          <div key={s.id} className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm hover:border-blue-400 transition-all text-left">
             <div className={`${s.bg} ${s.c} w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-inner`}>{s.icon}</div>
             <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-[4px] mb-6 italic">{s.label} COMPONENT</h4>
             <div className="space-y-3 font-black italic">
                {Object.entries(data[s.id] || {}).map(([k, v]: any) => (
                  <div key={k} className="flex justify-between border-b border-slate-50 pb-2">
                     <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{k.replace('_', ' ')}</p>
                     <input value={v} onChange={(e)=>{
                        const newData = {...data}; newData[s.id][k] = e.target.value; setData(newData);
                     }} className={`text-right bg-transparent border-none outline-none text-xs font-black ${s.c} w-1/2 p-0 focus:ring-0 uppercase italic`} />
                  </div>
                ))}
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PatientTimeline() {
  const [apps, setApps] = useState<any[]>([]);
  useEffect(() => { setApps(JSON.parse(localStorage.getItem('userAppointments') || '[]').filter((a:any)=>a.status !== 'Canceled')); }, []);
  return (
    <div className="bg-white border border-slate-200 rounded-[3rem] p-12 shadow-sm text-left font-black uppercase italic">
      <h3 className="text-3xl font-black mb-12 border-l-[12px] border-blue-600 pl-6 py-2">Consultation Timeline</h3>
      <div className="space-y-12">
        {apps.map(a => (
          <div key={a.id} className="flex gap-10 items-start border-b border-slate-50 pb-12 last:border-0 relative font-black uppercase italic">
             <div className="w-20 text-center shrink-0">
                <span className="text-[10px] font-black text-slate-300 uppercase tracking-[6px] italic">{new Date(a.date).toLocaleString('default', { month: 'short' })}</span>
                <span className="text-4xl font-black text-slate-900 block mt-3 leading-none italic">{new Date(a.date).getDate()}</span>
             </div>
             <div className={`flex-1 p-8 rounded-2xl border-l-[8px] shadow-md ${a.status === 'Completed' ? 'bg-emerald-50/40 border-emerald-500' : 'bg-blue-50/40 border-blue-500'} font-black italic`}>
                <p className="text-[9px] text-blue-600 uppercase mb-3 tracking-[3px] leading-none font-black">{a.time}</p>
                <h4 className="font-black text-xl text-slate-800 tracking-tighter italic leading-none uppercase">Dr. {a.doc.name}</h4>
                <p className="text-[10px] font-black text-slate-400 mt-3 uppercase tracking-widest leading-none font-black">{a.doc.specialty} • {a.status}</p>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NotificationModule({ notifs, removeNotif }: any) {
  return (
    <div className="max-w-2xl mx-auto space-y-6 font-black uppercase italic text-left">
      <h3 className="text-2xl font-black text-slate-900 tracking-tighter px-4">Alert Layer</h3>
      <AnimatePresence mode="popLayout">
        {notifs.map((n: any) => (
          <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ opacity: 0, x: 20 }} key={n.id} className="bg-white border border-slate-200 p-6 rounded-2xl flex justify-between items-center shadow-sm hover:border-blue-300 transition-all font-black uppercase italic">
            <div className="flex-1 pr-6"><p className="text-xs font-bold text-slate-800 leading-snug uppercase italic">{n.msg}</p><span className="text-[8px] text-slate-400 font-black mt-2 block uppercase font-black">{n.time}</span></div>
            <button onClick={() => removeNotif(n.id)} className="p-3 bg-slate-50 text-slate-300 hover:text-red-500 rounded-xl transition-all"><HiX size={20} /></button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}