"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const experiences = [
  { company: "Teamtailor", role: "Marketing Director Iberia & Italy", period: "Jul 2022 – Presente", description: "Built marketing from ground up in 3 markets simultaneously. Promoted to Marketing Director Dec 2024. 0→1 employer branding, demand gen, and lifecycle marketing.", highlights: ["3 markets", "Promoted 2024", "0→1 build", "Salesforce"] },
  { company: "TheFork", role: "Senior Marketing Manager", period: "2021 – 2022", description: "Marketplace B2B2C strategy for restaurant supply acquisition. Multi-country campaign orchestration. Focus: Unit economics and supply-side growth.", highlights: ["B2B2C", "Multi-country", "Unit economics"] },
  { company: "WeRoad", role: "Head of CRM & Lifecycle Marketing", period: "2019 – 2021", description: "Reduced CAC 23% through lifecycle optimization. Built retention mechanics for travel B2C platform. Implemented predictive churn models.", highlights: ["-23% CAC", "Predictive models", "Retention"] },
  { company: "Tiller Systems", role: "Marketing Manager Southern Europe", period: "2017 – 2019", description: "Market entry Italy: 0→300+ restaurant locations. B2B SaaS for restaurant tech (POS, payments, analytics). First marketing hire for Southern Europe expansion.", highlights: ["Italy entry", "300+ locations", "0→1"] },
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } } };
const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } };

export default function Experience() {
  return (
    <section id="experience" className="py-32 bg-[#12121A] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0F] via-transparent to-[#0A0A0F] opacity-50" />
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
          <motion.div variants={itemVariants} className="mb-16">
            <span className="text-sm font-medium text-[#D4A853] uppercase tracking-widest mb-4 block">Trayectoria</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#FAFAF9] tracking-tight mb-4">Experiencia en <span className="text-gradient-gold">B2B SaaS</span></h2>
            <div className="w-24 h-[2px] bg-gradient-to-r from-[#D4A853] to-transparent" />
          </motion.div>
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <motion.div key={index} variants={itemVariants} className="group relative p-8 bg-[#0A0A0F] border border-[#27272A] rounded-2xl hover:border-[#D4A853]/30 transition-all duration-300">
                <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#D4A853] to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-l-2xl" />
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-2xl font-bold text-[#FAFAF9] group-hover:text-gradient-gold transition-all">{exp.company}</h3>
                      <ArrowUpRight size={20} className="text-[#71717A] group-hover:text-[#D4A853] opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <p className="text-[#D4A853] font-medium mb-3">{exp.role}</p>
                    <p className="text-[#71717A] leading-relaxed mb-4 max-w-2xl">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.highlights.map((highlight, i) => (<span key={i} className="px-2.5 py-1 bg-[#12121A] border border-[#27272A] rounded-full text-xs text-[#A1A1AA]">{highlight}</span>))}
                    </div>
                  </div>
                  <div className="lg:text-right">
                    <span className="inline-block px-4 py-2 bg-[#D4A853]/10 border border-[#D4A853]/20 rounded-full text-sm text-[#D4A853] font-mono">{exp.period}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
