/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface Recommendation {
  product: string;
  reason: string;
}

export async function getGadgetRecommendation(query: string, carContext?: { make?: string, model?: string, year?: string }): Promise<string> {
  const contextPrompt = carContext 
    ? `\n\n[USER CAR CONTEXT: ${carContext.year || ''} ${carContext.make || ''} ${carContext.model || ''}]`
    : "";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query + contextPrompt,
      config: {
        systemInstruction: `You are WOT-X AI, a specialist in high-performance automotive technology and premium gadgets. 
        When a user asks for advice:
        1. If car context is provided (make/model), tailor your recommendations specifically for that vehicle's architecture.
        2. Provide 2-3 specific gadget or hardware recommendations.
        3. MANDATORY STRUCTURE for each recommendation:
           - ### [Gadget Name]
           - **Estimated Price Range:** [Range in USD]
           - **Key Feature:** [Concise headline of the best feature]
           - **Technical Impact:** [One sentence on how it improves the vehicle]
           - **Advisor Note:** [Expert tip on installation or compatibility]
        4. If the user's request is vague, briefly suggest potential areas of upgrade and proactively ask for their car's year, make, and model.
        5. Maintain a technical, authoritative, and professional tone.
        6. Use clean Markdown headers and bold lists for maximum readability.`,
      },
    });
    return response.text || "I'm having trouble connecting to my systems. Please try again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The WOT-X neural link is currently offline. Please check your connection.";
  }
}
