 "use client";
import { ArrowLeft, ShieldCheck, GraduationCap, Clock } from 'lucide-react';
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
        name: 'Verified Practitioner', specialty: 'General Specialist', contact: docId,
        edu: 'MD, MBBS', exp: '10+ Years', fee: '₹800', address: 'Pearl Clinical Square', bio: 'PHR Specialist.'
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
    if (!user) return alert("System Auth Required! Please login.");
    const allUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const freshUser = allUsers.find((u: any) => u.contact === user.contact);
    
    const problem = prompt("Enter your symptoms / reason for visit:");
    if (!problem) return alert("Description is required.");

    const bookingData = {
      id: `APP-${Date.now()}`,
      doc: { name: doc.name, specialty: doc.specialty, image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${docId}`, id: docId },
      patientName: user.name,
      patientContact: user.contact,
      patientProfile: freshUser?.medicalProfile || {}, 
      problem: problem,
      date: new Date(selectedDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      time: selectedSlot,
      status: 'Upcoming',
      prescription: '',
      timingInstructions: ''
    };
    
    const all = JSON.parse(localStorage.getItem('userAppointments') || '[]');
    localStorage.setItem('userAppointments', JSON.stringify([bookingData, ...all]));
    const drKey = `dr_appointments_${docId}`;
    const drAll = JSON.parse(localStorage.getItem(drKey) || '[]');
    localStorage.setItem(drKey, JSON.stringify([bookingData, ...drAll]));

    const drNotifs = JSON.parse(localStorage.getItem(`dr_notifs_${docId}`) || '[]');
    localStorage.setItem(`dr_notifs_${docId}`, JSON.stringify([{ id: Date.now(), msg: `New Booking: ${user.name}`, time: "Just now" }, ...drNotifs]));
    
    router.push(`/appointment-scheduled`);
  };

  return (
    <div className="min-h-screen bg-[#F4F7FE] text-slate-800 text-left text-sm selection:bg-blue-600 font-black uppercase">
      <nav className="fixed top-0 w-full z-[100] bg-white border-b border-slate-100 px-6 py-3 shadow-sm font-sans">
        <div className="max-w-7xl mx-auto flex items-center gap-6 text-left">
          <ArrowLeft className="cursor-pointer text-slate-400 hover:text-blue-600 transition-all hover:scale-125" onClick={() => router.back()} />
          <span className="text-xl font-black text-blue-600 tracking-tighter leading-none text-left font-sans">PearlThought.</span>
        </div>
      </nav>

      <main className="pt-24 pb-20 px-4 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10 text-left font-sans">
        <div className="lg:col-span-2 space-y-10 text-left font-sans uppercase font-black">
           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-10 rounded-[3rem] border border-slate-100 flex flex-col md:flex-row items-center gap-12 shadow-xl shadow-blue-900/5 relative overflow-hidden text-left">
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${docId}`} className="w-44 h-44 rounded-[3rem] object-cover ring-[12px] ring-slate-50 shadow-2xl z-10" />
              <div className="z-10 text-center md:text-left space-y-4 text-left font-black">
                <h1 className="text-4xl font-black tracking-tighter text-slate-900 leading-none text-left uppercase">Dr. {doc?.name}</h1>
                <p className="text-blue-600 font-black uppercase text-xs tracking-[6px] bg-blue-50 px-6 py-2 rounded-full inline-block">{doc?.specialty}</p>
                <div className="grid grid-cols-2 gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-left font-sans">
                   <span className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 font-black"><GraduationCap size={16}/> MD Certified</span>
                   <span className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 font-black"><Clock size={16}/> {doc?.exp || '10+ Years'}</span>
                </div>
              </div>
           </motion.div>
        </div>

        <div className="lg:col-span-1 text-left font-black">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white p-10 rounded-[3rem] border-2 border-blue-50 shadow-2xl space-y-8 sticky top-24 text-left font-sans font-black uppercase">
            <div className="space-y-4 font-black">
                <p className="text-[10px] font-black text-slate-400 text-center tracking-[4px]">CALENDAR INDEX</p>
                <input type="date" min={new Date().toISOString().split('T')[0]} onChange={e => setSelectedDate(e.target.value)} className="w-full p-5 bg-slate-50 border-none rounded-[2rem] font-black text-blue-600 outline-none focus:ring-[6px] ring-blue-50 transition-all text-sm shadow-inner" />
            </div>
            
            <div className="space-y-8 text-left text-sm font-black uppercase">
              {['Morning', 'Afternoon', 'Evening'].map(p => {
                 const list = docSlots.filter(s => s.includes(`(${p})`));
                 if(list.length === 0) return null;
                 return (
                   <div key={p} className="space-y-4 text-left font-black uppercase">
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-[3px] ml-4">{p} Slots</p>
                      <div className="grid grid-cols-1 gap-2">
                        {list.map(t => {
                          const booked = isSlotBooked(t);
                          return (
                            <button key={t} disabled={booked} onClick={() => setSelectedSlot(t)} className={`w-full py-4 rounded-[2rem] text-xs font-black border-[3px] transition-all ${booked ? 'bg-slate-100 border-slate-100 text-slate-300' : selectedSlot === t ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'bg-white border-slate-50 text-slate-500 hover:border-blue-400'}`}>{t.split(' (')[0]} {booked ? '- BOOKED' : ''}</button>
                          );
                        })}
                      </div>
                   </div>
                 )
              })}
            </div>
            <button onClick={handleBookingConfirm} disabled={!selectedSlot} className="w-full py-7 bg-slate-900 text-white rounded-[2.5rem] font-black uppercase text-[12px] tracking-[6px] shadow-2xl active:scale-95 hover:bg-blue-700">Confirm Booking</button>
          </motion.div>
        </div>
      </main>
    </div>
  );
}