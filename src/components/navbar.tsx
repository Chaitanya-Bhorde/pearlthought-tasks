 "use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { Calendar as CalIcon, User, LogOut, Stethoscope } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem('userLogin');
    setIsLoggedIn(!!user);
  }, [pathname]);

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    router.push('/');
  };

  const hideNavbar = ['/login', '/signup', '/otp'].includes(pathname);
  if (hideNavbar) return null;

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-[1000] bg-white/70 backdrop-blur-2xl border border-white/40 py-3 px-8 rounded-[2.5rem] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] flex items-center justify-between transition-all duration-500">
      
      {/* Brand Logo */}
      <Link href="/" className="flex items-center gap-3 group">
        <motion.div 
          whileHover={{ rotate: 15, scale: 1.1 }}
          className="w-11 h-11 bg-gradient-to-tr from-sky-600 to-sky-400 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-[0_10px_20px_-5px_rgba(14,165,233,0.4)]"
        >
          P
        </motion.div>
        <div className="flex flex-col">
          <span className="text-lg font-black text-slate-900 tracking-tighter leading-none group-hover:text-sky-600 transition-colors">PearlThought</span>
          <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Health Care</span>
        </div>
      </Link>

      {/* Navigation Links */}
      <div className="flex items-center gap-2">
        {isLoggedIn ? (
          <div className="flex items-center gap-4 bg-slate-100/50 p-1.5 rounded-full border border-slate-200/50">
            <NavLink href="/home" active={pathname === '/home'} label="Doctors" icon={<Stethoscope size={14}/>} />
            <NavLink href="/appointments" active={pathname === '/appointments'} label="Schedules" icon={<User size={14}/>} />
            <NavLink href="/add-to-calendar" active={pathname === '/add-to-calendar'} label="Calendar" icon={<CalIcon size={14}/>} />
            
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout} 
              className="flex items-center gap-2 px-5 py-2.5 bg-red-500 text-white rounded-full font-black text-[10px] uppercase tracking-wider shadow-[0_10px_20px_-5px_rgba(239,68,68,0.3)] hover:bg-red-600 transition-all ml-2"
            >
              <LogOut size={14} />
              <span className="hidden md:inline">Logout</span>
            </motion.button>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-[10px] font-black text-slate-500 uppercase tracking-widest hover:text-sky-500 px-4 transition-colors">
              Login
            </Link>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/signup" className="px-7 py-3 bg-slate-900 text-white rounded-full font-black text-[10px] uppercase tracking-[2px] shadow-[0_15px_30px_-10px_rgba(15,23,42,0.4)] hover:bg-sky-500 transition-all flex items-center gap-2">
                Sign Up
              </Link>
            </motion.div>
          </div>
        )}
      </div>
    </nav>
  );
}

// Helper Component for cleaner Nav Links
function NavLink({ href, active, label, icon }: { href: string, active: boolean, label: string, icon: React.ReactNode }) {
  return (
    <Link href={href} className="relative group">
      <motion.div 
        className={`flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-500 ${active ? 'bg-white shadow-md text-sky-600' : 'text-slate-500 hover:text-slate-800'}`}
      >
        <span className={`${active ? 'text-sky-500' : 'text-slate-400 group-hover:text-slate-800'}`}>{icon}</span>
        <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
      </motion.div>
      {active && (
        <motion.div 
          layoutId="navGlow"
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-sky-500 rounded-full shadow-[0_0_10px_#0ea5e9]"
        />
      )}
    </Link>
  );
}