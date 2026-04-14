export interface CaseStudyData {
  hero: {
    headline: string;
    subheadline: string;
  };
  metrics: {
    label: string;
    value: string;
  }[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
  timeline: {
    phase: string;
    description: string;
  }[];
  cta: {
    headline: string;
    buttonText: string;
  };
}

export interface SectionProps {
  data: CaseStudyData | null;
  config: import("../config/site.schema").SiteConfig;
}
