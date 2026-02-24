 "use client";
import { ChevronLeft, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect, Suspense } from 'react';

function PatientDetailsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const docId = searchParams.get('docId');
  
  const [isSaved, setIsSaved] = useState(false);
  const [showVisitDropdown, setShowVisitDropdown] = useState(false);
  const [showRelationDropdown, setShowRelationDropdown] = useState(false);

  const [formData, setFormData] = useState({
    name: 'Sudharkar Murti',
    age: '28',
    gender: 'Male',
    mobile: '', 
    weight: '28',
    problem: 'Stomach pain Feeling unwell and',
    relation: 'Son',
    visitType: 'Consultation'
  });

  useEffect(() => {
    const savedUser = localStorage.getItem('user'); 
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setFormData(prev => ({ ...prev, mobile: user.mobile || '' }));
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('patientData', JSON.stringify(formData));
    setIsSaved(true);
  };

  const handleQuickQuery = () => {
    router.push(`/patient-chat?docId=${docId}`);
  };

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen font-sans pb-10 overflow-x-hidden">
      <div className="p-6 pt-10 flex items-center gap-6">
        <button onClick={() => isSaved ? setIsSaved(false) : router.back()} className="p-1">
          <ChevronLeft size={24} className="text-slate-800" />
        </button>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">Patient Details</h1>
      </div>

      <div className="px-6">
        {!isSaved ? (
         
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Full name</label>
              <input type="text" value={formData.name} onChange={(e)=>setFormData({...formData, name: e.target.value})} className="w-full p-4 bg-[#F8FAFC] rounded-xl text-sm font-bold text-slate-800 focus:outline-cyan-400" />
            </div>
            
            <div className="flex gap-4">
              <div className="flex-1 space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Age</label>
                <input type="text" value={formData.age} onChange={(e)=>setFormData({...formData, age: e.target.value})} className="w-full p-4 bg-[#F8FAFC] rounded-xl text-sm font-bold text-slate-800" />
              </div>
              <div className="flex-1 space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Gender</label>
                <input type="text" value={formData.gender} onChange={(e)=>setFormData({...formData, gender: e.target.value})} className="w-full p-4 bg-[#F8FAFC] rounded-xl text-sm font-bold text-slate-800" />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Mobile Number</label>
              <input 
                type="text" 
                value={formData.mobile} 
                onChange={(e)=>setFormData({...formData, mobile: e.target.value})} 
                className="w-full p-4 bg-[#F8FAFC] rounded-xl text-sm font-bold text-slate-800 focus:outline-cyan-400" 
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Weight</label>
              <div className="relative">
                <input type="text" value={formData.weight} onChange={(e)=>setFormData({...formData, weight: e.target.value})} className="w-full p-4 bg-[#F8FAFC] rounded-xl text-sm font-bold text-slate-800" />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">Kg</span>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Problem</label>
              <textarea rows={4} value={formData.problem} onChange={(e)=>setFormData({...formData, problem: e.target.value})} placeholder="write something about your problem" className="w-full p-4 bg-[#F8FAFC] rounded-xl text-sm font-bold text-slate-800 resize-none focus:outline-cyan-400" />
            </div>

            <div className="space-y-1 relative">
              <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Relationship with Patient</label>
              <button onClick={() => setShowRelationDropdown(!showRelationDropdown)} className="w-full p-4 bg-white border border-slate-100 rounded-xl text-sm font-bold flex justify-between items-center text-slate-700">
                {formData.relation} <ChevronDown size={18} className="text-slate-400" />
              </button>
              <AnimatePresence>
                {showRelationDropdown && (
                  <motion.div initial={{opacity:0, y:-10}} animate={{opacity:1, y:0}} className="absolute left-0 right-0 top-[75px] bg-white border border-slate-100 rounded-xl shadow-xl z-50 overflow-hidden">
                    {['Son', 'Brother', 'Sister'].map(r => <button key={r} onClick={()=>{setFormData({...formData, relation:r}); setShowRelationDropdown(false)}} className="w-full p-4 text-left text-xs font-bold hover:bg-slate-50 border-b border-slate-50">{r}</button>)}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button onClick={handleSave} className="w-full bg-[#40C4E8] text-white py-4 rounded-xl font-bold mt-4 shadow-lg shadow-cyan-100 uppercase text-xs tracking-wider transition-all active:scale-95">Save</button>
          </div>
        ) : (
         
          <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white border border-slate-100 rounded-[2rem] p-8 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] space-y-6">
              <div className="space-y-1">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Full name</p>
                <p className="text-sm font-bold text-slate-800">{formData.name}</p>
              </div>

              <div className="flex gap-12">
                <div><p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Age</p><p className="text-sm font-bold text-slate-800">{formData.age}</p></div>
                <div><p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Weight</p><p className="text-sm font-bold text-slate-800">{formData.weight}</p></div>
                <div><p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Relation</p><p className="text-sm font-bold text-slate-800">{formData.relation}</p></div>
              </div>

              <div className="space-y-4">
                <div><p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Problem</p><p className="text-sm font-bold text-slate-800 leading-relaxed">{formData.problem}</p></div>
                <div><p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Mobile</p><p className="text-sm font-bold text-slate-800">{formData.mobile}</p></div>
              </div>
            </div>

            <div className="relative">
              <button onClick={() => setShowVisitDropdown(!showVisitDropdown)} className="w-full p-4 bg-white border border-slate-100 rounded-2xl text-sm font-bold flex justify-between items-center text-slate-700">
                {formData.visitType} <ChevronDown size={18} className="text-slate-400" />
              </button>
              <AnimatePresence>
                {showVisitDropdown && (
                  <motion.div initial={{opacity:0}} animate={{opacity:1}} className="absolute left-0 right-0 top-[65px] bg-white border border-slate-100 rounded-xl shadow-xl z-50">
                    {['First','Report','Follow-up'].map(t => <button key={t} onClick={()=>{setFormData({...formData, visitType:t}); setShowVisitDropdown(false)}} className="w-full p-4 text-left text-xs font-bold hover:bg-slate-50">{t}</button>)}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="space-y-4 pt-4">
              <div className="px-1">
                <h3 className="text-sm font-bold text-slate-800 mb-1 tracking-tight uppercase">Payment</h3>
                <p className="text-[10px] text-slate-400 font-bold leading-tight">Reduce your waiting time by Paying the consulting fee upfront</p>
              </div>
              <button className="w-full bg-[#40C4E8] text-white py-5 rounded-[1.8rem] font-black shadow-lg shadow-cyan-100 uppercase text-xs tracking-widest transition-all active:scale-95">Pay Consulting Fee</button>
              <button onClick={handleQuickQuery} className="w-full border-2 border-[#40C4E8] text-[#40C4E8] py-5 rounded-[1.8rem] font-black uppercase text-xs tracking-widest bg-white transition-all active:scale-95">Quick query</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function PatientDetailsPage() { return <Suspense><PatientDetailsContent /></Suspense>; }