 "use client";
import { ChevronLeft, Send, Sparkles, Bot, User, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';

export default function PatientChat() {
  const router = useRouter();
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I am your AI Health Assistant. Tell me about your symptoms or queries.", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // --- SMART BOT LOGIC ---
  const getSmartResponse = (userText: string) => {
    const text = userText.toLowerCase();
    
    if (text.includes("pain") || text.includes("dard")) {
      return "I'm sorry to hear that. Could you tell me where exactly it hurts and since when? Also, any fever?";
    }
    if (text.includes("fever") || text.includes("bukhar") || text.includes("temp")) {
      return "Fever can be a sign of infection. Please keep track of your temperature. Have you taken any medicine yet?";
    }
    if (text.includes("appointment") || text.includes("book")) {
      return "You can book an appointment directly from the doctor's profile. Would you like me to guide you back?";
    }
    if (text.includes("hello") || text.includes("hi")) {
      return "Hi there! How can I assist you with your health today?";
    }
    if (text.includes("headache") || text.includes("sir dard")) {
      return "Headaches can be caused by stress, dehydration, or eye strain. Drink some water and rest. If it's severe, consult our specialist.";
    }
    
    // Default Fallback
    return "I've noted your concern: '" + userText + "'. A doctor will review this during your consultation. Anything else?";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    const userQuery = input;
    setInput('');
    setIsTyping(true);

    // Simulated Delay for "Thinking"
    setTimeout(() => {
      const responseText = getSmartResponse(userQuery);
      const botMsg = { 
        id: Date.now() + 1, 
        text: responseText, 
        sender: 'bot' 
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="max-w-md mx-auto bg-[#F8FAFF] h-screen flex flex-col font-sans overflow-hidden">
      {/* Header */}
      <div className="p-6 pt-12 bg-white border-b border-slate-100 flex items-center gap-4 shadow-sm">
        <button onClick={() => router.back()} className="p-2 hover:bg-slate-50 rounded-xl transition-all">
          <ChevronLeft size={22} className="text-slate-800" />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-sky-100">
            <Bot size={22} />
          </div>
          <div>
            <h1 className="text-sm font-black text-slate-900 uppercase tracking-tight">AI Health Assistant</h1>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              <p className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Active Intelligence</p>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
        {messages.map((msg) => (
          <motion.div 
            key={msg.id}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] p-4 rounded-3xl text-sm font-bold shadow-sm ${
              msg.sender === 'user' 
              ? 'bg-slate-900 text-white rounded-tr-none' 
              : 'bg-white text-slate-700 rounded-tl-none border border-slate-100'
            }`}>
              {msg.text}
            </div>
          </motion.div>
        ))}
        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div className="bg-white p-4 rounded-3xl rounded-tl-none border border-slate-100 shadow-sm flex gap-1">
              <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" />
              <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </motion.div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-6 bg-white border-t border-slate-50">
        <div className="relative flex items-center gap-3">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your symptoms..." 
            className="w-full p-5 bg-slate-50 rounded-[2rem] outline-none text-sm font-bold text-slate-800 focus:bg-white focus:ring-2 ring-sky-100 transition-all shadow-inner"
          />
          <motion.button 
            whileTap={{ scale: 0.9 }}
            onClick={handleSend}
            className="p-5 bg-sky-500 text-white rounded-full shadow-xl shadow-sky-100 hover:bg-slate-900 transition-all"
          >
            <Send size={20} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}