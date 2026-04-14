import { siteConfigSchema, SiteConfig } from "../config/site.schema";

/**
 * Validates a given JSON object or string against the SiteConfig schema.
 * Throws a detailed error if validation fails.
 */
export function validateConfig(config: unknown): SiteConfig {
  let parsedConfig = config;
  if (typeof config === "string") {
    try {
      parsedConfig = JSON.parse(config);
    } catch (_e) {
      throw new Error("Invalid JSON format");
    }
  }

  const result = siteConfigSchema.safeParse(parsedConfig);
  
  if (!result.success) {
    const errorMessages = result.error.issues.map((err: import("zod").ZodIssue) => `${err.path.join(".")}: ${err.message}`).join(", ");
    throw new Error(`Config validation failed: ${errorMessages}`);
  }

  return result.data;
}

/**
 * Default fallback configuration.
 */
export const defaultConfig: SiteConfig = {
  brand: {
    name: "CaseFlow AI",
    logoUrl: "",
    colors: {
      primary: "#0f172a",
      secondary: "#334155",
      bg: "#ffffff",
      text: "#020617"
    }
  },
  voice: "agency",
  sections: ["Hero", "Metrics", "Testimonial", "Timeline", "CTA"],
  aiPrompt: "Generate a high-converting case study for an agency. Focus on the core problem, the innovative solution provided, and the measurable business impact. Emphasize metrics and ROI."
};
