"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { TrendingDown, Users, Globe, Clock } from "lucide-react";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

function AnimatedCounter({ value, suffix = "", prefix = "", duration = 2 }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (isInView && !hasAnimated.current) {
      hasAnimated.current = true;
      const startTime = Date.now();
      const endTime = startTime + duration * 1000;
      const animate = () => {
        const now = Date.now();
        const progress = Math.min((now - startTime) / (duration * 1000), 1);
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeOutQuart * value));
        if (now < endTime) { requestAnimationFrame(animate); } else { setCount(value); }
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, value, duration]);

  return <span ref={ref} className="font-mono font-bold text-gradient-gold">{prefix}{count}{suffix}</span>;
}

const metrics = [
  { value: 3, label: "Mercados simultáneos", suffix: "", icon: Globe, description: "Iberia, Italia, LATAM" },
  { value: 6, label: "Team size construido", suffix: "", icon: Users, description: "Desde 0 a 6 personas" },
  { value: 23, label: "Reducción de CAC", suffix: "%", prefix: "-", icon: TrendingDown, description: "Optimización lifecycle" },
  { value: 18, label: "Meses de market entry", suffix: "", icon: Clock, description: "0→1 en nuevos mercados" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Metrics() {
  return (
    <section className="py-24 bg-[#0A0A0F] border-y border-[#27272A]/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial-gold opacity-30" />
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-sm font-medium text-[#D4A853] uppercase tracking-widest mb-3">Impacto Medible</h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#D4A853] to-transparent mx-auto" />
        </motion.div>
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div key={index} variants={itemVariants} className="group p-6 bg-[#12121A]/50 backdrop-blur-sm border border-[#27272A] rounded-2xl hover:border-[#D4A853]/30 transition-all duration-300 hover:-translate-y-1">
                <div className="w-12 h-12 bg-[#D4A853]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#D4A853]/20 transition-colors">
                  <Icon size={24} className="text-[#D4A853]" />
                </div>
                <div className="text-4xl sm:text-5xl font-mono font-bold mb-2">
                  <AnimatedCounter value={metric.value} suffix={metric.suffix} prefix={metric.prefix} />
                </div>
                <div className="text-sm font-medium text-[#FAFAF9] mb-1">{metric.label}</div>
                <div className="text-xs text-[#71717A]">{metric.description}</div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
