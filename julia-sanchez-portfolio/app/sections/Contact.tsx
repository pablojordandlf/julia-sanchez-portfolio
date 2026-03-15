"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Calendar, ArrowUpRight } from "lucide-react";

const contactMethods = [
  { icon: Mail, title: "Email", value: "julia@email.com", description: "Para propuestas y consultas", link: "mailto:julia@email.com", primary: true },
  { icon: Linkedin, title: "LinkedIn", value: "linkedin.com/in/juliasanchez", description: "Conecta profesionalmente", link: "https://linkedin.com/in/juliasanchez", primary: false },
  { icon: Calendar, title: "Calendly", value: "Agenda una llamada", description: "30 min para conocernos", link: "#", primary: false }
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } } };
const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } };

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-[#0A0A0F] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial-gold opacity-30" />
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="max-w-4xl mx-auto text-center">
          <motion.div variants={itemVariants} className="mb-16">
            <span className="text-sm font-medium text-[#D4A853] uppercase tracking-widest mb-4 block">Contacto</span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#FAFAF9] tracking-tight mb-6">Construyamos algo <span className="text-gradient-gold">juntos</span></h2>
            <p className="text-xl text-[#A1A1AA] max-w-2xl mx-auto">Busco un rol de Marketing Director o CMO en una startup B2B SaaS en fase de expansión internacional.</p>
            <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-[#D4A853] to-transparent mx-auto mt-8" />
          </motion.div>
          <motion.div variants={itemVariants} className="grid sm:grid-cols-3 gap-6">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <a key={index} href={method.link} target={method.link.startsWith('http') ? '_blank' : undefined} rel={method.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={`group p-6 rounded-2xl border transition-all duration-300 text-left ${method.primary ? 'bg-gradient-to-br from-[#D4A853] to-[#B8943F] border-[#D4A853] hover:shadow-[0_0_30px_rgba(212,168,83,0.3)]' : 'bg-[#12121A] border-[#27272A] hover:border-[#D4A853]/30'}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${method.primary ? 'bg-[#0A0A0F]/20' : 'bg-[#D4A853]/10'}`}>
                      <Icon size={24} className={method.primary ? 'text-[#0A0A0F]' : 'text-[#D4A853]'} />
                    </div>
                    <ArrowUpRight size={20} className={`opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${method.primary ? 'text-[#0A0A0F]' : 'text-[#D4A853]'}`} />
                  </div>
                  <h3 className={`text-sm font-medium mb-1 ${method.primary ? 'text-[#0A0A0F]/70' : 'text-[#71717A]'}`}>{method.title}</h3>
                  <p className={`text-lg font-semibold mb-2 ${method.primary ? 'text-[#0A0A0F]' : 'text-[#FAFAF9]'}`}>{method.value}</p>
                  <p className={`text-sm ${method.primary ? 'text-[#0A0A0F]/70' : 'text-[#71717A]'}`}>{method.description}</p>
                </a>
              );
            })}
          </motion.div>
          <motion.div variants={itemVariants} className="mt-16 p-8 bg-[#12121A] border border-[#27272A] rounded-2xl">
            <p className="text-[#A1A1AA] text-lg leading-relaxed">
              <span className="text-[#FAFAF9] font-semibold">Disponibilidad:</span> Inmediata <span className="mx-2 text-[#27272A]">|</span>
              <span className="text-[#FAFAF9] font-semibold">Ubicación:</span> Madrid / Remoto <span className="mx-2 text-[#27272A]">|</span>
              <span className="text-[#FAFAF9] font-semibold">Idiomas:</span> ES / EN / IT
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
