
import React from 'react';
import { motion } from 'framer-motion';

const GALLERY_IMAGES = [
  { url: "https://www.mannautoservices.co.uk/wp-content/uploads/2025/01/AdobeStock_46733723.jpg", title: "Engine Diagnostics" },
  { url: "https://img1.wsimg.com/isteam/ip/eee633e8-fc80-492c-a87d-90d599f6319c/WALL%20OF%20WHEELS.webp/:/rs=w:365,cg:true,m", title: "Wheel Clinic" },
  { url: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?q=80&w=1000&auto=format&fit=crop", title: "Paint Finishing" },
  { url: "https://www.wrapclinic.in/wp-content/uploads/2023/06/car-ceramic-coating-in-newtown-kolkata-1024x768.jpg", title: "Ceramic Coating" },
  { url: "https://mechanicsuperstore.com/cdn/shop/articles/mechanicsteam_32602138-0563-48e4-bcf3-e7b0341cd56d.jpg?crop=center&height=1200&v=1768934433&width=1200", title: "Team Preparation" },
  { url: "https://trinitymotors.co.in/images/interior-cleaning.jpg", title: "Interior Detailing" },
];

const GalleryPage: React.FC = () => {
  return (
    <div className="pt-48 pb-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20">
          <h1 className="text-7xl md:text-[140px] font-black font-heading mb-8 text-black leading-tight tracking-tighter">THE <br />VISUALS</h1>
          <p className="max-w-2xl text-black text-xl font-black">Step inside the workshop where automotive perfection happens every day with our expert teams.</p>
        </header>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((img, i) => (
            <motion.div 
              key={i} 
              className={`relative overflow-hidden group aspect-square shadow-2xl rounded-3xl border-2 border-black/5 ${i === 1 ? 'md:col-span-2 md:aspect-video' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <img 
                src={img.url} 
                className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" 
                alt={img.title}
              />
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-10">
                <h3 className="text-3xl font-black font-heading uppercase text-white mb-2">{img.title}</h3>
                <p className="text-[11px] font-black uppercase tracking-[0.4em] text-white/80">Workshop 01 / Sector B / Expert Teams</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Placeholder */}
        <section className="mt-32">
          <div className="relative aspect-video bg-zinc-100 border-4 border-black rounded-[40px] flex items-center justify-center overflow-hidden shadow-2xl">
            <img 
              src="https://dm0qx8t0i9gc9.cloudfront.net/watermarks/video/49_20HQOeijh9fog1/kiev-ukraine-may-31-2011-mechanic-at-auto-service-repair-of-motor-vehicles-in-kiev-ukraine-may-31-2011_edifm_zfg__59b592cafc492a9f6c1326ccc5f0ca9d__P360.mp4" 
              className="absolute inset-0 w-full h-full object-cover opacity-80" 
              alt="Video Preview"
            />
            <div className="relative z-10 text-center">
              <div className="w-24 h-24 bg-white text-black flex items-center justify-center rounded-full mx-auto mb-8 hover:scale-110 transition-transform cursor-pointer shadow-3xl border-4 border-black">
                <div className="border-t-[12px] border-t-transparent border-l-[18px] border-l-black border-b-[12px] border-b-transparent ml-2" />
              </div>
              <h2 className="text-4xl font-black font-heading uppercase text-white drop-shadow-2xl">Expert Teams at Work</h2>
              <p className="text-white uppercase tracking-[0.5em] text-xs font-black mt-4 drop-shadow-xl">Watch our restoration process</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default GalleryPage;
