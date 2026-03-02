 "use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { HiBell, HiCalendar, HiClipboardList, HiUsers, HiPlus } from 'react-icons/hi';

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const data = localStorage.getItem('userLogin');
    if (data) setUser(JSON.parse(data));
  }, []);

  if (!user) return null;

  return (
    <nav className="fixed top-0 w-full z-[100] bg-white/80 backdrop-blur-md border-b border-slate-100 px-8 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => router.push('/')}>
        <div className="w-8 h-8 bg-sky-600 rounded-lg flex items-center justify-center text-white font-black">P</div>
        <span className="font-black text-xl text-slate-900 tracking-tighter">PearlThought</span>
      </div>

      <div className="flex items-center gap-8">
        {user.role === 'Patient' ? (
          <button onClick={() => router.push('/home')} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[2px] text-slate-500 hover:text-sky-500"><HiUsers /> Doctors</button>
        ) : (
          <button onClick={() => router.push('/doctor-dashboard')} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[2px] text-slate-500 hover:text-sky-500"><HiPlus /> Set Availability</button>
        )}
        <button onClick={() => router.push('/appointments')} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[2px] text-slate-500 hover:text-sky-500"><HiCalendar /> Appointments</button>
        <button onClick={() => router.push('/prescription')} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[2px] text-slate-500 hover:text-sky-500"><HiClipboardList /> {user.role === 'Doctor' ? 'Manage Rx' : 'Prescriptions'}</button>
        
        <div className="relative cursor-pointer text-slate-400 hover:text-sky-500"><HiBell size={20} /></div>
        <button onClick={() => { localStorage.removeItem('userLogin'); router.push('/login'); }} className="px-6 py-2 bg-slate-900 text-white rounded-full font-black text-[10px] uppercase tracking-[2px]">Logout</button>
      </div>
    </nav>
  );
}