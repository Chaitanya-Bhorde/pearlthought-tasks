 "use client";
import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { HiArrowRight, HiShieldCheck, HiLightningBolt, HiSparkles, HiPlus, HiOutlineUserCircle, HiOutlineBriefcase } from 'react-icons/hi';
import { useRouter } from 'next/navigation';

export default function FinalLandingPage() {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-white min-h-screen font-sans selection:bg-sky-100 selection:text-sky-900 overflow-x-hidden">
      <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 ${isScrolled ? 'bg-white/60 backdrop-blur-xl border-b border-slate-100 py-3' : 'py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2.5 cursor-pointer group" onClick={() => router.push('/')}>
            <div className="w-10 h-10 bg-gradient-to-tr from-slate-900 to-slate-700 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:shadow-sky-200 transition-all">
              <HiPlus size={22} className="group-hover:rotate-90 transition-transform duration-500" />
            </div>
            <span className="text-2xl font-black text-slate-900 tracking-tighter">PearlThought</span>
          </motion.div>

          <div className="hidden md:flex items-center gap-4">
            <button onClick={() => router.push('/login')} className="px-6 py-2 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors">Sign In</button>
            <button onClick={() => router.push('/signup')} className="px-6 py-3 bg-slate-900 text-white rounded-2xl text-sm font-bold hover:bg-sky-600 hover:shadow-[0_0_30px_-5px_rgba(2,132,199,0.5)] transition-all active:scale-95">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <section className="relative pt-52 pb-32 px-6">
        <motion.div style={{ y: y1 }} className="absolute inset-0 -z-10">
          <div className="absolute top-[-10%] left-[-5%] w-[50%] h-[60%] bg-sky-100/40 blur-[140px] rounded-full animate-pulse" />
          <div className="absolute bottom-0 right-0 w-[40%] h-[50%] bg-indigo-100/30 blur-[120px] rounded-full" />
        </motion.div>

        <div className="max-w-5xl mx-auto text-center relative">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: "easeOut" }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-sky-50 to-indigo-50 border border-sky-100 text-sky-600 text-[10px] font-black uppercase tracking-[2px] mb-10 shadow-sm">
              <HiSparkles className="animate-bounce" /> <span>The Future of Care</span>
            </div>
            
            <h1 className="text-6xl md:text-[90px] font-black text-slate-900 tracking-[calc(-0.05em)] leading-[0.9] mb-10">
              Healthcare <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-blue-500 to-indigo-400">reimagined.</span>
            </h1>

            <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
              Seamless ecosystem for doctors and patients. Experience instant bookings and secure digital prescriptions.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <motion.button whileHover={{ scale: 1.05, y: -5 }} whileTap={{ scale: 0.95 }} onClick={() => router.push('/login')} className="w-full sm:w-auto px-10 py-5 bg-slate-900 text-white rounded-[2rem] font-bold flex items-center justify-center gap-3 hover:bg-sky-600 transition-all shadow-2xl shadow-slate-200">
                Start Now <HiArrowRight />
              </motion.button>
              <button className="w-full sm:w-auto px-10 py-5 bg-white text-slate-900 border-2 border-slate-100 rounded-[2rem] font-bold hover:border-sky-200 transition-all shadow-sm">
                Watch Demo
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {[
            { 
              role: 'Specialists', 
              icon: <HiOutlineBriefcase size={32} />, 
              color: 'sky', 
              desc: 'Set your hours, manage records, and provide consultations with a pro dashboard.',
              bg: 'bg-white',
              text: 'text-slate-900'
            },
            { 
              role: 'Patients', 
              icon: <HiOutlineUserCircle size={32} />, 
              color: 'indigo', 
              desc: 'Book top specialists in seconds and track your medical history securely.',
              bg: 'bg-slate-900',
              text: 'text-white'
            }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -12, scale: 1.02 }}
              className={`group p-12 rounded-[4rem] ${item.bg} border border-slate-100 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] transition-all cursor-pointer`}
              onClick={() => router.push('/signup')}
            >
              <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center mb-8 ${idx === 0 ? 'bg-sky-50 text-sky-600 group-hover:bg-sky-600' : 'bg-slate-800 text-sky-400 group-hover:bg-sky-400'} group-hover:text-white transition-all duration-500`}>
                {item.icon}
              </div>
              <h3 className={`text-3xl font-black ${item.text} mb-4 tracking-tight`}>For {item.role}</h3>
              <p className={`${idx === 0 ? 'text-slate-500' : 'text-slate-400'} mb-10 text-lg leading-relaxed font-medium`}>{item.desc}</p>
              <div className={`flex items-center gap-3 font-black text-sm uppercase tracking-widest ${idx === 0 ? 'text-sky-600' : 'text-sky-400'}`}>
                Explore <HiArrowRight className="group-hover:translate-x-2 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="bg-slate-50 border-t border-slate-100 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex justify-center gap-10 text-slate-400 font-bold text-xs uppercase tracking-[3px] mb-12">
            <span className="hover:text-sky-600 cursor-pointer transition-colors">Security</span>
            <span className="hover:text-sky-600 cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-sky-600 cursor-pointer transition-colors">Support</span>
          </div>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[5px]">© 2026 PearlThought Healthcare</p>
        </div>
      </footer>
    </div>
  );
}