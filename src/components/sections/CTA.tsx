"use client";

import { motion } from "framer-motion";
import { SectionProps } from "@/types/case-study";
import { Button } from "@/components/ui/button";

export function CTA({ data, config }: SectionProps) {
  const ctaData = data?.cta || {
    headline: "Ready to achieve similar results?",
    buttonText: "Let's Talk",
  };

  return (
    <section className="py-24 px-4 text-center" style={{ backgroundColor: config.brand.colors.primary, color: "#fff" }}>
      <div className="max-w-2xl mx-auto">
        <motion.h2 
          className="text-3xl md:text-5xl font-bold mb-8"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {ctaData.headline}
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Button 
            size="lg" 
            className="text-lg px-8 py-6 rounded-full font-bold shadow-lg hover:scale-105 transition-transform"
            style={{ backgroundColor: config.brand.colors.bg, color: config.brand.colors.text }}
          >
            {ctaData.buttonText}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
