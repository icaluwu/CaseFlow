"use client";

import { motion } from "framer-motion";
import { SectionProps } from "@/types/case-study";
import { Card, CardContent } from "@/components/ui/card";

export function Metrics({ data, config }: SectionProps) {
  const defaultMetrics = [
    { label: "Increase in ROI", value: "300%" },
    { label: "Hours Saved", value: "120+" },
    { label: "Customer Satisfaction", value: "99%" },
  ];

  const metrics = data?.metrics?.length ? data.metrics : defaultMetrics;

  return (
    <section className="py-16 px-4" style={{ backgroundColor: config.brand.colors.bg, color: config.brand.colors.text }}>
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {metrics.map((metric, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card 
                className="border-none shadow-lg h-full" 
                style={{ backgroundColor: config.brand.colors.secondary, color: "#fff" }} // secondary might be dark, need readable text
              >
                <CardContent className="p-8 text-center flex flex-col justify-center h-full">
                  <div 
                    className="text-4xl md:text-5xl font-black mb-2"
                    style={{ color: config.brand.colors.primary }}
                  >
                    {metric.value}
                  </div>
                  <div className="text-sm uppercase tracking-wider font-semibold opacity-90 text-white">
                    {metric.label}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
