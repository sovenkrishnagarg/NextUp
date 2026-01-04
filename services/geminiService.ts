
import { GoogleGenAI, Type } from "@google/genai";

export async function refineReason(title: string, reason: string): Promise<string> {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Task Title: ${title}\nUser Reason: ${reason}`,
      config: {
        systemInstruction: "You are a focus coach. Your goal is to rewrite the user's task reason to be more intentional, clear, and actionable. If the reason is already clear, return it. If it is vague (e.g., 'because I have to'), make it meaningful relative to the title. Keep it under 20 words. Return only the refined reason text.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            refinedReason: {
              type: Type.STRING,
              description: "The improved, more intentional version of the task reason."
            }
          },
          required: ["refinedReason"]
        }
      },
    });

    const data = JSON.parse(response.text);
    return data.refinedReason || reason;
  } catch (error) {
    console.error("Failed to refine reason:", error);
    return reason;
  }
}
