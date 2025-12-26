
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getCreativeInspiration = async (keyword: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are the artistic muse for an artist named KK. 
                 KK specializes in minimalist literature, digital art, and evocative photography. 
                 Based on the keyword: "${keyword}", generate a short, poetic inspiration or a 
                 brief prompt (max 100 words) that KK should explore next.`,
      config: {
        temperature: 0.9,
        topP: 0.95,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The stars are silent today. Perhaps inspiration lies in the quiet details of your surroundings.";
  }
};

export const analyzeArtWork = async (base64Image: string, prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { inlineData: { data: base64Image, mimeType: 'image/jpeg' } },
          { text: `You are an art critic looking at KK's newest work. ${prompt}. Provide a thoughtful, constructive, and slightly poetic critique of the visual elements.` }
        ]
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Vision Error:", error);
    return "A beautiful composition. The light and shadow play hide-and-seek in a way that feels intentional.";
  }
};
