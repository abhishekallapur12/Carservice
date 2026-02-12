
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ServiceCard from '../components/ServiceCard';
import { PageType } from '../App';
import { X, CheckCircle2, Clock, ShieldCheck, ArrowRight, Activity } from 'lucide-react';

interface DetailedService {
  id: string;
  title: string;
  category: string;
  price: string;
  image: string;
  description: string;
  features: string[];
  process: { step: string; desc: string }[];
}

const ALL_SERVICES: DetailedService[] = [
  { 
    id: '1', 
    title: 'Periodic Maintenance', 
    category: 'maintenance', 
    price: '$99', 
    image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&q=80&w=1000', 
    description: 'Comprehensive oil change, filter replacements, and a 50-point safety health check by our master mechanics.',
    features: ['Mobil1™ Full Synthetic Oil', 'OEM Filter Replacements', '50-Point Computerized Scan', 'Brake Wear Analysis'],
    process: [
      { step: 'Ingress', desc: 'Digital vehicle scanning and baseline data capture.' },
      { step: 'Operation', desc: 'Execution of all fluid and filter protocols by master mechanics.' },
      { step: 'Validation', desc: 'Final multi-point safety verification and test drive.' }
    ]
  },
  { 
    id: '2', 
    title: 'Wheel Alignment', 
    category: 'specialized', 
    price: '$75', 
    image: 'https://media.istockphoto.com/id/1227609881/photo/wheel-alignment-equipment-on-a-car-wheel-in-a-repair-station.jpg?s=612x612&w=0&k=20&c=Vyi7sbyW2D4XtMkGjbssZBKYF645KiKPXbo_GUxXOAc=', 
    description: 'Laser-guided precision alignment by our specialized alignment clinic experts.',
    features: ['Laser Geometry Analysis', 'Steering Angle Sensor Reset', 'Suspension Integrity Check', 'Tire Wear Profiling'],
    process: [
      { step: 'Calibration', desc: 'Laser target mounting and digital baseline measurement.' },
      { step: 'Adjustment', desc: 'Precision correction of Camber, Caster, and Toe.' },
      { step: 'Certification', desc: 'Pre and Post alignment digital report generated.' }
    ]
  },
  { 
    id: '3', 
    title: 'Alloy Wheel Repair', 
    category: 'specialized', 
    price: '$120', 
    image: 'https://news.f1autocentres.co.uk/file/159?width=870&fill=1&format=webp', 
    description: 'Expert straightening and restoration of luxury alloy wheels using specialized machinery.',
    features: ['Hydraulic Straightening', 'CNC Lathe Refacing', 'Powder Coating Finish', 'Integrity Testing'],
    process: [
      { step: 'Diagnostic', desc: 'Run-out testing to detect internal structural bends.' },
      { step: 'Resurfacing', desc: 'Precision CNC machining to restore factory finish.' },
      { step: 'Finishing', desc: 'Multi-layer thermal coating for long-term protection.' }
    ]
  },
  { 
    id: '4', 
    title: 'Dent & Paint', 
    category: 'repairs', 
    price: '$150', 
    image: 'https://www.squaredealmotor.com/wp-content/uploads/2023/10/paint-less.jpg', 
    description: 'Factory-grade color matching and high-precision dent removal for a seamless body finish.',
    features: ['Laser Color Matching', 'PDR (Paintless Dent Removal)', 'Dust-Free Oven Baking', 'Ceramic Clear Coat'],
    process: [
      { step: 'Preparation', desc: 'Stripping and surface leveling to micron precision.' },
      { step: 'Application', desc: 'Multi-stage painting in a climate-controlled booth.' },
      { step: 'Curing', desc: 'Infrared baking for maximum coating hardness.' }
    ]
  },
  { 
    id: '5', 
    title: 'Ceramic Coating', 
    category: 'detailing', 
    price: '$499', 
    image: 'https://www.wrapclinic.in/wp-content/uploads/2023/06/car-ceramic-coating-in-newtown-kolkata-1024x768.jpg', 
    description: 'Advanced nano-coating providing extreme gloss, water repellency, and long-term protection.',
    features: ['Multi-Stage Paint Correction', '9H Nano-Glass Coating', 'Wheel & Glass Protection', '5-Year Warranty'],
    process: [
      { step: 'Correction', desc: 'Removal of all surface imperfections and swirls.' },
      { step: 'Bonding', desc: 'Chemical decontamination and primer application.' },
      { step: 'Layering', desc: 'Triple-layer nano-ceramic application with curing.' }
    ]
  },
  { 
    id: '6', 
    title: 'Car AC Service', 
    category: 'maintenance', 
    price: '$80', 
    image: 'https://redfox.ae/wp-content/uploads/2025/03/The-Ultimate-Guide-to-Car-AC-Repair_-Everything-You-Need-to-Know.webp', 
    description: 'Full AC diagnostic, gas recharge, and cabin filter cleaning for optimal cooling performance.',
    features: ['Gas Recharge (R134a/R1234yf)', 'Antimicrobial Cleaning', 'Evaporator Flushing', 'Cabin Filter Refresh'],
    process: [
      { step: 'Extraction', desc: 'Recovery and filtration of existing refrigerant.' },
      { step: 'Vacuum', desc: 'Moisture removal and leak testing of the circuit.' },
      { step: 'Recharge', desc: 'Precision filling of oil and gas to OEM specs.' }
    ]
  },
  { 
    id: '7', 
    title: 'Battery Replacement', 
    category: 'maintenance', 
    price: '$130', 
    image: 'https://media.istockphoto.com/id/1596813342/photo/a-car-mechanic-installs-a-battery-in-a-car-battery-replacement-and-repair.jpg?s=612x612&w=0&k=20&c=mbQDRelxYmTw1MAOFmONtlzqP154fS2n4hKfx1lEaPI=', 
    description: 'On-site battery testing and replacement with high-performance AGM or Lithium units.',
    features: ['Amaron/Exide OEM Batteries', 'Alternator Testing', 'Terminal Corrosion Cleaning', 'Warranty Management'],
    process: [
      { step: 'Diagnostics', desc: 'Battery health and cranking amp analysis.' },
      { step: 'Installation', desc: 'Safe extraction and terminal synchronization.' },
      { step: 'Configuration', desc: 'Battery registration in vehicle computer (BMS).' }
    ]
  },
  { 
    id: '8', 
    title: 'Engine Diagnostics', 
    category: 'maintenance', 
    price: '$60', 
    image: 'https://www.mannautoservices.co.uk/wp-content/uploads/2025/01/AdobeStock_46733723.jpg', 
    description: 'OBDII scanning and deep computer analysis to identify and clear all fault codes.',
    features: ['Full ECU Data Scanning', 'Sensor Health Checks', 'Fault Code Clearing', 'Real-time Telemetry'],
    process: [
      { step: 'Hookup', desc: 'Connection to high-speed diagnostic interface.' },
      { step: 'Analysis', desc: 'Full scan of all vehicle controller modules.' },
      { step: 'Reporting', desc: 'Generation of a detailed fault and health report.' }
    ]
  },
  { 
    id: '9', 
    title: 'Brake Service', 
    category: 'repairs', 
    price: '$110', 
    image: 'https://di-uploads-pod1.dealerinspire.com/mercedesbenzofcherryhill/uploads/2024/12/Cherry-Hill-MB-Brakes.jpg', 
    description: 'Brake pad replacement, rotor skimming, and fluid flushing for maximum stopping power.',
    features: ['Brembo/Akebono Pads', 'Brake Fluid Flush (DOT 4/5.1)', 'Rotor Truing', 'Caliper Servicing'],
    process: [
      { step: 'Inspection', desc: 'Digital measuring of pad thickness and rotor run-out.' },
      { step: 'Machining', desc: 'Precision skimming of rotors for smooth operation.' },
      { step: 'Assembly', desc: 'Installation with high-temp synthetic lubricants.' }
    ]
  },
  { 
    id: '10', 
    title: 'Doorstep Mechanic', 
    category: 'specialized', 
    price: '$50', 
    image: 'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&q=80&w=1000', 
    description: 'Convenient minor repairs and oil changes performed directly at your home or office.',
    features: ['Mobile Service Van', 'Same-Day Dispatch', 'Fully Licensed Techs', 'On-Site Diagnostics'],
    process: [
      { step: 'Arrival', desc: 'Mobile workshop arrives at your specified location.' },
      { step: 'Execution', desc: 'Service performed while you continue your day.' },
      { step: 'Handover', desc: 'Digital invoice and service log update.' }
    ]
  },
  { 
    id: '11', 
    title: 'Interior Cleaning', 
    category: 'detailing', 
    price: '$90', 
    image: 'https://trinitymotors.co.in/images/interior-cleaning.jpg', 
    description: 'Steam sterilization, leather conditioning, and deep upholstery shampoo for a new-car feel.',
    features: ['Bio-enzymatic Cleaning', 'Leather Nourishment', 'AC Vent Sanitization', 'Pet Hair Removal'],
    process: [
      { step: 'Extraction', desc: 'Deep vacuuming and debris removal from all crevices.' },
      { step: 'Shampoo', desc: 'Hot water extraction for fabric and carpets.' },
      { step: 'Protection', desc: 'UV shielding for plastic and leather surfaces.' }
    ]
  },
  { 
    id: '12', 
    title: 'Insurance Help', 
    category: 'repairs', 
    price: 'Free', 
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1000', 
    description: 'End-to-end management of insurance claims with direct settlement options for hassle-free repairs.',
    features: ['Claim Coordination', 'Digital Survey Support', 'Zero-Depreciation Help', 'Quick Approval Channel'],
    process: [
      { step: 'Intake', desc: 'Policy review and damage documentation.' },
      { step: 'Liaison', desc: 'Coordination with surveyor for immediate approval.' },
      { step: 'Settlement', desc: 'Cashless facility management and delivery.' }
    ]
  },
];

