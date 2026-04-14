"use server";

import { buildPrompt } from "@/lib/prompts";

export async function generateCaseStudy(formData: FormData) {
  // Setup rate limiting or other checks here as needed
  // HACKATHON: Mocking rate limit or other protections for now
  
  try {
    const rawInput = formData.get("rawInput") as string;
    const voice = (formData.get("voice") as string) || "agency";
    const basePrompt = formData.get("basePrompt") as string;
    
    if (!rawInput || !basePrompt) {
      return { error: "Missing required fields" };
    }

    const apiKey = process.env.ANYTHING_AI_API_KEY;
    if (!apiKey) {
      return { error: "API Key not configured" };
    }

    const fullPrompt = buildPrompt(basePrompt, voice, rawInput);

    // Call Anything AI API (assuming OpenAI compatible format for the hackathon)
    const res = await fetch("https://api.anything.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "anything-llama-3", // Or whichever model is recommended
        messages: [{ role: "user", content: fullPrompt }],
        temperature: 0.7,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("API Error", errText);
      return { error: "Failed to generate case study. Please try again." };
    }

    const jsonResponse = await res.json();
    const content = jsonResponse.choices?.[0]?.message?.content;
    
    if (!content) {
      return { error: "Empty response from AI" };
    }

    // Attempt to parse JSON
    let parsedData = null;
    try {
      parsedData = JSON.parse(content);
    } catch (e) {
      // Sometimes models wrap json in markdown
      const cleanup = content.replace(/```json/g, "").replace(/```/g, "").trim();
      parsedData = JSON.parse(cleanup);
    }

    return { success: true, data: parsedData };

  } catch (error: unknown) {
    console.error("Server Action Error:", error);
    return { error: error instanceof Error ? error.message : "An unexpected error occurred" };
  }
}
