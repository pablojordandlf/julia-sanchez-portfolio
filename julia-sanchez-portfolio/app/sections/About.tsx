"use client";

import { motion } from "framer-motion";
import { Target, Zap, Users, BarChart3 } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const strengths = [
  { icon: Target, title: "0→1 Market Entry", description: "Lanzo mercados desde cero: employer branding, demand gen, y lifecycle marketing en simultáneo." },
  { icon: Zap, title: "Operator, no solo strategist", description: "Hablo CAC, LTV, payback period. Sé ejecutar con herramientas, no solo diseñar estrategias." },
  { icon: Users, title: "Multi-market leadership", description: "Especialista en Iberia e Italia — dos mercados complejos por su fragmentación geográfica y cultural." },
  { icon: BarChart3, title: "Data-driven decisions", description: "Salesforce, HubSpot, Mixpanel, Amplitude. Construyo sistemas de medición, no solo reportes." }
];

const techStack = ["Salesforce", "HubSpot", "Mixpanel", "Amplitude", "Marketo", "Looker", "LinkedIn Campaign Manager", "Google Ads", "Figma", "Notion", "Slack", "Zapier"];

export default function About() {
  return (
    <section id="about" className="py-32 bg-[#0A0A0F] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#D4A853]/5 to-transparent" />
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <motion.div variants={itemVariants} className="lg:sticky lg:top-32 lg:self-start">
            <span className="text-sm font-medium text-[#D4A853] uppercase tracking-widest mb-4 block">Sobre mí</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#FAFAF9] tracking-tight mb-6 leading-tight">
              La operadora detrás de la <span className="text-gradient-gold">estrategia</span>
            </h2>
            <div className="w-24 h-[2px] bg-gradient-to-r from-[#D4A853] to-transparent mb-8" />
            <p className="text-xl text-[#FAFAF9]/90 leading-relaxed mb-6">
              No escribo newsletters bonitas. Construyo <span className="text-[#D4A853] font-semibold">máquinas de crecimiento</span>.
            </p>
            <p className="text-[#A1A1AA] leading-relaxed">
              En 9 años he liderado marketing en startups B2B SaaS en momentos críticos: lanzamientos, expansiones internacionales, y pivots de posicionamiento.
            </p>
          </motion.div>
          <div className="space-y-12">
            <motion.div variants={itemVariants} className="grid sm:grid-cols-2 gap-6">
              {strengths.map((strength, index) => {
                const Icon = strength.icon;
                return (
                  <div key={index} className="group p-6 bg-[#12121A] border border-[#27272A] rounded-2xl hover:border-[#D4A853]/30 transition-all duration-300">
                    <div className="w-10 h-10 bg-[#D4A853]/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#D4A853]/20 transition-colors">
                      <Icon size={20} className="text-[#D4A853]" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#FAFAF9] mb-2">{strength.title}</h3>
                    <p className="text-sm text-[#71717A] leading-relaxed">{strength.description}</p>
                  </div>
                );
              })}
            </motion.div>
            <motion.div variants={itemVariants} className="space-y-4 text-[#A1A1AA] leading-relaxed">
              <p>En <span className="text-[#FAFAF9] font-medium">Teamtailor</span> pasé de "sin presencia en Iberia e Italia" a liderar esos mercados en 18 meses. En <span className="text-[#FAFAF9] font-medium">Tiller</span>, entré en Italia con cero brand awareness y salí con 300+ restaurantes activos.</p>
              <p>En <span className="text-[#FAFAF9] font-medium">WeRoad</span> optimicé el lifecycle marketing para reducir CAC en un 23%. No necesito una agencia para ejecutar — sé cómo hacerlo yo misma y cómo liderar equipos para escalarlo.</p>
            </motion.div>
            <motion.div variants={itemVariants} className="pt-8 border-t border-[#27272A]">
              <h3 className="text-sm font-medium text-[#D4A853] uppercase tracking-wider mb-4">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <span key={tech} className="px-3 py-1.5 bg-[#12121A] border border-[#27272A] rounded-lg text-sm text-[#71717A] hover:border-[#D4A853]/50 hover:text-[#FAFAF9] transition-all duration-200">{tech}</span>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
