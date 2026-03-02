 "use client";
import { ArrowLeft, CalendarDays, Zap, ShieldCheck, GraduationCap, Info, Star, Clock, MapPin, Activity, HeartPulse } from 'lucide-react';
import { useRouter, useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function BookingPage() {
  const router = useRouter();
  const params = useParams();
  const docId = params?.id ? decodeURIComponent(String(params.id)) : "";
  const [doc, setDoc] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [selectedDate, setSelectedDate] = useState(""); 
  const [selectedSlot, setSelectedSlot] = useState("");
  const [docSlots, setDocSlots] = useState<string[]>([]);
  const [userApps, setUserApps] = useState<any[]>([]);

  useEffect(() => {
    try {
      const loggedInUser = JSON.parse(localStorage.getItem('userLogin') || 'null');
      setUser(loggedInUser);
      setUserApps(JSON.parse(localStorage.getItem('userAppointments') || '[]'));
      const registered = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const currentDoc = registered.find((u: any) => u.contact === docId);
      setDoc(currentDoc || { 
        name: 'Verified Practitioner', specialty: 'Generalist Specialist', contact: docId,
        edu: 'MD, MBBS (clinical Certified)', exp: '10+ Years', fee: '₹800', address: 'Pearl Thought City', bio: 'Expert in clinical precision.'
      });
    } catch(e) { console.error(e); }
  }, [docId]);

  useEffect(() => {
    if (selectedDate && docId) {
      setDocSlots(JSON.parse(localStorage.getItem(`slots_${docId}_${selectedDate}`) || '[]'));
      setSelectedSlot(""); 
    }
  }, [selectedDate, docId]);

  const isSlotBooked = (slotTime: string) => {
    if (!selectedDate) return false;
    const formattedDate = new Date(selectedDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    return userApps.some(a => String(a.doc?.id) === String(docId) && a.date === formattedDate && a.time === slotTime && a.status !== 'Canceled');
  };

  const handleBookingConfirm = () => {
    if (!user) return alert("System Auth Required! Login first.");
    const problem = prompt("Briefly state your primary clinical concern (Symptoms):");
    if (!problem) return alert("Observation description is mandatory for clinical evaluation.");

    const bookingData = {
      id: `APP-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      doc: { name: doc.name, specialty: doc.specialty, image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${docId}`, id: docId },
      patientName: user.name,
      patientContact: user.contact,
      patientProfile: user.medicalProfile || {}, // PUSHING FULL 6-SECTION VAULT
      problem: problem,
      date: new Date(selectedDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      time: selectedSlot,
      status: 'Upcoming'
    };
    
    const all = JSON.parse(localStorage.getItem('userAppointments') || '[]');
    localStorage.setItem('userAppointments', JSON.stringify([bookingData, ...all]));
    const drKey = `dr_appointments_${docId}`;
    const drAll = JSON.parse(localStorage.getItem(drKey) || '[]');
    localStorage.setItem(drKey, JSON.stringify([bookingData, ...drAll]));

    const drNotifs = JSON.parse(localStorage.getItem(`dr_notifs_${docId}`) || '[]');
    localStorage.setItem(`dr_notifs_${docId}`, JSON.stringify([{ id: `notif-${Date.now()}`, msg: `Priority: New PHR Session by ${user.name} for ${bookingData.time}`, time: "Just now" }, ...drNotifs]));
    
    router.push(`/appointment-scheduled`);
  };

  return (
    <div className="min-h-screen bg-[#F4F7FE] text-slate-800 text-left text-sm selection:bg-blue-600 font-sans font-black">
      <nav className="fixed top-0 w-full z-[100] bg-white border-b border-slate-100 px-6 py-3 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center gap-6 text-left">
          <ArrowLeft className="cursor-pointer text-slate-400 hover:text-blue-600 transition-all hover:scale-125" onClick={() => router.push('/home')} />
          <span className="text-xl font-black text-blue-600 tracking-tighter leading-none text-left font-sans uppercase">PearlThought.</span>
        </div>
      </nav>

      <main className="pt-24 pb-20 px-4 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10 text-left">
        <div className="lg:col-span-2 space-y-10 text-left font-sans">
           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-10 rounded-[4rem] border border-slate-100 flex flex-col md:flex-row items-center gap-12 shadow-xl shadow-blue-900/5 relative overflow-hidden text-left font-sans">
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${docId}`} className="w-40 h-40 rounded-[3rem] object-cover ring-[12px] ring-slate-50 shadow-2xl z-10" alt="dr" />
              <div className="z-10 text-center md:text-left space-y-4 text-left font-sans">
                <div className="flex items-center justify-center md:justify-start gap-4 mb-2 text-left uppercase font-black">
                   <h1 className="text-4xl font-black tracking-tighter text-slate-900 leading-none text-left uppercase font-sans">Dr. {doc?.name}</h1>
                   <ShieldCheck className="text-blue-500 shadow-xl" size={40}/>
                </div>
                <p className="text-blue-600 font-black uppercase text-xs tracking-[6px] bg-blue-50 px-6 py-2 rounded-full inline-block text-left font-sans">{doc?.specialty}</p>
                <div className="grid grid-cols-2 gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-left font-sans">
                   <span className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 font-sans"><GraduationCap size={16}/> Practitioner Certified</span>
                   <span className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 font-sans"><Clock size={16}/> {doc?.exp || 'Verified'}</span>
                   <span className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 font-sans"><Zap size={18} className="text-blue-500"/> {doc?.fee || '₹800'} Fee</span>
                   <span className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 font-sans"><Star size={18} className="text-amber-400 fill-amber-400"/> 5.0 Rating</span>
                </div>
              </div>
           </motion.div>
           <div className="bg-white p-12 rounded-[5rem] border border-slate-100 shadow-xl shadow-blue-900/5 text-left font-sans font-black">
              <h3 className="text-2xl font-black mb-8 uppercase tracking-[4px] text-slate-300 flex items-center gap-4 text-left font-sans tracking-widest uppercase"><Info size={24}/> practitioner Insight</h3>
              <p className="text-lg font-bold text-slate-600 leading-relaxed italic border-l-8 border-blue-500 pl-8 text-left font-sans normal-case">"{doc?.bio || "Advanced clinical evaluation protocols using PHR data synchronization for diagnostic precision and empathetic recovery."}"</p>
           </div>
        </div>

        <div className="lg:col-span-1 text-left font-black">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white p-12 rounded-[4rem] border-2 border-blue-50 shadow-2xl shadow-blue-900/10 space-y-12 sticky top-24 text-left font-sans">
            <div className="space-y-6 text-left font-sans">
              <h3 className="font-black text-center flex items-center justify-center gap-4 uppercase tracking-[4px] text-[11px] text-slate-400 font-sans uppercase">Phase 01: session Date</h3>
              <input type="date" min={new Date().toISOString().split('T')[0]} onChange={e => setSelectedDate(e.target.value)} className="w-full p-6 bg-slate-50 border-none rounded-[2.5rem] font-black text-blue-600 outline-none border-none focus:ring-[6px] ring-blue-50 transition-all text-sm shadow-inner cursor-pointer font-sans" />
            </div>
            <div className="space-y-8 text-left text-sm font-black uppercase font-sans">
              {['Morning', 'Afternoon', 'Evening'].map(p => {
                 const list = docSlots.filter(s => s.includes(`(${p})`));
                 if(list.length === 0) return null;
                 return (
                   <div key={`group-range-final-${p}`} className="space-y-4 text-left font-sans">
                      <div className="flex items-center gap-3 ml-6 text-left font-sans"><div className="w-1.5 h-1.5 bg-blue-600 rounded-full"/><span className="text-[10px] font-black uppercase text-slate-400 tracking-[3px] text-left uppercase font-sans">{p} Block</span></div>
                      <div className="grid grid-cols-1 gap-3 text-left font-sans">
                        {list.map(t => {
                          const booked = isSlotBooked(t);
                          return (
                            <div key={`slot-ui-btn-final-${t}`} className="relative group text-left font-sans">
                              {booked && (
                                <div className="absolute inset-0 bg-white border-[4px] border-red-500 rounded-[2.5rem] flex items-center justify-center z-20 pointer-events-none transition-all shadow-xl font-sans">
                                  <span className="text-[10px] font-black text-red-500 tracking-[5px] uppercase flex items-center gap-2 animate-pulse font-sans">RESERVED</span>
                                </div>
                              )}
                              <button disabled={booked} onClick={() => setSelectedSlot(t)} className={`w-full py-5 rounded-[2.5rem] text-xs font-black border-[3px] transition-all shadow-md active:scale-95 font-sans uppercase ${selectedSlot === t ? 'bg-blue-600 border-blue-600 text-white shadow-blue-500/40 translate-x-2' : 'bg-white border-slate-100 text-slate-500 hover:border-blue-400 hover:bg-blue-50'}`}>{t.split(' (')[0]}</button>
                            </div>
                          );
                        })}
                      </div>
                   </div>
                 )
              })}
              {!selectedDate && <div className="py-24 text-center text-slate-200 font-black uppercase text-[11px] tracking-[6px] bg-slate-50 rounded-[3rem] font-sans uppercase">Pick Session Date</div>}
            </div>
            <button onClick={handleBookingConfirm} disabled={!selectedSlot} className="w-full py-8 bg-slate-900 text-white rounded-[3rem] font-black uppercase text-[13px] tracking-[6px] shadow-[0_20px_50px_rgba(0,0,0,0.3)] disabled:opacity-5 flex items-center justify-center gap-4 transition-all active:scale-95 hover:bg-blue-700 font-sans uppercase">
              <Zap size={24} className="fill-amber-400 text-amber-400"/> Finalize Session
            </button>
          </motion.div>
        </div>
      </main>
    </div>
  );
}