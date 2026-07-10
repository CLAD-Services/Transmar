import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import logoImg from './assets/logo.webp';
import {
  Map, ShieldCheck, X, ChevronRight, MapPin, Mail, CheckCircle, Send, Plus, 
  Shield, Anchor, ChevronDown, PackageCheck, Play, Menu, Trash2, Image as ImageIcon
} from 'lucide-react';

// --- TYPES & INTERFACES ---
type TabType = 'inicio' | 'flota' | 'rutas' | 'faq' | 'contacto';

interface Vehicle {
  id: number;
  type: string;
  plate: string;
  capacity: number;
  image: string;
  status: 'En Ruta' | 'Terminal Callao' | 'Mantenimiento';
}

interface Route {
  id: number;
  name: string;
  destinations: string;
  security: string[];
  transitTime: string;
}

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

// --- LOCAL DATA SEED ---
const heroImages = [
  'https://images.unsplash.com/photo-1616432043562-3671ea2e5242?q=80',
];

const defaultFleet: Vehicle[] = [
  { id: 1, type: 'Tractocamión (Volvo FH)', plate: 'T3X-992', capacity: 35, image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80', status: 'En Ruta' },
  { id: 2, type: 'Cama Baja', plate: 'C1A-445', capacity: 60, image: 'https://images.unsplash.com/photo-1591768793355-74d04bb6608f?auto=format&fit=crop&w=800&q=80', status: 'Terminal Callao' },
  { id: 3, type: 'Furgón Hermético', plate: 'F8K-210', capacity: 20, image: 'https://images.unsplash.com/photo-1586864387789-628af9feed72?auto=format&fit=crop&w=800&q=80', status: 'Terminal Callao' }
];

const nationalRoutes: Route[] = [
  { id: 1, name: 'Ruta Norte', destinations: 'Callao -> Trujillo -> Chiclayo -> Piura', security: ['GPS 24/7', 'Escolta Armada', 'Checkpoints Autorizados'], transitTime: '24 - 48 Horas' },
  { id: 2, name: 'Ruta Sur', destinations: 'Callao -> Ica -> Arequipa -> Tacna', security: ['Monitoreo Satelital Dual', 'Paradas Estratégicas'], transitTime: '36 - 60 Horas' },
  { id: 3, name: 'Corredor Centro / Minero', destinations: 'Callao -> La Oroya -> Huancayo -> Cerro de Pasco', security: ['Pilotos Homologados Altura', 'Telemetría Avanzada', 'Soporte Mecánico en Ruta'], transitTime: '12 - 24 Horas' }
];

const faqData: FAQ[] = [
  { id: 1, question: '¿Cuentan con póliza de seguro de carga TREC?', answer: 'Sí. Todas nuestras operaciones están respaldadas por pólizas TREC con cobertura integral contra siniestros, robos y daños a terceros.' },
  { id: 2, question: '¿Todas sus unidades tienen monitoreo GPS en tiempo real?', answer: 'Absolutamente. Contamos con un Centro de Control de Operaciones (CCO) operativo 24/7 con telemetría satelital dual.' },
  { id: 3, question: '¿Cómo gestionan las citas de ingreso en las terminales del Callao?', answer: 'Poseemos integración directa (EDI) con los sistemas de DP World y APM Terminals para pre-gestionar citas y evitar demoras.' },
  { id: 4, question: '¿Qué certificaciones de seguridad física manejan?', answer: 'Estamos certificados bajo la norma BASC y OEA, garantizando que su carga está blindada contra contaminación o riesgos ilícitos.' }
];

const tabVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  exit: { opacity: 0, y: -15, transition: { duration: 0.2, ease: 'easeIn' } }
};

// --- COMPONENTS ---

