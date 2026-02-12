
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { motion } from 'framer-motion';
import { Service } from '../types';
import { ArrowUpRight } from 'lucide-react';

interface ServiceCardProps {
  service: Service;
  onClick: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onClick }) => {
  return (
    <motion.div
      className="group relative h-[560px] w-full overflow-hidden border-2 border-black/10 bg-white cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-700 rounded-[32px]"
      initial="rest"
      whileHover="hover"
      animate="rest"
      onClick={onClick}
    >
      {/* Premium Image Layer - Vibrant & Sharp */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.img 
          src={service.image} 
          alt={service.title} 
          className="h-full w-full object-cover transition-all duration-1000 ease-out"
          variants={{
            rest: { 
              scale: 1, 
              opacity: 1
            },
            hover: { 
              scale: 1.05, 
              opacity: 1
            }
          }}
        />
        {/* Extremely subtle darkening for top badge contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-transparent" />
      </div>

      {/* Category Badge */}
      <div className="absolute top-8 left-8 z-20">
        <div className="bg-black text-white px-5 py-2 text-[11px] font-black tracking-[0.3em] uppercase rounded-full shadow-xl">
          {service.category}
        </div>
      </div>

      {/* Interactive Action Icon */}
      <div className="absolute top-8 right-8 z-20">
        <motion.div
          variants={{
            rest: { opacity: 0, scale: 0.5, rotate: -90 },
            hover: { opacity: 1, scale: 1, rotate: 0 }
          }}
          transition={{ duration: 0.5, ease: "backOut" }}
          className="w-14 h-14 bg-black text-white flex items-center justify-center rounded-full shadow-2xl border-2 border-white/20"
        >
          <ArrowUpRight className="w-6 h-6" />
        </motion.div>
      </div>

      {/* Floating Content Panel - High Visibility Black Text on Solid-feeling white */}
      <div className="absolute inset-x-6 bottom-6 z-10">
        <motion.div 
          variants={{
            rest: { y: 15 },
            hover: { y: 0 }
          }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white/95 backdrop-blur-3xl border border-black/20 p-8 rounded-[28px] shadow-[0_25px_60px_rgba(0,0,0,0.15)]"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[3px] bg-black" />
            <span className="text-[12px] font-black tracking-[0.25em] uppercase text-black">Starts at {service.price}</span>
          </div>
          
          <h3 className="text-3xl font-black mb-3 text-black font-heading leading-none tracking-tighter">
            {service.title}
          </h3>
          
          <div className="overflow-hidden">
            <motion.p 
              variants={{
                rest: { height: 0, opacity: 0, marginBottom: 0 },
                hover: { height: 'auto', opacity: 1, marginBottom: 24 }
              }}
              className="text-sm text-black font-bold leading-relaxed"
            >
              {service.description}
            </motion.p>
          </div>
          
          <button className="w-full py-5 bg-black text-white text-[11px] font-black tracking-[0.5em] uppercase hover:bg-zinc-800 transition-all duration-300 rounded-full shadow-lg active:scale-95">
            Book Appointment
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
