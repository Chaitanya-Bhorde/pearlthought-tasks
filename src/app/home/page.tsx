 "use client";
import { Search, Heart, Bell, MapPin, Calendar, ClipboardList, User, Star, Briefcase, SlidersHorizontal, ChevronRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { doctors } from '../../data/mockData';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();
  const [userName, setUserName] = useState('User');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  
  const categories = ['All', 'Psychologist', 'Ophthalmologist', 'Dermatologist', 'Neurologist', 'Pediatrician', 'Cardiologist', 'Orthopedic'];

  useEffect(() => {
    const user = localStorage.getItem('userLogin');
    if (!user) router.push('/signup');
    else setUserName(user.split('@')[0] || 'User');
  }, [router]);

  const filteredDoctors = doctors.filter(doc => {
    const query = searchTerm.toLowerCase();
    const matchesSearch = doc.name.toLowerCase().includes(query) || 
                         doc.specialty.toLowerCase().includes(query);
    const matchesCategory = activeCategory === 'All' || doc.specialty.includes(activeCategory);
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-32 selection:bg-indigo-100 selection:text-indigo-900">
      <nav className="sticky top-0 z-[100] bg-white/70 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200">
              <Sparkles className="text-white" size={24} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 text-xl tracking-tight leading-none">Hi, {userName}</h2>
              <div className="flex items-center gap-1.5 text-slate-400 mt-1">
                <MapPin size={14} className="text-indigo-500" />
                <span className="text-[11px] font-bold uppercase tracking-wider">Dombivali, MH</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="relative w-11 h-11 flex items-center justify-center bg-white border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors shadow-sm">
              <Bell size={20} className="text-slate-600" />
              <span className="absolute top-3 right-3 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6">
        <section className="mt-10 relative overflow-hidden rounded-[2.5rem] bg-slate-900 p-8 md:p-12 shadow-2xl shadow-slate-200">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-500/10 to-transparent"></div>
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-10">
            <div className="max-w-md">
              <h1 className="text-4xl md:text-5xl font-black text-white leading-[1.1] tracking-tight">
                Healthcare <br/><span className="text-indigo-400 text-3xl md:text-4xl">Simplified for you.</span>
              </h1>
              <p className="text-slate-400 mt-4 text-base font-medium">Find the best specialists and book consultations in one tap.</p>
            </div>
            
            <div className="relative w-full md:w-[400px]">
              <div className="absolute left-5 top-1/2 -translate-y-1/2 p-1.5 bg-slate-800 rounded-lg">
                <Search size={18} className="text-indigo-400" />
              </div>
              <input 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search doctors, clinic..." 
                className="w-full py-5 pl-16 pr-6 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 outline-none focus:bg-white focus:text-slate-900 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium"
              />
            </div>
          </div>
        </section>

        <section className="mt-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Specialties</h3>
            <button className="text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors">Explore All</button>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-7 py-3.5 rounded-2xl text-[13px] font-bold transition-all whitespace-nowrap border ${
                  activeCategory === cat 
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xl shadow-indigo-100 scale-105' 
                  : 'bg-white text-slate-500 border-slate-100 hover:border-indigo-200 hover:text-indigo-600 shadow-sm'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight leading-none">Top Specialists</h3>
              <p className="text-slate-400 text-xs mt-2 font-semibold uppercase tracking-widest">{filteredDoctors.length} verified results</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-100 rounded-xl text-slate-600 text-sm font-bold shadow-sm hover:bg-slate-50 transition-all">
              <SlidersHorizontal size={16} />
              Filters
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode='popLayout'>
              {filteredDoctors.map((doc, index) => (
                <motion.div 
                  key={doc.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.03 }}
                >
                  <Link href={`/booking/${doc.id}`} className="group relative block h-full">
                    <div className="h-full bg-white p-6 rounded-[2rem] border border-slate-100 hover:border-indigo-200 hover:shadow-[0_20px_50px_rgba(79,70,229,0.1)] transition-all duration-500">
                      <div className="flex gap-5">
                        <div className="relative shrink-0">
                          <div className="w-24 h-24 rounded-2xl overflow-hidden bg-slate-50 border border-slate-100">
                            <img 
                              src={doc.image} 
                              alt={doc.name} 
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                            />
                          </div>
                          <div className="absolute -bottom-2 -right-2 bg-white px-1.5 py-0.5 rounded-lg flex items-center gap-1 shadow-md border border-slate-50">
                            <Star size={10} className="fill-amber-400 text-amber-400" />
                            <span className="text-[10px] font-black text-slate-700">{doc.rating}</span>
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start">
                            <div className="truncate">
                              <h4 className="font-bold text-slate-900 text-lg group-hover:text-indigo-600 transition-colors truncate">{doc.name}</h4>
                              <p className="text-indigo-500 text-[10px] font-black uppercase tracking-wider mt-0.5">{doc.specialty}</p>
                            </div>
                            <button className="p-2 hover:bg-rose-50 rounded-xl transition-colors text-slate-200 hover:text-rose-500">
                              <Heart size={18} fill="currentColor" />
                            </button>
                          </div>
                          <p className="text-slate-400 text-xs mt-3 line-clamp-2 font-medium leading-relaxed">{doc.education}</p>
                        </div>
                      </div>

                      <div className="mt-6 pt-5 border-t border-slate-50 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1.5">
                             <Briefcase size={14} className="text-slate-400" />
                             <span className="text-[11px] font-bold text-slate-600">{doc.experience}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-indigo-600 text-xs font-bold bg-indigo-50 px-4 py-2 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-all">
                          Book Now
                          <ChevronRight size={14} strokeWidth={3} />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          
          {filteredDoctors.length === 0 && (
            <div className="py-32 text-center flex flex-col items-center">
              <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                <Search size={40} className="text-slate-300" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">No Specialists Found</h3>
              <p className="text-slate-400 text-sm mt-1">Try adjusting your search or category filters.</p>
            </div>
          )}
        </section>
      </main>

      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-md bg-slate-900/95 backdrop-blur-xl shadow-2xl rounded-[2.5rem] p-2 flex justify-between items-center z-[100] border border-white/10">
        <Link href="/home" className="flex items-center gap-3 pl-4 pr-6 py-3.5 bg-indigo-500 rounded-[2rem] text-white transition-all">
          <Search size={20} strokeWidth={2.5} />
          <span className="text-xs font-black uppercase tracking-widest">Find</span>
        </Link>
        <Link href="/appointments" className="p-4 text-slate-400 hover:text-white transition-all hover:scale-110"><Calendar size={22} /></Link>
        <Link href="/history" className="p-4 text-slate-400 hover:text-white transition-all hover:scale-110"><ClipboardList size={22} /></Link>
        <Link href="/profile" className="p-4 text-slate-400 hover:text-white transition-all hover:scale-110"><User size={22} /></Link>
      </nav>
    </div>
  );
}