 "use client";
import React, { useState, useEffect } from 'react';
import { motion, Variants } from 'framer-motion';
import { HiArrowRight, HiShieldCheck, HiLightningBolt, HiSparkles, HiSearch } from 'react-icons/hi';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LandingPage() {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem('userLogin');
    if (user) setIsLoggedIn(true);

    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleProtectedClick = (path: string) => {
    if (!isLoggedIn) {
      router.push('/login');
    } else {
      router.push(path);
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        ease: "easeOut" as any 
      } 
    }
  };

  return (
    <div className="bg-[#FDFEFF] min-h-screen font-sans overflow-x-hidden selection:bg-sky-100 selection:text-sky-600">
      <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
        isScrolled ? 'py-4 px-4' : 'py-8 px-6'
      }`}>
        <div className={`max-w-7xl mx-auto px-8 py-3 flex justify-between items-center transition-all duration-500 rounded-[2.5rem] ${
          isScrolled ? 'bg-white/70 backdrop-blur-2xl shadow-[0_20px_50px_-15px_rgba(0,0,0,0.05)] border border-white/40' : 'bg-transparent'
        }`}>
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => router.push('/')}>
            <motion.div 
              whileHover={{ rotate: 15, scale: 1.1 }}
              className="w-11 h-11 bg-gradient-to-tr from-sky-600 to-sky-400 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-sky-200"
            >
              P
            </motion.div>
            <span className="text-2xl font-black text-slate-900 tracking-tighter group-hover:text-sky-500 transition-colors">PearlThought</span>
          </div>

          <div className="hidden md:flex items-center gap-10">
            {['Doctors', 'Appointments', 'History'].map((item) => (
              <button 
                key={item}
                onClick={() => handleProtectedClick(`/${item.toLowerCase()}`)}
                className="text-[10px] font-black text-slate-500 hover:text-sky-500 transition-all uppercase tracking-[3px] relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-sky-400 transition-all group-hover:w-full" />
              </button>
            ))}
            
            {!isLoggedIn ? (
              <Link href="/login">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3.5 bg-slate-900 text-white rounded-full font-black text-[10px] uppercase tracking-[2px] shadow-2xl shadow-slate-200 hover:bg-sky-500 transition-all"
                >
                  Join Now
                </motion.button>
              </Link>
            ) : (
              <button 
                onClick={() => { localStorage.removeItem('userLogin'); setIsLoggedIn(false); }}
                className="px-8 py-3.5 bg-red-50 text-red-500 rounded-full font-black text-[10px] uppercase tracking-[2px] hover:bg-red-500 hover:text-white transition-all border border-red-100"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </nav>

      <section className="relative pt-60 pb-40 px-6 overflow-hidden">
        <motion.div 
          animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-sky-200/30 rounded-full blur-[140px] -z-10" 
        />
        <motion.div 
          animate={{ x: [0, -40, 0], y: [0, 50, 0] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute bottom-[10%] left-[-5%] w-[500px] h-[500px] bg-purple-100/30 rounded-full blur-[140px] -z-10" 
        />

        <div className="max-w-7xl mx-auto text-center">
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 bg-sky-50 border border-sky-100 rounded-full text-sky-600 text-[10px] font-black uppercase tracking-[3px] mb-8">
              <HiSparkles className="animate-pulse" /> Future of Healthcare
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-7xl md:text-[9rem] font-black text-slate-900 leading-[0.85] tracking-[-0.05em] mb-12">
              Smart Health<br /> 
              <span className="bg-gradient-to-r from-sky-500 via-sky-400 to-indigo-400 bg-clip-text text-transparent">Scheduling.</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="mt-12 text-slate-400 text-xl font-medium max-w-2xl mx-auto leading-relaxed italic">
              Book specialists in seconds. Access your history securely. Experience healthcare that moves at your speed.
            </motion.p>
            
            <motion.div variants={itemVariants} className="mt-16 flex flex-col md:flex-row justify-center items-center gap-6">
              <motion.button 
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleProtectedClick('/home')}
                className="px-12 py-7 bg-sky-500 text-white font-black rounded-[2.5rem] hover:bg-slate-900 transition-all shadow-xl uppercase text-xs tracking-[4px] flex items-center gap-4 group"
              >
                Start Booking <HiArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <HiLightningBolt size={30}/>, title: "Instant Access", desc: "No queues. Book your doctor in under 30 seconds." },
            { icon: <HiShieldCheck size={30}/>, title: "Highly Secure", desc: "Your data is encrypted with military-grade protocols." },
            { icon: <HiSearch size={30}/>, title: "Precision Search", desc: "Find the exact specialist based on ratings and proximity." }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 rounded-[3rem] bg-[#F8FAFC] border border-slate-50 hover:bg-white hover:shadow-2xl transition-all group"
            >
              <div className="w-16 h-16 bg-white rounded-[1.8rem] flex items-center justify-center text-sky-500 shadow-sm mb-8 group-hover:bg-sky-500 group-hover:text-white transition-all duration-500">
                {feature.icon}
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-4 tracking-tight">{feature.title}</h3>
              <p className="text-slate-400 font-medium italic">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="bg-slate-900 pt-32 pb-16 text-white rounded-t-[5rem]">
        <div className="max-w-7xl mx-auto px-10 text-center">
           <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center text-white font-black text-xl">P</div>
              <span className="text-2xl font-black tracking-tighter">PearlThought</span>
           </div>
           <p className="text-slate-500 text-[10px] font-black uppercase tracking-[5px]">
             © 2026 PearlThought Healthcare. Redefining medical access.
          </p>
        </div>
      </footer>
    </div>
  );
}