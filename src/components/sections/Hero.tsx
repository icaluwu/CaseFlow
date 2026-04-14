"use client";

import { motion } from "framer-motion";
import { SectionProps } from "@/types/case-study";

export function Hero({ data, config }: SectionProps) {
  return (
    <section 
      className="py-20 md:py-32 px-4 relative overflow-hidden"
      style={{ backgroundColor: config.brand.colors.bg, color: config.brand.colors.text }}
    >
      <div className="max-w-4xl mx-auto text-center z-10 relative">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6"
        >
          {data?.hero?.headline || "Your High-Converting Case Study"}
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-lg md:text-xl opacity-80 max-w-2xl mx-auto"
        >
          {data?.hero?.subheadline || "Provide some brief context to start engaging your audience."}
        </motion.p>
      </div>
      
      {/* Decorative gradient overlay */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          background: `radial-gradient(circle at center, ${config.brand.colors.primary} 0%, transparent 70%)`
        }}
      />
    </section>
  );
}
