import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY
});

export async function getStoryEvent() {

  const response =
    await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents:
      "Generate one fantasy event in 30 words."
    });

  return response.text;
}