 "use client";
import { ChevronLeft, Sun, Sunset, Moon, CalendarDays, ShieldCheck, Star, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { doctors } from '../../../data/mockData';
import { useRouter, useParams } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function BookingPage() {
  const router = useRouter();
  const { id: docId } = useParams();
  
  const [isSelectingSlot, setIsSelectingSlot] = useState(false);
  const [selectedDate, setSelectedDate] = useState(""); 
  const [selectedSlot, setSelectedSlot] = useState("");
  const [blockedSlots, setBlockedSlots] = useState<string[]>([]);

  const doc = doctors.find(d => d.id === docId) || doctors[0];

  useEffect(() => {
    const allApps = JSON.parse(localStorage.getItem('userAppointments') || '[]');
    const blocked = allApps
      .filter((app: any) => app.doc.id === docId && app.status === 'Upcoming' && app.rawDate === selectedDate)
      .map((app: any) => app.time);
    setBlockedSlots(blocked);
  }, [selectedDate, docId]);

  const timeSections = [
    { id: 'morning', title: "Morning", icon: <Sun size={18} className="text-amber-500" />, slots: ["09:00 AM", "10:00 AM", "11:00 AM"] },
    { id: 'afternoon', title: "Afternoon", icon: <Sunset size={18} className="text-orange-500" />, slots: ["01:00 PM", "02:00 PM", "03:00 PM"] },
    { id: 'evening', title: "Evening", icon: <Moon size={18} className="text-indigo-500" />, slots: ["06:00 PM", "07:00 PM", "08:00 PM"] }
  ];

  const handleBookingConfirm = () => {
    if (!selectedSlot || !selectedDate) return;
    const rescheduleId = localStorage.getItem('reschedule_id');
    let allApps = JSON.parse(localStorage.getItem('userAppointments') || '[]');
    if (rescheduleId) {
      allApps = allApps.filter((app: any) => app.id !== rescheduleId);
      localStorage.removeItem('reschedule_id');
    }
    const newAppointment = {
      id: Date.now().toString(),
      doc: { name: doc.name, specialty: doc.specialty, image: doc.image, id: doc.id },
      rawDate: selectedDate,
      date: new Date(selectedDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      time: selectedSlot,
      token: Math.floor(Math.random() * 50) + 1,
      status: 'Upcoming'
    };
    localStorage.setItem("latest_booking", JSON.stringify({
        docName: doc.name, specialty: doc.specialty, docImage: doc.image,
        date: newAppointment.date, time: selectedSlot, token: newAppointment.token
    }));
    localStorage.setItem('userAppointments', JSON.stringify([newAppointment, ...allApps]));
    router.push(`/appointment-scheduled`);
  };

  return (
    <div className="max-w-md mx-auto bg-[#F8FAFC] min-h-screen pb-12 overflow-x-hidden">
      {/* Header Profile Section */}
      <div className="bg-slate-900 pt-14 pb-20 px-8 rounded-b-[4rem] shadow-2xl relative">
        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={() => isSelectingSlot ? setIsSelectingSlot(false) : router.back()} 
          className="relative z-10 p-3 bg-white/10 backdrop-blur-xl rounded-2xl text-white border border-white/20 mb-8"
        >
          <ChevronLeft size={22} />
        </motion.button>
        
        <div className="relative z-10 flex items-center gap-6">
          <motion.img layoutId="doc-img" src={doc.image} className="w-24 h-24 rounded-[2.5rem] object-cover ring-4 ring-white/10 shadow-2xl" />
          <div>
            <motion.h2 layoutId="doc-name" className="text-3xl font-black text-white leading-tight tracking-tight">{doc.name}</motion.h2>
            <p className="text-cyan-400 font-black text-[10px] uppercase tracking-[3px] mt-1">{doc.specialty}</p>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-10 relative z-20">
        <AnimatePresence mode="wait">
          {!isSelectingSlot ? (
            /* STEP 1: DOCTOR DETAILS */
            <motion.div 
              key="details"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-[3rem] p-8 shadow-xl border border-white">
                <div className="flex justify-between mb-8">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-cyan-50 rounded-2xl flex items-center justify-center text-cyan-500 mb-2 mx-auto"><Users size={20}/></div>
                    <p className="text-[10px] font-black text-slate-400 uppercase">Patients</p>
                    <p className="font-bold text-slate-800">1.2k+</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500 mb-2 mx-auto"><Star size={20}/></div>
                    <p className="text-[10px] font-black text-slate-400 uppercase">Rating</p>
                    <p className="font-bold text-slate-800">4.9</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-500 mb-2 mx-auto"><ShieldCheck size={20}/></div>
                    <p className="text-[10px] font-black text-slate-400 uppercase">Exp.</p>
                    <p className="font-bold text-slate-800">10 yrs</p>
                  </div>
                </div>

                <h3 className="text-[11px] font-black text-slate-900 uppercase tracking-widest mb-3 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full" /> About Doctor
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">
                  {doc.about || "Dr. " + doc.name + " is a highly experienced specialist dedicated to providing the highest quality healthcare with a patient-first approach."}
                </p>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsSelectingSlot(true)}
                className="w-full bg-slate-900 text-white py-6 rounded-[2.5rem] font-black uppercase tracking-[4px] shadow-2xl shadow-slate-200 text-xs"
              >
                Select Time Slot
              </motion.button>
            </motion.div>
          ) : (
            /* STEP 2: SLOT SELECTION */
            <motion.div 
              key="slots"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="space-y-8"
            >
              <div className="bg-white rounded-[3rem] p-7 shadow-2xl border border-white">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block ml-2">Choose Date</label>
                <div className="relative">
                  <input 
                    type="date" 
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full p-5 bg-slate-50 rounded-[2rem] border-none font-bold text-slate-800 outline-none focus:ring-2 ring-cyan-500/20 transition-all" 
                  />
                  <CalendarDays className="absolute right-5 top-5 text-slate-300 pointer-events-none" size={22} />
                </div>
              </div>

              {timeSections.map((section) => (
                <div key={section.id}>
                  <div className="flex items-center gap-3 mb-5 ml-2">
                    <div className="p-2 bg-white rounded-xl shadow-md border border-slate-50">{section.icon}</div>
                    <h3 className="text-[11px] font-black text-slate-500 uppercase tracking-[2px]">{section.title}</h3>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {section.slots.map(slot => {
                      const isBooked = blockedSlots.includes(slot);
                      return (
                        <button 
                          key={slot} 
                          disabled={isBooked}
                          onClick={() => setSelectedSlot(slot)}
                          className={`py-5 rounded-[1.8rem] text-[10px] font-black transition-all border-2 ${
                            isBooked ? 'bg-slate-100 border-transparent text-slate-300 cursor-not-allowed' :
                            selectedSlot === slot ? 'bg-slate-900 border-slate-900 text-white shadow-2xl' : 
                            'bg-white border-slate-100 text-slate-500 hover:border-cyan-200 shadow-sm'
                          }`}
                        >
                          {isBooked ? "Booked" : slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              <motion.button 
                whileTap={{ scale: 0.98 }}
                onClick={handleBookingConfirm}
                disabled={!selectedSlot || !selectedDate}
                className="w-full mt-4 bg-cyan-500 text-white py-6 rounded-[2.5rem] font-black uppercase tracking-[4px] shadow-2xl shadow-cyan-200 transition-all disabled:opacity-20 text-xs"
              >
                Confirm Appointment
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}