function CladServicesCard() {
  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.5, duration: 0.6, type: "spring", bounce: 0.4 }}
      className="fixed bottom-[80px] md:bottom-6 left-4 md:left-6 z-[60] bg-chassis rounded-xl p-3 shadow-2xl flex items-center justify-between gap-3 border border-white/10 w-[calc(100vw-2rem)] md:w-auto md:min-w-[340px]"
    >
      <div className="flex items-center gap-3 flex-1">
        <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
          <Play className="w-4 h-4 text-white fill-white ml-0.5" />
        </div>
        <div className="flex flex-col">
          <span className="text-white font-body font-bold text-xs md:text-sm leading-snug">
            Previsualización en Vivo
          </span>
          <span className="text-white/50 text-[9px] md:text-[10px] uppercase font-bold tracking-widest">
            CLAD Services Demo
          </span>
        </div>
      </div>
      <a 
        href="https://wa.me/51925928592?text=Hola%20quiero%20cotizar%20la%20pagina%20Transmar%20Logistics" 
        target="_blank"
        rel="noopener noreferrer"
        className="bg-white text-marine px-4 py-2 rounded-xl text-xs font-bold hover:bg-gray-200 transition-all shrink-0 font-body shadow-sm hover:scale-105 active:scale-95 text-center block"
      >
        Contratar
      </a>
    </motion.div>
  );
}

