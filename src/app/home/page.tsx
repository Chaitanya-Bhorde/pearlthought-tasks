 "use client";
import { Search, Heart, Bell, MapPin, Calendar, ClipboardList, User } from 'lucide-react';
import { motion } from 'framer-motion'; // Modern animations ke liye
import { doctors } from '../../data/mockData';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="max-w-md mx-auto bg-[#F8FAFC] min-h-screen font-sans selection:bg-cyan-100 pb-10">
      
      
      <div className="p-6 flex justify-between items-center bg-white/80 backdrop-blur-xl sticky top-0 z-50 border-b border-slate-100/50">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h2 className="font-black text-slate-900 text-xl tracking-tight">Hello, Priya</h2>
          <div className="flex items-center gap-1.5 text-slate-400 mt-1">
            <MapPin size={12} className="text-cyan-500" />
            <p className="text-[10px] font-bold uppercase tracking-[1px]">Dombivali, Mumbai</p>
          </div>
        </motion.div>
        
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative p-3 bg-white shadow-sm border border-slate-100 rounded-2xl text-slate-600 hover:text-cyan-500 transition-colors"
        >
          <Bell size={22} />
          <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white shadow-sm"></span>
        </motion.button>
      </div>

       
      <div className="px-6 mt-8">
        <div className="relative group">
          <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-cyan-500 transition-colors z-10">
            <Search size={20} />
          </div>
          <input 
            placeholder="Search for doctors..." 
            className="w-full p-5 pl-14 rounded-[26px] border-none bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] outline-none focus:ring-4 focus:ring-cyan-400/10 transition-all text-sm font-semibold placeholder:text-slate-200"
          />
        </div>
      </div>

      
      <div className="px-6 mt-10 space-y-6">
        <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[2px] mb-4 ml-1">Top Rated Specialists</h3>
        
        {doctors.map((doc, index) => (
          <motion.div
            key={doc.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Link href={`/booking/${doc.id}`} className="block group">
              <div className="bg-white p-4 rounded-[2.5rem] flex gap-5 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] border border-transparent group-hover:border-cyan-100 group-hover:shadow-[0_20px_50px_-20px_rgba(34,211,238,0.15)] transition-all duration-500">
                
                 
                <div className="relative shrink-0">
                  <div className="absolute inset-0 bg-cyan-400/10 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <img 
                    src={doc.image} 
                    alt={doc.name} 
                    className="relative w-28 h-32 rounded-[2rem] object-cover bg-slate-50 transition-transform duration-500 group-hover:scale-[1.03]" 
                  />
                  <div className="absolute -bottom-2 -right-1 bg-white p-1.5 rounded-xl shadow-lg border border-slate-50">
                    <p className="text-[9px] font-black text-cyan-600 italic">★ 4.8</p>
                  </div>
                </div>

                 
                <div className="flex-1 py-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-slate-900 text-lg tracking-tight group-hover:text-cyan-600 transition-colors">
                        {doc.name}
                      </h3>
                      <motion.button 
                        whileTap={{ scale: 0.8 }}
                        className="p-1.5 text-slate-200 hover:text-red-400 transition-colors"
                      >
                        <Heart size={20} strokeWidth={2.5} />
                      </motion.button>
                    </div>
                    
                    <p className="text-cyan-500 text-[11px] font-black uppercase tracking-wider mt-0.5">
                      {doc.specialty}
                    </p>
                    
                    <div className="mt-2.5 flex items-center gap-2">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      <span className="text-[10px] font-black text-emerald-600 uppercase tracking-tight">Available today</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <div className="px-3 py-1 bg-slate-50 rounded-lg group-hover:bg-cyan-50 transition-colors">
                      <p className="text-[10px] font-black text-slate-500 group-hover:text-cyan-600">
                        {doc.availability}
                      </p>
                    </div>
                    <span className="text-[9px] font-black text-slate-300 uppercase italic">
                      {doc.experience}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

       
      <div className="mt-12 mb-8 mx-6 bg-white rounded-[2rem] p-6 flex justify-around items-center shadow-[0_-10px_40px_rgba(0,0,0,0.02)] border border-slate-50">
        <div className="flex flex-col items-center gap-1.5 text-cyan-500 group cursor-pointer">
          <motion.div whileHover={{ y: -3 }}><Search size={24} strokeWidth={2.5}/></motion.div>
          <span className="text-[9px] font-black uppercase tracking-[1px]">Find</span>
        </div>
        <div className="flex flex-col items-center gap-1.5 text-slate-300 hover:text-slate-600 transition-all cursor-pointer">
          <motion.div whileHover={{ y: -3 }}><Calendar size={24}/></motion.div>
          <span className="text-[9px] font-black uppercase tracking-[1px]">Events</span>
        </div>
        <div className="flex flex-col items-center gap-1.5 text-slate-300 hover:text-slate-600 transition-all cursor-pointer">
          <motion.div whileHover={{ y: -3 }}><ClipboardList size={24}/></motion.div>
          <span className="text-[9px] font-black uppercase tracking-[1px]">History</span>
        </div>
        <div className="flex flex-col items-center gap-1.5 text-slate-300 hover:text-slate-600 transition-all cursor-pointer">
          <motion.div whileHover={{ y: -3 }}><User size={24}/></motion.div>
          <span className="text-[9px] font-black uppercase tracking-[1px]">Profile</span>
        </div>
      </div>
    </div>
  );
}