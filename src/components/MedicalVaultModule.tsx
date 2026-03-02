"use client";
import React, { useState } from 'react';
import { HiOutlineHeart, HiOutlineClipboardList, HiOutlineExclamation, HiOutlineBeaker, HiOutlineShieldCheck, HiOutlineUpload, HiOutlineUser } from 'react-icons/hi';

export default function MedicalVaultModule({ user, setUser }: any) {
  const sections = [
    { id: 'vitals', label: 'Vitals', icon: <HiOutlineHeart/> },
    { id: 'history', label: 'History', icon: <HiOutlineClipboardList/> },
    { id: 'allergies', label: 'Allergies', icon: <HiOutlineExclamation/> },
    { id: 'meds', label: 'Meds', icon: <HiOutlineBeaker/> },
    { id: 'surgeries', label: 'Surgeries', icon: <HiOutlineShieldCheck/> },
    { id: 'docs', label: 'Vault', icon: <HiOutlineUpload/> }
  ];

  const [activeSec, setActiveSec] = useState('vitals');
  const [data, setData] = useState(user.medicalProfile || {
    vitals: { weight: '70kg', blood: 'O+', bp: '120/80', pulse: '72 bpm' },
    history: { chronic: 'None', family: 'Normal', smoking: 'No', alcohol: 'Occasional' },
    allergies: { food: 'None', drug: 'None', dust: 'Mild' },
    meds: { current: 'None', past_year: 'Antibiotics' },
    surgeries: { past: 'None', details: 'N/A' },
    docs: { filename: 'No file selected' }
  });

  const saveVault = () => {
    const updated = { ...user, medicalProfile: data };
    const all = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    localStorage.setItem('registeredUsers', JSON.stringify(all.map((u:any)=>u.contact === user.contact ? updated : u)));
    localStorage.setItem('userLogin', JSON.stringify(updated));
    setUser(updated);
    alert("Medical Vault Synchronized! ✅");
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 text-left">
      <div className="flex flex-wrap gap-2 p-1 bg-slate-200/50 rounded-2xl w-fit">
        {sections.map(s => (
          <button key={s.id} onClick={()=>setActiveSec(s.id)} className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase transition-all flex items-center gap-2 ${activeSec === s.id ? 'bg-white text-blue-600 shadow-md' : 'text-slate-400 hover:text-slate-600'}`}>
            {s.icon} {s.label}
          </button>
        ))}
      </div>
      
      <div className="bg-white border border-slate-200 p-12 rounded-[4rem] shadow-sm relative overflow-hidden">
        <div className="flex justify-between items-center mb-10 relative z-10">
          <h3 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">{activeSec} Module</h3>
          <button onClick={saveVault} className="px-10 py-3 bg-blue-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-blue-500/20 active:scale-95 transition-all">Confirm Sync</button>
        </div>

        {activeSec !== 'docs' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
            {Object.entries((data as any)[activeSec]).map(([k, v]: any) => (
              <div key={k} className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-3 tracking-widest">{k.replace('_', ' ')}</label>
                <input value={v} onChange={(e)=>{
                  const newData = {...data}; newData[activeSec][k] = e.target.value; setData(newData);
                }} className="w-full p-5 bg-slate-50 border-none rounded-3xl font-bold text-slate-700 outline-none focus:ring-4 ring-blue-100 transition-all" />
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 flex flex-col items-center border-4 border-dashed rounded-[4rem] border-slate-100 relative z-10">
             <HiOutlineUpload size={50} className="text-blue-200 mb-6" />
             <p className="text-sm font-black text-slate-400 mb-8 uppercase tracking-widest">Upload encrypted reports</p>
             <input type="file" id="vault-up" className="hidden" onChange={e => { const newData = {...data}; newData.docs.filename = e.target.files?.[0]?.name; setData(newData); }} />
             <label htmlFor="vault-up" className="px-12 py-4 bg-slate-900 text-white rounded-2xl font-black text-[10px] cursor-pointer hover:bg-blue-600 transition-all uppercase tracking-widest shadow-2xl">Browse Local Files</label>
             <p className="mt-6 text-xs font-bold text-slate-400 italic">Syncing: {data.docs.filename}</p>
          </div>
        )}
      </div>
    </div>
  );
}