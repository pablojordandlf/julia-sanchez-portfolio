"use client";

import { motion } from "framer-motion";
import { Linkedin, Mail, Github } from "lucide-react";

const currentYear = new Date().getFullYear();
const socialLinks = [
  { icon: Linkedin, href: "https://linkedin.com/in/juliasanchez", label: "LinkedIn" },
  { icon: Mail, href: "mailto:julia@email.com", label: "Email" },
  { icon: Github, href: "#", label: "GitHub" },
];

export default function Footer() {
  return (
    <footer className="py-12 bg-[#0A0A0F] border-t border-[#27272A]/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-xl font-bold text-[#FAFAF9]">Julia<span className="text-[#D4A853]">.</span></span>
            <p className="text-sm text-[#71717A]">© {currentYear} Julia Sánchez. Todos los derechos reservados.</p>
          </div>
          <div className="flex items-center gap-4">
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <a key={index} href={social.href} target={social.href.startsWith('http') ? '_blank' : undefined} rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="w-10 h-10 bg-[#12121A] border border-[#27272A] rounded-lg flex items-center justify-center text-[#71717A] hover:text-[#D4A853] hover:border-[#D4A853]/30 transition-all duration-300" aria-label={social.label}>
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-sm text-[#71717A] hover:text-[#D4A853] transition-colors">Volver arriba ↑</button>
        </motion.div>
      </div>
    </footer>
  );
}