function HeroSection({ setTab }: { setTab: (tab: TabType) => void }) {
  return (
    <motion.section variants={tabVariants} initial="hidden" animate="visible" exit="exit" className="relative min-h-[calc(100vh-80px)] mt-[80px] flex flex-col lg:flex-row bg-marine overflow-hidden">
      <div className="absolute inset-0 bg-grid-industrial opacity-20 pointer-events-none" />
      
      <div className="w-full lg:w-[55%] relative z-10 flex flex-col justify-center px-6 md:px-16 py-12 lg:py-20 border-r-2 border-white/10">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3 mb-6">
          <div className="w-12 h-[2px] bg-signal" />
          <span className="text-signal font-body text-xs font-bold tracking-widest uppercase">Base Operativa Callao, Perú</span>
        </motion.div>
        
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-none mb-8 uppercase">
          Infraestructura <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-signal to-cargo">Logística</span> <br/>
          a Escala Nacional.
        </motion.h1>
        
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-white/70 font-body text-base md:text-lg max-w-lg mb-10 leading-relaxed">
          Conectando el Callao con todo el Perú. Capacidad operativa pesada, trazabilidad satelital y precisión aduanera para contratos corporativos B2B.
        </motion.p>
        
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex flex-col sm:flex-row gap-4">
          <button onClick={() => setTab('flota')} className="btn-industrial flex items-center justify-center gap-3 w-full sm:w-auto">
            Auditar Flota <ChevronRight className="w-5 h-5" />
          </button>
          <button onClick={() => setTab('contacto')} className="px-6 py-[0.875rem] font-body font-bold text-white uppercase tracking-wider text-sm border-2 border-white/20 hover:border-signal hover:text-signal transition-colors w-full sm:w-auto text-center">
            Cotizar Carga
          </button>
        </motion.div>
      </div>

      <div className="w-full lg:w-[45%] relative h-[40vh] sm:h-[50vh] lg:h-auto">
        <img src={heroImages[0]} alt="Terminal Portuario" className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-luminosity" />
        <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-marine via-marine/50 to-transparent" />
        
        <motion.div initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="absolute top-6 right-6 md:top-12 md:right-12 bg-chassis border-2 border-signal p-4 md:p-6 brutalist-card max-w-[280px] md:max-w-none">
          <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4 border-b border-white/10 pb-3 md:pb-4">
            <Anchor className="w-6 h-6 md:w-8 md:h-8 text-signal" />
            <div>
              <div className="text-white font-display font-bold text-sm md:text-xl leading-tight">Integración APM / DP World</div>
              <div className="text-white/50 text-[10px] md:text-xs font-body tracking-wider uppercase mt-1">Operaciones Portuarias</div>
            </div>
          </div>
          <div className="text-xl md:text-3xl font-display font-bold text-white flex items-center gap-2">
            <span className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-green-500 animate-pulse" /> Activo 24/7
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}

function FlotaSection({ fleet }: { fleet: Vehicle[] }) {
  return (
    <motion.section variants={tabVariants} initial="hidden" animate="visible" exit="exit" className="pt-[120px] pb-32 bg-light min-h-screen relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 border-b-2 border-chassis/10 pb-8">
          <div>
            <div className="text-cargo font-body text-xs md:text-sm font-bold tracking-widest uppercase mb-2">Activos de Capital</div>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-marine uppercase">Maquinaria y <br/>Flota Pesada</h2>
          </div>
          <div className="text-marine/60 font-body text-sm max-w-sm">
            Unidades homologadas con mantenimiento preventivo al día, preparadas para los terrenos más exigentes del país.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {fleet.map((vehicle) => (
              <motion.div layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} key={vehicle.id} className="bg-white border-2 border-marine flex flex-col group overflow-hidden brutalist-card hover:shadow-[8px_8px_0_0_#FACC15]">
                <div className="h-48 md:h-56 relative overflow-hidden bg-marine">
                  <img src={vehicle.image} alt={vehicle.type} className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500 mix-blend-luminosity group-hover:mix-blend-normal" />
                  <div className="absolute top-4 right-4 bg-signal text-marine font-display font-bold text-[10px] md:text-xs uppercase px-3 py-1 shadow-sm">
                    {vehicle.status}
                  </div>
                </div>
                <div className="p-5 md:p-6 flex-1 flex flex-col">
                  <div className="text-marine/50 font-body text-[10px] md:text-xs font-bold uppercase tracking-widest mb-1">Cód. {vehicle.plate}</div>
                  <h3 className="font-display text-xl md:text-2xl font-bold text-marine mb-4">{vehicle.type}</h3>
                  <div className="mt-auto pt-4 border-t-2 border-marine/10 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-marine font-body font-bold text-sm md:text-base">
                      <PackageCheck className="w-4 h-4 md:w-5 md:h-5 text-cargo" /> {vehicle.capacity} Toneladas
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {fleet.length === 0 && (
            <div className="col-span-full py-12 text-center text-marine/50 font-body border-2 border-dashed border-marine/20">
              No hay unidades registradas en la flota actualmente.
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}

function RutasSection() {
  return (
    <motion.section variants={tabVariants} initial="hidden" animate="visible" exit="exit" className="pt-[120px] pb-32 bg-marine min-h-screen relative">
      <div className="absolute inset-0 bg-grid-industrial opacity-10 pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-12">
          <div className="text-signal font-body text-xs md:text-sm font-bold tracking-widest uppercase mb-2">Cobertura Nacional</div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white uppercase">Red de<br/>Operaciones</h2>
        </div>

        <div className="bg-chassis border-2 border-white/20 overflow-x-auto custom-scrollbar">
          <table className="w-full text-left font-body min-w-[800px]">
            <thead>
              <tr className="bg-marine/50 text-white/50 text-xs uppercase tracking-widest border-b-2 border-white/10">
                <th className="p-5 md:p-6 font-bold">Ruta Principal</th>
                <th className="p-5 md:p-6 font-bold">Corredor Logístico</th>
                <th className="p-5 md:p-6 font-bold">Protocolos de Seguridad</th>
                <th className="p-5 md:p-6 font-bold">T.T. Estimado</th>
              </tr>
            </thead>
            <tbody>
              {nationalRoutes.map((route) => (
                <tr key={route.id} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                  <td className="p-5 md:p-6">
                    <div className="font-display font-bold text-white text-lg md:text-xl flex items-center gap-3">
                      <Map className="w-4 h-4 md:w-5 md:h-5 text-signal shrink-0" /> {route.name}
                    </div>
                  </td>
                  <td className="p-5 md:p-6 text-white/80 text-sm">
                    {route.destinations}
                  </td>
                  <td className="p-5 md:p-6">
                    <div className="flex flex-wrap gap-2">
                      {route.security.map((sec, i) => (
                        <span key={i} className="text-[9px] md:text-[10px] uppercase font-bold tracking-wider bg-marine border border-white/10 text-signal px-2 py-1 rounded-sm flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3 shrink-0" /> {sec}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-5 md:p-6 text-white font-bold font-display text-base md:text-lg">
                    {route.transitTime}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.section>
  );
}

function FaqSection() {
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <motion.section variants={tabVariants} initial="hidden" animate="visible" exit="exit" className="pt-[120px] pb-32 bg-light min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12">
          <Shield className="w-10 h-10 md:w-12 md:h-12 text-cargo mx-auto mb-4 md:mb-6" />
          <h2 className="font-display text-3xl md:text-5xl font-bold text-marine uppercase mb-4">Auditoría y <br/>Cumplimiento</h2>
          <p className="text-marine/60 font-body text-sm md:text-base">Resolución técnica para requerimientos de procurement B2B.</p>
        </div>

        <div className="space-y-4">
          {faqData.map((faq) => (
            <motion.div key={faq.id} className="border-2 border-marine bg-white brutalist-card">
              <button onClick={() => setOpenId(openId === faq.id ? null : faq.id)} className="w-full flex justify-between items-center p-5 md:p-6 text-left focus:outline-none gap-4">
                <span className="font-display font-bold text-marine text-base md:text-lg">{faq.question}</span>
                <div className={`w-8 h-8 rounded-full border-2 border-marine flex items-center justify-center shrink-0 transition-transform ${openId === faq.id ? 'rotate-180 bg-signal' : 'bg-transparent'}`}>
                  <ChevronDown className="w-4 h-4 text-marine" />
                </div>
              </button>
              <AnimatePresence>
                {openId === faq.id && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <div className="p-5 md:p-6 pt-0 text-marine/70 font-body text-sm md:text-base leading-relaxed border-t border-marine/10 mt-2">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function ContactoSection() {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 5000);
  };

  return (
    <motion.section variants={tabVariants} initial="hidden" animate="visible" exit="exit" className="pt-[120px] pb-32 bg-marine min-h-screen flex items-center">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        
        <div>
          <div className="text-signal font-body text-xs md:text-sm font-bold tracking-widest uppercase mb-2">Canal Corporativo</div>
          <h2 className="font-display text-3xl md:text-6xl font-bold text-white uppercase mb-6">Solicitud de <br/>Cotización</h2>
          <p className="text-white/60 font-body mb-10 text-sm md:text-lg border-l-2 border-signal pl-4">
            Gestione contratos de distribución masiva y asignación de flota exclusiva. Evaluamos licitaciones en menos de 24 horas.
          </p>
          
          <div className="space-y-6 md:space-y-8">
            <div className="flex gap-4 md:gap-6 items-center">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-chassis border border-white/20 flex items-center justify-center text-signal shrink-0">
                <MapPin className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div>
                <div className="text-white font-display font-bold text-base md:text-lg mb-1">Terminal Operativo</div>
                <div className="text-white/50 font-body text-xs md:text-sm">Av. Argentina 4500, Callao - Perú</div>
              </div>
            </div>
            <div className="flex gap-4 md:gap-6 items-center">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-chassis border border-white/20 flex items-center justify-center text-signal shrink-0">
                <Mail className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div>
                <div className="text-white font-display font-bold text-base md:text-lg mb-1">Rutas & Tarifas</div>
                <a href="mailto:operaciones@transmar.pe" className="text-white/50 font-body text-xs md:text-sm hover:text-signal transition-colors block break-all">operaciones@transmar.pe</a>
                <a href="mailto:cotizaciones@transmar.pe" className="text-white/50 font-body text-xs md:text-sm hover:text-signal transition-colors block break-all mt-1">cotizaciones@transmar.pe</a>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-chassis border-2 border-white/10 p-6 md:p-10 relative">
          <AnimatePresence>
            {showSuccess && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-marine z-20 flex flex-col items-center justify-center p-6 text-center border-2 border-signal">
                <CheckCircle className="w-12 h-12 md:w-16 md:h-16 text-signal mb-4 md:mb-6" />
                <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-4 uppercase">¡Solicitud Recibida!</h3>
                <p className="font-body text-white/70 text-xs md:text-sm">Los datos se han guardado temporalmente en la sesión de prueba y simulado hacia el sistema.</p>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6 relative z-10">
            <div className="space-y-2">
              <label className="text-[10px] font-bold font-body uppercase tracking-widest text-white/50">Razón Social / Empresa</label>
              <input required type="text" className="w-full bg-marine border border-white/10 p-3 md:p-4 text-white font-body text-sm focus:border-signal outline-none transition-colors" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold font-body uppercase tracking-widest text-white/50">Email Corporativo</label>
                <input required type="email" className="w-full bg-marine border border-white/10 p-3 md:p-4 text-white font-body text-sm focus:border-signal outline-none transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold font-body uppercase tracking-widest text-white/50">Teléfono</label>
                <input required type="tel" className="w-full bg-marine border border-white/10 p-3 md:p-4 text-white font-body text-sm focus:border-signal outline-none transition-colors" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold font-body uppercase tracking-widest text-white/50">Detalle de Carga / Requerimiento</label>
              <textarea required rows={4} className="w-full bg-marine border border-white/10 p-3 md:p-4 text-white font-body text-sm focus:border-signal outline-none resize-none transition-colors" placeholder="Ej: 5 contenedores semanales, Ruta Sur..." />
            </div>
            <button type="submit" className="w-full btn-industrial flex justify-center items-center gap-2 md:gap-3 py-3 md:py-4 text-xs md:text-base">
              Transmitir Datos <Send className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </form>
        </div>
      </div>
    </motion.section>
  );
}

// --- CMS PANEL WITH DELETE & IMAGE UPLOAD CAPABILITY ---
interface AdminProps {
  isOpen: boolean;
  onClose: () => void;
  onAddVehicle: (v: Omit<Vehicle, 'id' | 'status'>) => void;
  fleet: Vehicle[];
  onDeleteVehicle: (id: number) => void;
}

function AdminPanel({ isOpen, onClose, onAddVehicle, fleet, onDeleteVehicle }: AdminProps) {
  const [tab, setTab] = useState<'add' | 'manage'>('add');
  const [formData, setFormData] = useState({ type: 'Tractocamión (Volvo FH)', plate: '', capacity: '' });
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(!formData.plate || !formData.capacity) return;
    
    onAddVehicle({
      type: formData.type,
      plate: formData.plate.toUpperCase(),
      capacity: parseInt(formData.capacity, 10),
      image: imagePreview || 'https://images.unsplash.com/photo-1591768575198-88dac53fbd0a?auto=format&fit=crop&w=800&q=80'
    });
    
    // Reset form states
    setFormData({ type: 'Tractocamión (Volvo FH)', plate: '', capacity: '' });
    setImagePreview(null);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 bg-marine/80 backdrop-blur-sm z-[80]" />
          <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} className="fixed inset-y-0 right-0 w-full md:w-[450px] bg-marine border-l-4 border-signal z-[90] shadow-2xl p-6 md:p-8 flex flex-col text-white">
            
            <div className="flex justify-between items-center mb-6 md:mb-8 border-b border-white/10 pb-4 md:pb-6 shrink-0">
              <div>
                <h3 className="font-display font-bold text-xl md:text-2xl text-white uppercase tracking-wider">CMS Local</h3>
                <div className="text-signal text-[10px] md:text-xs font-body tracking-widest uppercase mt-1">Entorno Volátil</div>
              </div>
              <button onClick={onClose} className="text-white/50 hover:text-signal transition-colors p-2"><X className="w-5 h-5 md:w-6 md:h-6"/></button>
            </div>

            <div className="flex gap-2 mb-6 shrink-0 bg-chassis p-1 rounded-sm">
              <button onClick={() => setTab('add')} className={`flex-1 py-2.5 font-body text-[10px] uppercase font-bold tracking-widest transition-colors rounded-sm ${tab === 'add' ? 'bg-signal text-marine' : 'bg-transparent text-white/50 hover:text-white'}`}>Registrar</button>
              <button onClick={() => setTab('manage')} className={`flex-1 py-2.5 font-body text-[10px] uppercase font-bold tracking-widest transition-colors rounded-sm ${tab === 'manage' ? 'bg-signal text-marine' : 'bg-transparent text-white/50 hover:text-white'}`}>Gestionar Flota</button>
            </div>

            {tab === 'add' ? (
              <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                
                <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
                  {/* Image Upload Input */}
                  <div>
                    <label className="text-[10px] font-bold font-body uppercase tracking-widest text-white/50 block mb-2">Fotografía de la Unidad</label>
                    <div className="w-full h-32 md:h-40 bg-chassis border-2 border-dashed border-white/20 hover:border-signal transition-colors relative flex flex-col items-center justify-center cursor-pointer overflow-hidden rounded-sm group">
                      <input type="file" accept="image/*" onChange={handleImageChange} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                      {imagePreview ? (
                        <>
                          <img src={imagePreview} alt="Preview" className="w-full h-full object-cover opacity-80 mix-blend-luminosity group-hover:mix-blend-normal transition-all" />
                          <div className="absolute inset-0 bg-marine/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-white">Cambiar Imagen</span>
                          </div>
                        </>
                      ) : (
                        <div className="text-center group-hover:scale-105 transition-transform">
                          <ImageIcon className="w-6 h-6 md:w-8 md:h-8 text-white/30 mx-auto mb-2 group-hover:text-signal transition-colors" />
                          <span className="text-[10px] font-body text-white/50 uppercase tracking-widest">Subir Imagen Local</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold font-body uppercase tracking-widest text-white/50 block mb-2">Tipo de Vehículo</label>
                    <select className="w-full bg-chassis border border-white/10 p-3 md:p-4 text-white font-body text-sm focus:border-signal outline-none transition-colors appearance-none" value={formData.type} onChange={(e)=>setFormData({...formData, type: e.target.value})}>
                      <option value="Tractocamión (Volvo FH)">Tractocamión (Volvo FH)</option>
                      <option value="Furgón Hermético">Furgón Hermético</option>
                      <option value="Cama Baja">Cama Baja</option>
                      <option value="Cisterna">Cisterna</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold font-body uppercase tracking-widest text-white/50 block mb-2">Placa / Código Interno</label>
                    <input required type="text" className="w-full bg-chassis border border-white/10 p-3 md:p-4 text-white font-body text-sm focus:border-signal outline-none transition-colors uppercase" placeholder="Ej: ABC-123" value={formData.plate} onChange={(e)=>setFormData({...formData, plate: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold font-body uppercase tracking-widest text-white/50 block mb-2">Capacidad de Carga (Toneladas)</label>
                    <input required type="number" min="1" className="w-full bg-chassis border border-white/10 p-3 md:p-4 text-white font-body text-sm focus:border-signal outline-none transition-colors" placeholder="Ej: 30" value={formData.capacity} onChange={(e)=>setFormData({...formData, capacity: e.target.value})} />
                  </div>
                  <button type="submit" className="w-full btn-industrial mt-2 md:mt-4 flex items-center justify-center gap-2">
                    <Plus className="w-4 h-4 md:w-5 md:h-5" /> Registrar Unidad
                  </button>
                </form>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                <AnimatePresence>
                  {fleet.map(vehicle => (
                    <motion.div layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} key={vehicle.id} className="bg-chassis p-4 border-l-2 border-transparent hover:border-signal flex justify-between items-center group transition-colors">
                      <div className="flex flex-col overflow-hidden pr-4">
                        <span className="text-white font-display text-sm font-bold truncate">{vehicle.type}</span>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-signal font-body text-[10px] font-bold tracking-widest uppercase">{vehicle.plate}</span>
                          <span className="text-white/30 text-[10px] font-body tracking-widest uppercase">| {vehicle.capacity} TON</span>
                        </div>
                      </div>
                      <button onClick={() => onDeleteVehicle(vehicle.id)} className="text-white/30 hover:text-red-500 bg-white/5 hover:bg-red-500/10 transition-colors p-2 rounded-sm shrink-0" title="Eliminar de la flota">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </motion.div>
                  ))}
                  {fleet.length === 0 && (
                    <div className="text-center py-10 text-white/40 font-body text-xs border-2 border-dashed border-white/10">
                      La flota está vacía. Registre unidades.
                    </div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// --- MAIN LAYOUT APP ---
export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('inicio');
  const [fleet, setFleet] = useState<Vehicle[]>(defaultFleet);
  const [isCMSOpen, setIsCMSOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Updated to handle image passed from form
  const handleAddVehicle = (v: Omit<Vehicle, 'id' | 'status'>) => {
    const newVehicle: Vehicle = {
      ...v,
      id: Date.now(),
      status: 'Terminal Callao',
      image: v.image 
    };
    setFleet([newVehicle, ...fleet]);
    setIsCMSOpen(false);
    setActiveTab('flota');
  };

  const handleDeleteVehicle = (id: number) => {
    setFleet(fleet.filter(vehicle => vehicle.id !== id));
  };

  const navItems: { id: TabType; label: string }[] = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'flota', label: 'Nuestra Flota' },
    { id: 'rutas', label: 'Rutas Nacionales' },
    { id: 'faq', label: 'Compliance & FAQ' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-light font-body">
      
      {/* HEADER NAVBAR */}
      <header className="fixed top-0 w-full z-50 bg-marine border-b border-white/10 h-[80px] flex items-center shadow-lg">
        <div className="container mx-auto px-6 flex justify-between items-center w-full">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => { setActiveTab('inicio'); setIsMobileMenuOpen(false); }}>
            <div >
              <img src={logoImg} alt="Logo" className="w-20 h-auto" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-white text-lg md:text-xl leading-none uppercase tracking-wider">Transmar</span>
              <span className="text-white/50 text-[9px] md:text-[10px] uppercase font-bold tracking-[0.2em] mt-1">Logistics & Cargo</span>
            </div>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden lg:flex gap-8 items-center h-full">
            {navItems.map(item => (
              <button 
                key={item.id} 
                onClick={() => setActiveTab(item.id)}
                className={`font-body text-[11px] font-bold uppercase tracking-[0.15em] h-full relative px-2 transition-colors ${activeTab === item.id ? 'text-signal' : 'text-white/60 hover:text-white'}`}
              >
                {item.label}
                {activeTab === item.id && (
                  <motion.div layoutId="nav-indicator" className="absolute bottom-0 left-0 right-0 h-[3px] bg-signal" />
                )}
              </button>
            ))}
          </nav>
          
          <button onClick={() => setActiveTab('contacto')} className="btn-industrial hidden lg:block">
            Cotizaciones B2B
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-white/80 hover:text-signal transition-colors p-2" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }} 
              animate={{ height: 'auto', opacity: 1 }} 
              exit={{ height: 0, opacity: 0 }} 
              className="absolute top-[80px] left-0 w-full bg-marine border-b-2 border-white/10 shadow-2xl flex flex-col lg:hidden overflow-hidden z-40"
            >
              <div className="flex flex-col p-4 gap-2">
                {[...navItems, { id: 'contacto', label: 'Cotizaciones B2B' } as const].map(item => (
                  <button 
                    key={item.id} 
                    onClick={() => { setActiveTab(item.id as TabType); setIsMobileMenuOpen(false); }}
                    className={`p-4 text-left font-body uppercase tracking-widest text-xs font-bold rounded transition-colors ${activeTab === item.id ? 'bg-signal text-marine' : 'text-white/70 hover:bg-white/5'}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {activeTab === 'inicio' && <HeroSection key="inicio" setTab={setActiveTab} />}
          {activeTab === 'flota' && <FlotaSection key="flota" fleet={fleet} />}
          {activeTab === 'rutas' && <RutasSection key="rutas" />}
          {activeTab === 'faq' && <FaqSection key="faq" />}
          {activeTab === 'contacto' && <ContactoSection key="contacto" />}
        </AnimatePresence>
      </main>

      {/* CLAD SERVICES CARD (Esquina Inferior Izquierda) */}
      <CladServicesCard />

      {/* CMS FLOATING BUTTON (Esquina Inferior Derecha) */}
      <button
        onClick={() => setIsCMSOpen(true)}
        className="fixed z-50 flex items-center justify-center gap-2 bg-[#1E293B] text-white px-4 py-3 md:px-5 md:py-3 font-display font-bold text-[10px] md:text-xs uppercase tracking-widest border border-white/20 hover:border-signal transition-colors shadow-2xl brutalist-card"
        style={{ bottom: '24px', right: '24px' }}
      >
        <span className="flex items-center gap-2">🛠️ <span className="hidden sm:inline">Panel de Control (Demo)</span><span className="sm:hidden">CMS</span></span>
      </button>

      {/* CMS PANEL COMPONENT */}
      <AdminPanel 
        isOpen={isCMSOpen} 
        onClose={() => setIsCMSOpen(false)} 
        onAddVehicle={handleAddVehicle} 
        fleet={fleet}
        onDeleteVehicle={handleDeleteVehicle}
      />

    </div>
  );
}