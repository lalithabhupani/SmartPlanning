
import { GoogleGenAI, Type } from "@google/genai";
import { ProjectInputs, AIAdvice } from "./types";

export const getAIAdvice = async (inputs: ProjectInputs): Promise<AIAdvice> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
  
  const prompt = `Act as an expert construction consultant. Provide a construction plan summary for a project with:
    - Area: ${inputs.area} sq ft
    - Number of Floors: ${inputs.floors}
    - Timeline: ${inputs.timeline} days
    
    Return exactly 3 cost saving tips, 2 warnings about potential risks for this specific scale, and 1 core planning suggestion.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            costSavingTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Exactly 3 tips to save money on this project."
            },
            warnings: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Exactly 2 critical warnings or risks."
            },
            planningSuggestion: {
              type: Type.STRING,
              description: "One primary strategic planning suggestion."
            }
          },
          required: ["costSavingTips", "warnings", "planningSuggestion"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    return JSON.parse(text) as AIAdvice;
  } catch (error) {
    console.error("AI Advice Fetch Error:", error);
    // Fallback if API fails
    return {
      costSavingTips: [
        "Optimize material procurement through local vendors",
        "Use prefabricated structural elements where possible",
        "Implement rigorous waste management on-site"
      ],
      warnings: [
        "Short timelines may lead to increased labor costs and fatigue",
        "Ensure geological soil testing is completed before foundation work"
      ],
      planningSuggestion: "Establish a clear communication protocol between the architect and the site supervisor early on."
    };
  }
};