const ServicesPage: React.FC<{ onNavigate: (path: PageType) => void }> = ({ onNavigate }) => {
  const [selectedService, setSelectedService] = useState<DetailedService | null>(null);

  return (
    <div className="pt-48 pb-32 px-6 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-24 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-7xl md:text-[140px] font-black font-heading leading-[0.9] tracking-tighter mb-8 text-black"
          >
            THE <br />MENU
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-black text-2xl font-black leading-tight"
          >
            Select a service to view specialized details and our clinical process.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {ALL_SERVICES.map(service => (
            <ServiceCard 
              key={service.id}
              service={service as any} 
              onClick={() => setSelectedService(service)} 
            />
          ))}
        </div>
      </div>

      {/* SERVICE DETAIL OVERLAY */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-end justify-center p-0 md:p-10"
          >
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-black/40 backdrop-blur-md" 
              onClick={() => setSelectedService(null)}
            />

            {/* Content Panel */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 200 }}
              className="relative w-full max-w-6xl h-[90vh] md:h-[85vh] bg-white rounded-t-[40px] md:rounded-[40px] overflow-hidden shadow-[0_-20px_80px_rgba(0,0,0,0.3)] flex flex-col md:flex-row"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-8 right-8 z-30 w-12 h-12 bg-black text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-xl"
              >
                <X size={24} />
              </button>

              {/* Left: Cinematic Image */}
              <div className="w-full md:w-1/2 h-64 md:h-auto relative overflow-hidden">
                <img 
                  src={selectedService.image} 
                  alt={selectedService.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:hidden" />
                <div className="absolute bottom-6 left-8 md:hidden">
                  <span className="bg-white text-black px-4 py-1 rounded-full text-[10px] font-black tracking-widest uppercase">
                    {selectedService.category}
                  </span>
                </div>
              </div>

              {/* Right: Specialized Info */}
              <div className="flex-1 overflow-y-auto p-8 md:p-16 bg-white">
                <div className="hidden md:flex items-center gap-4 mb-8">
                  <span className="bg-black text-white px-5 py-2 rounded-full text-[10px] font-black tracking-[0.3em] uppercase">
                    {selectedService.category}
                  </span>
                  <div className="h-px flex-1 bg-black/10" />
                </div>

                <h2 className="text-4xl md:text-6xl font-black font-heading text-black leading-none tracking-tighter mb-8 uppercase">
                  {selectedService.title}
                </h2>

                <p className="text-xl text-black font-bold leading-relaxed mb-12">
                  {selectedService.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                  {/* Features List */}
                  <div>
                    <h4 className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.3em] text-black/40 mb-6">
                      <ShieldCheck size={16} /> Key Features
                    </h4>
                    <ul className="space-y-4">
                      {selectedService.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm font-black text-black">
                          <CheckCircle2 size={16} className="text-black" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Pricing Info */}
                  <div className="p-8 bg-zinc-50 border border-black/5 rounded-3xl">
                    <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-black/40 mb-4">Starting Price</h4>
                    <div className="text-5xl font-black text-black mb-2">{selectedService.price}</div>
                    <p className="text-[10px] font-bold text-black/40 uppercase tracking-widest">Includes base service and standard parts</p>
                  </div>
                </div>

                {/* Process Steps */}
                <div className="mb-16">
                  <h4 className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.3em] text-black/40 mb-8">
                    <Activity size={16} /> The Clinic Process
                  </h4>
                  <div className="space-y-8">
                    {selectedService.process.map((p, i) => (
                      <div key={i} className="flex gap-6 relative">
                        {i < selectedService.process.length - 1 && (
                          <div className="absolute top-10 left-[19px] bottom-0 w-px bg-black/10" />
                        )}
                        <div className="w-10 h-10 bg-black text-white flex items-center justify-center rounded-full text-xs font-black shrink-0 shadow-lg">
                          0{i + 1}
                        </div>
                        <div>
                          <h5 className="font-black uppercase tracking-widest text-sm text-black mb-1">{p.step}</h5>
                          <p className="text-sm font-bold text-black/60">{p.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Final Action */}
                <button 
                  onClick={() => onNavigate('contact')}
                  className="w-full py-6 bg-black text-white text-sm font-black uppercase tracking-[0.4em] rounded-full hover:bg-zinc-800 transition-all flex items-center justify-center gap-4 group"
                >
                  Book this Service <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ServicesPage;
