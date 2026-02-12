
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Info, CheckCircle2, Sliders } from 'lucide-react';

const WheelRepairPage: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPos(Number(e.target.value));
  };

  return (
    <div className="pt-48 pb-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 text-center">
          <h1 className="text-6xl md:text-9xl font-black font-heading mb-8 text-black leading-tight">THE ALIGNMENT <br />CLINIC</h1>
          <p className="max-w-2xl mx-auto text-black text-xl font-bold">Restoring geometry and structural integrity to your high-performance wheels with our expert specialized teams.</p>
        </header>

        {/* Comparison Slider */}
        <section className="mb-32">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black font-heading uppercase tracking-widest text-black">Alloy Restoration</h2>
            <p className="text-sm text-black font-black mt-2 uppercase tracking-widest">Drag to see before vs after</p>
          </div>
          <div className="relative aspect-video max-w-5xl mx-auto overflow-hidden border-4 border-black rounded-2xl cursor-col-resize shadow-2xl">
            {/* After Image */}
            <img 
              src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2000&auto=format&fit=crop" 
              className="absolute inset-0 w-full h-full object-cover" 
              alt="After repair"
            />
            {/* Before Image Overlay */}
            <div 
              className="absolute inset-0 w-full h-full overflow-hidden" 
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img 
                src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=2000&auto=format&fit=crop" 
                className="w-full h-full object-cover brightness-75" 
                alt="Before repair"
              />
            </div>
            {/* Slider Line */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-white z-10 shadow-2xl" 
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-black text-white flex items-center justify-center rounded-full shadow-xl border-2 border-white">
                <Sliders size={20} />
              </div>
            </div>
            {/* Invisible Input */}
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={sliderPos} 
              onChange={handleSliderChange}
              className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-col-resize"
            />
          </div>
        </section>

        {/* Explanation Section */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-32">
          {[
            { title: "Camber", desc: "The vertical tilt of the wheel. Too much 'negative' camber wears the inner tread fast." },
            { title: "Caster", desc: "The angle of the steering axis. Crucial for high-speed stability and wheel return." },
            { title: "Toe", desc: "The angle at which tires turn in or out. Major factor in tire longevity and turn-in response." },
          ].map((item, i) => (
            <div key={i} className="p-10 border-2 border-black/10 bg-zinc-50 rounded-2xl shadow-sm">
              <div className="text-5xl font-black font-heading mb-6 text-black/20">0{i+1}</div>
              <h3 className="text-2xl font-black uppercase mb-4 flex items-center gap-3 text-black">
                {item.title} <Info size={20} className="text-black" />
              </h3>
              <p className="text-black text-lg font-bold leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </section>

        {/* Machine Showcase */}
        <section className="bg-black text-white p-12 md:p-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center rounded-3xl shadow-2xl">
          <div>
            <h2 className="text-5xl md:text-7xl font-black text-white font-heading leading-tight mb-10">LASER-GUIDED <br />ACCURACY</h2>
            <p className="text-white text-xl mb-10 font-bold opacity-90 leading-relaxed">We use the industry-leading  alignment systems. Our specialized expert teams capture measurements in under 90 seconds with micron-level precision.</p>
            <ul className="space-y-6">
              <li className="flex items-center gap-4 font-black uppercase tracking-[0.2em] text-sm text-white"><CheckCircle2 className="text-white" size={20}/> Real-time structural monitoring</li>
              <li className="flex items-center gap-4 font-black uppercase tracking-[0.2em] text-sm text-white"><CheckCircle2 className="text-white" size={20}/> Digital printout reports</li>
              <li className="flex items-center gap-4 font-black uppercase tracking-[0.2em] text-sm text-white"><CheckCircle2 className="text-white" size={20}/> OEM Spec database access</li>
            </ul>
          </div>
          <img src="https://www.capricorn.coop/-/media/project/csl/capricorn/articles/hero-images/tatbiz-workshop-design-caphubhero.jpg?h=650&iar=0&w=1560&hash=A837705AEDDDD16A83802C686C2B806C" className="rounded-2xl shadow-2xl border-4 border-white/10" alt="Specialized Technician Alignment" />
        </section>
      </div>
    </div>
  );
};

export default WheelRepairPage;
