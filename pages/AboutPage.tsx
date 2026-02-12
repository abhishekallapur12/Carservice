
import React from 'react';
import { ShieldCheck, Award, Zap, Heart } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="pt-48 pb-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32">
          <div>
            <h1 className="text-7xl md:text-9xl font-black font-heading mb-10 leading-none text-black tracking-tighter">HERITAGE <br />& HYBRID.</h1>
            <p className="text-2xl text-black font-black mb-8 leading-tight">Founded in 2005, AutoCare Premium was born from a simple obsession: treating performance vehicles with the reverence they deserve through expert specialized teams.</p>
            <p className="text-black font-black mb-10 text-lg leading-relaxed">Our garage in the heart of the city combines old-school mechanical intuition with the world's most advanced digital diagnostic suites, all operated by our passionate master mechanics.</p>
            <div className="grid grid-cols-2 gap-12">
              <div>
                <div className="text-5xl font-black font-heading mb-3 text-black">20+</div>
                <div className="text-[11px] font-black uppercase tracking-widest text-black">Years Expertise</div>
              </div>
              <div>
                <div className="text-5xl font-black font-heading mb-3 text-black">100%</div>
                <div className="text-[11px] font-black uppercase tracking-widest text-black">OEM Standards</div>
              </div>
            </div>
          </div>
          <div className="relative group">
            <img src="https://images.stockcake.com/public/d/f/3/df3ece12-14bd-48ff-81b6-b7db92d73fe8_large/ultimate-garage-setup-stockcake.jpg" className="rounded-[40px] border-4 border-black shadow-3xl transition-transform duration-700 group-hover:scale-[1.02]" alt="About Workshop" />
            <div className="absolute inset-0 rounded-[40px] bg-black/5 pointer-events-none" />
          </div>
        </section>

        <section className="bg-zinc-50 text-black p-12 md:p-32 mb-32 rounded-[60px] border-2 border-black/10 shadow-inner">
          <div className="text-center max-w-4xl mx-auto mb-24">
            <h2 className="text-5xl md:text-7xl font-black font-heading mb-8 text-black">OUR MISSION</h2>
            <p className="text-black text-2xl font-black leading-relaxed">To eliminate the compromise between high-tech efficiency and boutique personalization in the automotive service industry with our specialized expert teams.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
            {[
              { icon: ShieldCheck, title: "Integrity", desc: "No hidden costs, no unnecessary upsells. Pure honesty." },
              { icon: Award, title: "Precision", desc: "Micron-level accuracy in all alignment and repair tasks." },
              { icon: Zap, title: "Agility", desc: "Fast turnarounds for daily performance drivers." },
              { icon: Heart, title: "Passion", desc: "We love your car as much as you do. Every detail matters." },
            ].map((item, i) => (
              <div key={i} className="text-center group">
                <div className="w-20 h-20 bg-black text-white flex items-center justify-center mx-auto mb-10 rounded-[28px] shadow-2xl transition-transform group-hover:rotate-12 group-hover:scale-110"><item.icon size={36}/></div>
                <h4 className="font-black text-xl uppercase tracking-[0.2em] mb-4 text-black">{item.title}</h4>
                <p className="text-sm text-black font-black leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
