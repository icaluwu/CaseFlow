import { z } from "zod";

export const brandSchema = z.object({
  name: z.string().min(1, "Brand name is required"),
  logoUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  colors: z.object({
    primary: z.string().regex(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i, "Must be a valid hex color"),
    secondary: z.string().regex(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i, "Must be a valid hex color"),
    bg: z.string().regex(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i, "Must be a valid hex color"),
    text: z.string().regex(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i, "Must be a valid hex color"),
  }),
});

export const siteConfigSchema = z.object({
  brand: brandSchema,
  voice: z.enum(["agency", "saas", "freelancer", "ecommerce", "consultant"]),
  sections: z.array(z.string()),
  aiPrompt: z.string().min(10, "Base prompt must be at least 10 characters"),
});

export type SiteConfig = z.infer<typeof siteConfigSchema>;
export type BrandConfig = z.infer<typeof brandSchema>;
