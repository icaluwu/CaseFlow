export const voiceTemplates: Record<string, string> = {
  agency: "Adopt the voice of a professional design/development agency. We deliver high-end, bespoke solutions for our clients. Be confident, metric-driven, and slightly formal.",
  saas: "Adopt the voice of a modern SaaS product. We are agile, innovative, and user-centric. Use energetic, forward-looking language and focus on scalability and ease of use.",
  freelancer: "Adopt the voice of an expert freelancer. You are personal, dedicated, and highly skilled. Speak directly to the client's needs with warmth and undeniable expertise.",
  ecommerce: "Adopt the voice of a direct-to-consumer ecommerce brand. You are customer-obsessed, highly visual, and focused on conversion rate optimization and average order value.",
  consultant: "Adopt the voice of a strategic consultant. You are analytical, authoritative, and focused on long-term ROI and operational efficiency. Use clear, unembellished language."
};

export function buildPrompt(basePrompt: string, voice: string, rawInput: string): string {
  const voiceInstructions = voiceTemplates[voice] || voiceTemplates["agency"];
  
  return `
You are an expert copywriter tasked with creating a highly converting case study.
${voiceInstructions}

YOUR BASE INSTRUCTIONS:
${basePrompt}

Based on the raw notes below, generate a beautiful, concise case study formatted EXACTLY as a JSON object matching this schema:
{
  "hero": { "headline": "string", "subheadline": "string" },
  "metrics": [ { "label": "string", "value": "string" } ], // Max 3 items
  "testimonial": { "quote": "string", "author": "string", "role": "string" },
  "timeline": [ { "phase": "string", "description": "string" } ], // Max 3 items
  "cta": { "headline": "string", "buttonText": "string" }
}

RAW PROJECT NOTES:
${rawInput}

OUTPUT JSON ONLY. Do not wrap in markdown tags like \`\`\`json. Just raw valid JSON.
  `.trim();
}
