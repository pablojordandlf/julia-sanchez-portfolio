"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#about", label: "Sobre mí" },
  { href: "#experience", label: "Experiencia" },
  { href: "#cases", label: "Casos" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contacto" },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => { setIsScrolled(window.scrollY > 50); };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0A0A0F]/90 backdrop-blur-xl border-b border-[#27272A]/50' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            <a href="#" className="text-xl font-bold text-[#FAFAF9]">Julia<span className="text-[#D4A853]">.</span></a>
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="text-sm text-[#A1A1AA] hover:text-[#FAFAF9] transition-colors relative group">
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#D4A853] group-hover:w-full transition-all duration-300" />
                </a>
              ))}
              <a href="#contact" className="ml-4 px-5 py-2.5 bg-[#D4A853] text-[#0A0A0F] text-sm font-semibold rounded-lg hover:bg-[#E8C87A] transition-colors">Contactar</a>
            </div>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden w-10 h-10 flex items-center justify-center text-[#FAFAF9]">
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#0A0A0F]/98 backdrop-blur-xl pt-24 md:hidden">
            <div className="flex flex-col items-center gap-6 p-6">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-medium text-[#FAFAF9] hover:text-[#D4A853] transition-colors">{link.label}</a>
              ))}
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="mt-4 px-8 py-3 bg-[#D4A853] text-[#0A0A0F] font-semibold rounded-lg">Contactar</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
