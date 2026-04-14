"use client";

import { motion } from "framer-motion";
import { SectionProps } from "@/types/case-study";
import { Quote } from "lucide-react";

export function Testimonial({ data, config }: SectionProps) {
  const tData = data?.testimonial || {
    quote: "Working with this team fundamentally changed the trajectory of our business. The results were immediate and massive.",
    author: "Jane Doe",
    role: "CEO, TechFlow",
  };

  return (
    <section className="py-24 px-4 relative" style={{ backgroundColor: config.brand.colors.secondary, color: "#fff" }}>
      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex justify-center"
        >
          <Quote size={48} style={{ color: config.brand.colors.primary }} className="opacity-80" />
        </motion.div>
        
        <motion.p 
          className="text-2xl md:text-4xl font-medium leading-tight mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          &quot;{tData.quote}&quot;
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="font-bold text-lg">{tData.author}</div>
          <div className="opacity-80 mt-1">{tData.role}</div>
        </motion.div>
      </div>
    </section>
  );
}
