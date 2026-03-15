"use client";

import { motion } from "framer-motion";
import { ArrowDown, Mail, Sparkles } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const metrics = [
  { value: "9+", label: "años de experiencia" },
  { value: "3", label: "mercados simultáneos" },
  { value: "2", label: "startups 0→1" },
];

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[#0A0A0F]">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0F] via-[#0A0A0F] to-[#12121A]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-radial-gold opacity-60" />
      </div>
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(#D4A853 1px, transparent 1px), linear-gradient(90deg, #D4A853 1px, transparent 1px)`,
        backgroundSize: '80px 80px',
      }} />
      <motion.div animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-1/4 right-1/4 w-64 h-64 bg-[#D4A853]/5 rounded-full blur-3xl" />
      <motion.div animate={{ y: [0, 20, 0], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        className="absolute bottom-1/3 left-1/5 w-96 h-96 bg-[#D4A853]/3 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-32">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-4xl">
          <motion.div variants={itemVariants} className="mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4A853]/10 border border-[#D4A853]/30 rounded-full text-sm text-[#D4A853]">
              <Sparkles size={14} />
              <span>Disponible para nuevas oportunidades</span>
            </span>
          </motion.div>
          <motion.h1 variants={itemVariants} className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[#FAFAF9] mb-6" style={{ letterSpacing: "-0.03em" }}>
            Julia <span className="text-gradient-gold">Sánchez</span>
          </motion.h1>
          <motion.div variants={itemVariants} className="w-32 h-[2px] bg-gradient-to-r from-[#D4A853] to-transparent mb-8" />
          <motion.h2 variants={itemVariants} className="text-xl sm:text-2xl md:text-3xl font-medium text-[#A1A1AA] mb-6">
            Directora de Marketing <span className="text-[#FAFAF9]">B2B SaaS</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="text-lg sm:text-xl md:text-2xl text-[#FAFAF9]/90 max-w-2xl mb-10 leading-relaxed">
            Construyo motores de crecimiento desde cero en mercados fragmentados. Especialista en expansión Iberia, Italia y LATAM.
          </motion.p>
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-12">
            {metrics.map((metric, index) => (
              <span key={index} className="group inline-flex items-center gap-3 px-5 py-3 bg-[#12121A] border border-[#27272A] rounded-xl hover:border-[#D4A853]/50 transition-all duration-300">
                <span className="font-mono font-bold text-2xl text-gradient-gold">{metric.value}</span>
                <span className="text-sm text-[#71717A] group-hover:text-[#A1A1AA] transition-colors">{metric.label}</span>
              </span>
            ))}
          </motion.div>
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
            <a href="#experience" className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#D4A853] to-[#B8943F] text-[#0A0A0F] font-semibold rounded-xl hover:shadow-[0_0_30px_rgba(212,168,83,0.3)] transition-all duration-300 hover:-translate-y-0.5">
              Ver trayectoria
              <ArrowDown size={18} className="group-hover:translate-y-0.5 transition-transform" />
            </a>
            <a href="#contact" className="group inline-flex items-center justify-center gap-2 px-8 py-4 border border-[#27272A] text-[#A1A1AA] font-medium rounded-xl hover:border-[#D4A853]/50 hover:text-[#FAFAF9] transition-all duration-300">
              <Mail size={18} />
              Contactar
            </a>
          </motion.div>
        </motion.div>
      </div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.5 }} className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }} className="w-6 h-10 border-2 border-[#D4A853]/40 rounded-full flex justify-center pt-2">
          <motion.div className="w-1.5 h-1.5 bg-[#D4A853] rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
