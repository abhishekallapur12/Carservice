
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { motion } from 'framer-motion';

const FluidBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#ffffff]">
      {/* Light Ambient Gradients */}
      <motion.div
        className="absolute top-[-20%] left-[-10%] w-[120vw] h-[120vw] bg-[#f8f8f8] rounded-full filter blur-[120px] opacity-60 will-change-transform"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.4, 0.6, 0.4],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div
        className="absolute bottom-[-10%] right-[-10%] w-[100vw] h-[100vw] bg-[#f0f0f0] rounded-full filter blur-[100px] opacity-50 will-change-transform"
        animate={{
          x: [0, -40, 0],
          y: [0, -40, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Subtle Light Beam */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-black/5 via-transparent to-black/5 opacity-20" />

      {/* Static Grain Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] mix-blend-multiply pointer-events-none" />
      
      {/* Radial Vignette */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-white/40 to-white pointer-events-none" />
    </div>
  );
};

export default FluidBackground;
