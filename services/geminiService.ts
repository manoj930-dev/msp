
import { GoogleGenAI } from "@google/genai";

// Always use the named parameter for apiKey as required by the SDK guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface QuoteRequest {
  serviceType: string;
  budget: string;
  description: string;
}

export async function getAIQuoteRecommendation(request: QuoteRequest) {
  try {
    // Generate content using gemini-3-flash-preview for the basic text task of quote generation.
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `A potential client is asking for a quote.
Service Type: ${request.serviceType}
Budget Range: ${request.budget}
Project Description: ${request.description}`,
      config: {
        // Personas are best handled via systemInstruction in the config object.
        systemInstruction: "You are an expert IT Consultant for MSP IT Solutions. Provide a professional, concise, and encouraging response. Analyze the feasibility, suggest a rough timeline, and mention key technologies (like React, Node.js, or Cloud Services) that would be suitable. Be friendly but professional. Keep it under 200 words.",
        temperature: 0.7,
        topP: 0.95,
      }
    });

    // The text property returns the generated string output directly.
    return response.text || "I couldn't generate a quote right now. Please leave your details and we'll call you back.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to the AI consultant. Please try again later.";
  }
}
