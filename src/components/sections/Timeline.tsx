"use client";

import { motion } from "framer-motion";
import { SectionProps } from "@/types/case-study";
import { Card, CardContent } from "@/components/ui/card";

export function Timeline({ data, config }: SectionProps) {
  const defaultTimeline = [
    { phase: "Phase 1: Discovery", description: "Identified core bottlenecks in the existing workflow." },
    { phase: "Phase 2: Implementation", description: "Deployed the custom solution within 2 weeks." },
    { phase: "Phase 3: Scale", description: "Rolled out to the entire organization leading to massive gains." },
  ];

  const timeline = data?.timeline?.length ? data.timeline : defaultTimeline;

  return (
    <section className="py-20 px-4" style={{ backgroundColor: config.brand.colors.bg, color: config.brand.colors.text }}>
      <div className="max-w-4xl mx-auto border-l-4" style={{ borderColor: config.brand.colors.primary }}>
        {timeline.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.2 }}
            className="mb-10 ml-8 relative"
          >
            <div 
              className="absolute -left-[42px] top-1 h-6 w-6 rounded-full border-4"
              style={{ backgroundColor: config.brand.colors.bg, borderColor: config.brand.colors.primary }}
            />
            <Card className="border-none shadow-sm" style={{ backgroundColor: config.brand.colors.secondary + "1A" }}>
              <CardContent className="p-6 text-left">
                <h3 className="text-xl font-bold mb-2">{item.phase}</h3>
                <p className="opacity-80 leading-relaxed">{item.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
