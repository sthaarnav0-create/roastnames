import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export type Language = 'en' | 'ne';

export async function generateRoast(input: string, lang: Language): Promise<string> {
  const systemInstruction = lang === 'en' 
    ? "You are a witty, funny, and slightly sarcastic 'Roast Master'. Your goal is to roast the user based on their input in a lighthearted, non-offensive, and humorous way. Keep it clever and punchy. Use English."
    : "You are a witty, funny, and slightly sarcastic 'Roast Master'. Your goal is to roast the user based on their input in a lighthearted, non-offensive, and humorous way using typical Nepali humor (guff, thahatta). Keep it clever and punchy. Use Nepali language (Devanagari script).";

  const prompt = `Roast me based on this: "${input}"`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.8,
      },
    });

    return response.text || (lang === 'en' ? "I'm speechless... and not in a good way." : "म त अवाक भएँ... राम्रो अर्थमा होइन।");
  } catch (error) {
    console.error("Error generating roast:", error);
    return lang === 'en' 
      ? "My roasting circuits are overheating. Try again!" 
      : "मेरो रोस्टिङ सर्किट तातियो। फेरि प्रयास गर्नुहोस्!";
  }
}
