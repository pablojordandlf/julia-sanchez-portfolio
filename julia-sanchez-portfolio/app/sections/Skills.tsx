"use client";

import { motion } from "framer-motion";

const skillCategories = [
  { title: "Growth & Strategy", skills: ["Demand Generation", "Lifecycle Marketing", "Market Entry", "Positioning", "Unit Economics"] },
  { title: "Channels & Acquisition", skills: ["LinkedIn Ads", "Google Ads", "Content Marketing", "SEO/SEM", "ABM"] },
  { title: "Analytics & Data", skills: ["Mixpanel", "Amplitude", "Looker", "Attribution", "Cohort Analysis"] },
  { title: "Operations & Tools", skills: ["Salesforce", "HubSpot", "Marketo", "Zapier", "Notion"] }
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } } };
const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } };

export default function Skills() {
  return (
    <section id="skills" className="py-32 bg-[#12121A] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
          <motion.div variants={itemVariants} className="mb-16">
            <span className="text-sm font-medium text-[#D4A853] uppercase tracking-widest mb-4 block">Competencias</span>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#FAFAF9] tracking-tight mb-4">Stack <span className="text-gradient-gold">técnico</span></h2>
            <div className="w-24 h-[2px] bg-gradient-to-r from-[#D4A853] to-transparent" />
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((category, index) => (
              <motion.div key={index} variants={itemVariants} className="p-6 bg-[#0A0A0F] border border-[#27272A] rounded-2xl hover:border-[#D4A853]/30 transition-all duration-300">
                <h3 className="text-lg font-semibold text-[#FAFAF9] mb-4 pb-4 border-b border-[#27272A]">{category.title}</h3>
                <ul className="space-y-3">
                  {category.skills.map((skill, i) => (
                    <li key={i} className="flex items-center gap-3 text-[#A1A1AA]">
                      <span className="w-1.5 h-1.5 bg-[#D4A853] rounded-full" />
                      <span className="text-sm">{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
