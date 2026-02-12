
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, Mail, MapPin, Clock, CheckCircle2, ChevronRight } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-48 pb-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20">
          <h1 className="text-7xl md:text-[130px] font-black font-heading mb-10 text-black tracking-tighter leading-none">GET IN <br />TOUCH</h1>
          <p className="max-w-xl text-black uppercase tracking-[0.4em] text-xs font-black">Ready to book with our expert teams? We're standing by.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          {/* Form */}
          <section>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col">
                  <label className="text-[11px] font-black uppercase tracking-widest text-black mb-3 ml-1">Full Name</label>
                  <input required type="text" className="bg-zinc-50 border-2 border-black/10 px-8 py-5 rounded-2xl focus:outline-none focus:border-black transition-all text-base text-black font-bold" placeholder="John Doe" />
                </div>
                <div className="flex flex-col">
                  <label className="text-[11px] font-black uppercase tracking-widest text-black mb-3 ml-1">Phone Number</label>
                  <input required type="tel" className="bg-zinc-50 border-2 border-black/10 px-8 py-5 rounded-2xl focus:outline-none focus:border-black transition-all text-base text-black font-bold" placeholder="+1 (000) 000-0000" />
                </div>
              </div>
              <div className="flex flex-col">
                <label className="text-[11px] font-black uppercase tracking-widest text-black mb-3 ml-1">Car Model</label>
                <input type="text" className="bg-zinc-50 border-2 border-black/10 px-8 py-5 rounded-2xl focus:outline-none focus:border-black transition-all text-base text-black font-bold" placeholder="e.g. Porsche 911 GT3 or Mercedes S-Class" />
              </div>
              <div className="flex flex-col">
                <label className="text-[11px] font-black uppercase tracking-widest text-black mb-3 ml-1">Service Required</label>
                <div className="relative">
                  <select className="w-full bg-zinc-50 border-2 border-black/10 px-8 py-5 rounded-2xl focus:outline-none focus:border-black transition-all text-base appearance-none cursor-pointer text-black font-bold">
                    <option className="bg-white">Select Service</option>
                    <option className="bg-white">Periodic Maintenance</option>
                    <option className="bg-white">Wheel Alignment</option>
                    <option className="bg-white">Detailing</option>
                    <option className="bg-white">Repairs</option>
                  </select>
                  <ChevronRight className="absolute right-6 top-1/2 -translate-y-1/2 rotate-90 pointer-events-none text-black" size={20} />
                </div>
              </div>
              <div className="flex flex-col">
                <label className="text-[11px] font-black uppercase tracking-widest text-black mb-3 ml-1">Message</label>
                <textarea className="bg-zinc-50 border-2 border-black/10 px-8 py-5 rounded-2xl focus:outline-none focus:border-black transition-all text-base h-40 text-black font-bold" placeholder="Tell our expert mechanics what you need..."></textarea>
              </div>
              <button type="submit" className="w-full bg-black text-white py-6 font-black uppercase tracking-[0.4em] hover:bg-zinc-800 transition-all rounded-full shadow-2xl text-base">
                Submit Request
              </button>
            </form>

            <AnimatePresence>
              {submitted && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="mt-8 p-6 bg-black text-white flex items-center gap-4 rounded-2xl shadow-3xl"
                >
                  <CheckCircle2 size={28} className="text-white" />
                  <span className="text-sm font-black uppercase tracking-widest">Booking confirmed! Our expert team will call you shortly.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          {/* Info Side */}
          <section className="space-y-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="p-10 border-2 border-black bg-white rounded-3xl shadow-xl">
                <Clock className="text-black mb-6" size={32} />
                <h4 className="font-black uppercase tracking-[0.3em] text-sm mb-6 text-black border-b-2 border-black pb-2">Working Hours</h4>
                <div className="space-y-4 text-base text-black font-bold">
                  <div className="flex justify-between"><span>Mon - Fri</span><span>9AM - 8PM</span></div>
                  <div className="flex justify-between"><span>Saturday</span><span>10AM - 6PM</span></div>
                  <div className="flex justify-between"><span>Sunday</span><span>Closed</span></div>
                </div>
              </div>
              <div className="p-10 border-2 border-black bg-white rounded-3xl shadow-xl">
                <MapPin className="text-black mb-6" size={32} />
                <h4 className="font-black uppercase tracking-[0.3em] text-sm mb-6 text-black border-b-2 border-black pb-2">Workshop Location</h4>
                <p className="text-base text-black font-bold leading-relaxed">1222 Garage Way Pune</p>
              </div>
            </div>

            <div className="space-y-6">
              <a href="tel:18005550199" className="flex items-center gap-6 p-8 border-2 border-black bg-white rounded-3xl group hover:bg-black hover:text-white transition-all shadow-xl">
                <div className="w-16 h-16 bg-black text-white flex items-center justify-center rounded-2xl shrink-0 group-hover:bg-white group-hover:text-black transition-colors"><Phone size={32}/></div>
                <div>
                  <div className="text-[11px] font-black uppercase tracking-[0.4em] text-black group-hover:text-white/70">Call Us</div>
                  <div className="font-black text-2xl">+1 (212) 555-0123</div>
                </div>
              </a>
              <a href="https://wa.me/12125550123" className="flex items-center gap-6 p-8 border-2 border-[#25D366] bg-white rounded-3xl group hover:bg-[#25D366] hover:text-white transition-all shadow-xl">
                <div className="w-16 h-16 bg-[#25D366] text-white flex items-center justify-center rounded-2xl shrink-0 group-hover:bg-white group-hover:text-[#25D366] transition-colors"><MessageCircle size={32}/></div>
                <div>
                  <div className="text-[11px] font-black uppercase tracking-[0.4em] text-[#25D366] group-hover:text-white/80">WhatsApp</div>
                  <div className="font-black text-2xl">Quick Support</div>
                </div>
              </a>
              <a href="mailto:service@autocare.com" className="flex items-center gap-6 p-8 border-2 border-black bg-white rounded-3xl group hover:bg-black hover:text-white transition-all shadow-xl">
                <div className="w-16 h-16 bg-black text-white flex items-center justify-center rounded-2xl shrink-0 group-hover:bg-white group-hover:text-black transition-colors"><Mail size={32}/></div>
                <div>
                  <div className="text-[11px] font-black uppercase tracking-[0.4em] text-black group-hover:text-white/70">Email</div>
                  <div className="font-black text-2xl underline">service@autocare.com</div>
                </div>
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
