"use client";

import dynamic from "next/dynamic";
import { SiteConfig } from "@/config/site.schema";
import { CaseStudyData } from "@/types/case-study";

const Hero = dynamic(() => import("./sections/Hero").then(mod => mod.Hero));
const Metrics = dynamic(() => import("./sections/Metrics").then(mod => mod.Metrics));
const Timeline = dynamic(() => import("./sections/Timeline").then(mod => mod.Timeline));
const Testimonial = dynamic(() => import("./sections/Testimonial").then(mod => mod.Testimonial));
const CTA = dynamic(() => import("./sections/CTA").then(mod => mod.CTA));

interface PreviewCanvasProps {
  config: SiteConfig;
  data: CaseStudyData | null;
}

const SECTION_COMPONENTS: Record<string, React.ComponentType<import("../types/case-study").SectionProps>> = {
  Hero,
  Metrics,
  Timeline,
  Testimonial,
  CTA,
};

export function PreviewCanvas({ config, data }: PreviewCanvasProps) {
  return (
    <div className="min-h-screen relative flex flex-col font-sans" style={{ backgroundColor: config.brand.colors.bg }}>
      {config.sections.map((sectionName, idx) => {
        const Component = SECTION_COMPONENTS[sectionName];
        if (!Component) return null;
        
        return <Component key={`${sectionName}-${idx}`} config={config} data={data} />;
      })}
    </div>
  );
}
