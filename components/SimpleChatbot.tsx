
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Phone } from 'lucide-react';

const SimpleChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ text: string; isBot: boolean }[]>([
    { text: "Hello! How can we help you today?", isBot: true }
  ]);
  const [inputValue, setInputValue] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  // High-quality professional support agent image
  const AGENT_IMAGE = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop";

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg = inputValue;
    setMessages(prev => [...prev, { text: userMsg, isBot: false }]);
    setInputValue("");

    // Simple static reply
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        text: "For more info and immediate assistance, please call our 24/7 support line at +1 (212) 555-0123. Our expert mechanics are ready to help!", 
        isBot: true 
      }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 w-80 md:w-96 h-[500px] bg-white border-2 border-black rounded-3xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-black p-6 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border-2 border-white/20 rounded-full overflow-hidden">
                  <img src={AGENT_IMAGE} alt="Agent" className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-black text-[10px] uppercase tracking-widest">Live Support</span>
                  <span className="text-white/50 text-[8px] uppercase tracking-widest font-bold">Online Now</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white hover:rotate-90 transition-transform">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-zinc-50">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-xs font-bold leading-relaxed shadow-sm ${
                    msg.isBot 
                      ? 'bg-white border border-black/10 text-black rounded-tl-none' 
                      : 'bg-black text-white rounded-tr-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-black/5 bg-white flex gap-2">
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 bg-zinc-100 border-none px-4 py-3 rounded-full text-xs font-bold focus:ring-2 focus:ring-black outline-none"
              />
              <button type="submit" className="w-10 h-10 bg-black text-white flex items-center justify-center rounded-full hover:scale-105 transition-transform">
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-20 h-20 bg-black text-white rounded-full flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:scale-110 transition-all duration-300 active:scale-95 overflow-hidden group border-4 border-white"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X size={32} />
            </motion.div>
          ) : (
            <motion.div
              key="agent"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="w-full h-full relative"
            >
              <img 
                src={AGENT_IMAGE} 
                className="w-full h-full object-cover grayscale-0 group-hover:scale-110 transition-transform duration-500" 
                alt="Support Agent" 
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
              {/* Online indicator dot */}
              <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
};

export default SimpleChatbot;
