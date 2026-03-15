"use client";

import { motion } from "framer-motion";
import { TrendingUp, MapPin, Users } from "lucide-react";

const caseStudies = [
  { company: "Teamtailor", title: "From Zero to Market Leader", metric: "3 markets", metricLabel: "Iberia, Italy, LATAM", description: "Lideré la expansión de Teamtailor en 3 mercados simultáneamente sin presencia previa. Construí employer branding, demand generation y lifecycle marketing desde cero.", icon: MapPin },
  { company: "Tiller Systems", title: "Italy Market Entry", metric: "300+", metricLabel: "restaurantes activos", description: "Entré en Italia con cero brand awareness. En 18 meses, construí una pipeline de 300+ restaurantes activos y establecí presencia de marca en el mercado italiano.", icon: TrendingUp },
  { company: "WeRoad", title: "CAC Optimization", metric: "-23%", metricLabel: "reducción de CAC", description: "Optimicé el lifecycle marketing implementando modelos predictivos de churn. Reduje el CAC en un 23% mientras mantenía el crecimiento de revenue.", icon: Users },
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.2 } } };
const itemVariants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } };

export default function CaseStudies() {
  return (
    <section id="cases" className="py-32 bg-[#0A0A0F] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D4A853]/5 rounded-full blur-3xl" />
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
          <motion.div variants={itemVariants} className="text-center mb-16">
            <span className="text-sm font-medium text-[#D4A853] uppercase tracking-widest mb-4 block">Casos de Éxito</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#FAFAF9] tracking-tight mb-4">Impacto <span className="text-gradient-gold">medible</span></h2>
            <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-[#D4A853] to-transparent mx-auto" />
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => {
              const Icon = study.icon;
              return (
                <motion.div key={index} variants={itemVariants} className="group relative p-8 bg-[#12121A] border border-[#27272A] rounded-2xl hover:border-[#D4A853]/30 transition-all duration-300 hover:-translate-y-2">
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4A853] to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl" />
                  <span className="inline-block px-3 py-1 bg-[#D4A853]/10 border border-[#D4A853]/20 rounded-full text-xs text-[#D4A853] font-medium mb-6">{study.company}</span>
                  <div className="w-14 h-14 bg-[#D4A853]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#D4A853]/20 transition-colors">
                    <Icon size={28} className="text-[#D4A853]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#FAFAF9] mb-4">{study.title}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-mono font-bold text-gradient-gold">{study.metric}</span>
                    <p className="text-sm text-[#71717A] mt-1">{study.metricLabel}</p>
                  </div>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">{study.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
