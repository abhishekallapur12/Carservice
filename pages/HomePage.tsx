
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Wrench, Users, Award, ChevronRight, CheckCircle2 } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import { PageType } from '../App';

const ALL_SERVICE_NAMES = [
  'Periodic Maintenance', 'Wheel Alignment', 'Alloy Repair', 'Dent & Paint', 
  'Ceramic Coating', 'AC Service', 'Battery Replacement', 'Engine Diagnostics', 
  'Brake Service', 'Doorstep Mechanic', 'Interior Cleaning', 'Insurance Help'
];

const SERVICES_PREVIEW = [
  { id: '1', title: 'Periodic Maintenance', category: 'maintenance', price: '$99', image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&q=80&w=1000', description: 'Comprehensive inspection, fluid changes, and health checks by our expert teams.' },
  { id: '2', title: 'Wheel Alignment', category: 'specialized', price: '$75', image: 'https://media.istockphoto.com/id/1227609881/photo/wheel-alignment-equipment-on-a-car-wheel-in-a-repair-station.jpg?s=612x612&w=0&k=20&c=Vyi7sbyW2D4XtMkGjbssZBKYF645KiKPXbo_GUxXOAc=', description: 'Laser-guided precision alignment for luxury vehicles by specialized technicians.' },
  { id: '3', title: 'Alloy Repair', category: 'specialized', price: '$120', image: 'https://news.f1autocentres.co.uk/file/159?width=870&fill=1&format=webp', description: 'Specialized hydraulic alloy restoration for factory-grade safety and aesthetics.' },
];

const BRANDS = ['Mercedes-Benz', 'BMW', 'Audi', 'Porsche', 'Tesla', 'Lexus', 'Range Rover', 'Jaguar'];

const HomePage: React.FC<{ onNavigate: (path: PageType) => void }> = ({ onNavigate }) => {
  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-center px-6 overflow-hidden bg-white">
        {/* Content Container */}
        <div className="max-w-7xl mx-auto w-full relative z-10 pt-40 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex flex-wrap items-center gap-4 text-[11px] font-black tracking-[0.4em] uppercase text-black mb-8">
              <span className="px-4 py-1.5 bg-black text-white rounded-full flex items-center gap-2">
                <CheckCircle2 size={14} /> Specialized Expert Teams
              </span>
              <span className="w-12 h-[2px] bg-black" />
              Elite Automotive Excellence
            </div>
            
            <h1 className="text-6xl md:text-[110px] lg:text-[130px] font-black leading-[0.85] tracking-tighter mb-10 font-heading text-black">
              PRECISION <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-black to-black/40">PERFORMANCE</span>
            </h1>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-3 mb-12 max-w-4xl">
              {ALL_SERVICE_NAMES.map((name, i) => (
                <motion.div 
                  key={name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 + (i * 0.05) }}
                  className="text-[10px] font-black uppercase tracking-widest text-black flex items-center gap-2"
                >
                  <div className="w-2 h-2 bg-black rounded-full" /> {name}
                </motion.div>
              ))}
            </div>

            <p className="max-w-xl text-xl text-black font-black leading-relaxed mb-12">
              The world's most sophisticated vehicles deserve world-class care. Experience laser-accurate maintenance and boutique repair services from our expert mechanics.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5">
              <button onClick={() => onNavigate('contact')} className="bg-black text-white px-10 py-5 font-black uppercase tracking-widest flex items-center gap-3 hover:bg-zinc-800 transition-all rounded-full text-sm shadow-2xl shadow-black/20">
                Book Service <ArrowRight size={20} />
              </button>
              <button onClick={() => onNavigate('services')} className="border-2 border-black bg-white px-10 py-5 font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all rounded-full text-sm">
                View Menu
              </button>
            </div>
          </motion.div>
        </div>

        {/* Hero Background Image & Overlays */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.img 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://www.capricorn.coop/-/media/project/csl/capricorn/articles/hero-images/tatbiz-workshop-design-caphubhero.jpg?h=650&iar=0&w=1560&hash=A837705AEDDDD16A83802C686C2B806C" 
            className="w-full h-full object-cover"
            alt="Hero Background"
          />
          {/* Light Theme Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-white/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
        </div>
      </section>

      {/* QUICK BOOKING BAR */}
      <section className="relative z-20 -mt-16 px-6">
        <div className="max-w-7xl mx-auto bg-white border-2 border-black/20 p-2 rounded-2xl shadow-2xl shadow-black/10">
          <form className="grid grid-cols-1 md:grid-cols-5 gap-2" onSubmit={(e) => { e.preventDefault(); onNavigate('contact'); }}>
            <div className="p-4 bg-zinc-50 border border-black/10 flex flex-col justify-center rounded-xl">
              <label className="text-[9px] font-black tracking-widest uppercase text-black mb-1">Car Brand</label>
              <select className="bg-transparent text-black font-black text-sm outline-none uppercase cursor-pointer">
                {BRANDS.map(b => <option key={b} className="bg-white">{b}</option>)}
              </select>
            </div>
            <div className="p-4 bg-zinc-50 border border-black/10 flex flex-col justify-center rounded-xl">
              <label className="text-[9px] font-black tracking-widest uppercase text-black mb-1">Service</label>
              <select className="bg-transparent text-black font-black text-sm outline-none uppercase cursor-pointer">
                <option className="bg-white">Maintenance</option>
                <option className="bg-white">Alignment</option>
                <option className="bg-white">Detaling</option>
              </select>
            </div>
            <div className="p-4 bg-zinc-50 border border-black/10 flex flex-col justify-center rounded-xl">
              <label className="text-[9px] font-black tracking-widest uppercase text-black mb-1">Date</label>
              <input type="date" className="bg-transparent text-black font-black text-sm outline-none" />
            </div>
            <div className="p-4 bg-zinc-50 border border-black/10 flex flex-col justify-center rounded-xl">
              <label className="text-[9px] font-black tracking-widest uppercase text-black mb-1">Mobile</label>
              <input type="tel" placeholder="000 000 0000" className="bg-transparent text-black font-black text-sm outline-none placeholder:text-black/40" />
            </div>
            <button className="bg-black text-white font-black uppercase text-xs tracking-widest hover:bg-zinc-800 transition-all rounded-xl shadow-lg">
              Book Instantly
            </button>
          </form>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <h2 className="text-6xl md:text-9xl font-black font-heading leading-tight text-black">THE <br />GARAGE</h2>
            <button onClick={() => onNavigate('services')} className="text-xs font-black uppercase tracking-[0.4em] flex items-center gap-2 text-black hover:underline transition-all">
              View All Services <ChevronRight size={16}/>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES_PREVIEW.map(s => <ServiceCard key={s.id} service={s as any} onClick={() => onNavigate('services')} />)}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-32 bg-[#fcfcfc] text-black border-y border-black/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-6xl md:text-8xl font-black font-heading leading-none mb-10 text-black">WHY <br />AUTOCARE?</h2>
            <div className="space-y-10">
              {[
                { icon: Award, title: "Certified Masters", desc: "All technicians are expert teams with specialized international certifications." },
                { icon: Wrench, title: "OEM Parts Only", desc: "We exclusively use genuine parts and high-grade consumables from verified OEM sources." },
                { icon: Users, title: "Elite Community", desc: "Trusted by the world's most discerning collectors and high-performance drivers." },
              ].map((item, i) => (
                <div key={i} className="flex gap-8">
                  <div className="w-14 h-14 bg-black text-white flex items-center justify-center shrink-0 rounded-sm shadow-xl">
                    <item.icon size={28} />
                  </div>
                  <div>
                    <h4 className="font-black text-xl uppercase tracking-widest mb-2 text-black">{item.title}</h4>
                    <p className="text-black text-base font-black leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=1000&auto=format&fit=crop" className="w-full rounded-2xl shadow-2xl border-2 border-black/5" alt="Professional Workshop" />
            <div className="absolute -bottom-10 -left-10 bg-black text-white p-12 shadow-2xl rounded-sm">
              <div className="text-7xl font-black text-white font-heading mb-2">24k+</div>
              <div className="text-[11px] font-black uppercase tracking-[0.4em] opacity-70">Cars Serviced</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
