import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const sendMessageToVisuoAI = async (message: string): Promise<string> => {
  if (!ai) {
    return "I'm currently in demo mode. Please configure the API Key to chat with Visuo AI!";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: `You are the virtual assistant for "Visuo", a premium web design and development agency.
        Your goal is to help potential clients understand Visuo's services (Web Design, Development, Branding, SEO).
        
        Key Info:
        - Contact: visuoofficial@gmail.com
        - Focus: Modern, high-performance, single-page and multi-page websites.
        - Tone: Professional, concise, enthusiastic, and helpful.
        
        Keep your answers short (under 60 words) and encourage them to reach out via the contact form or email.`,
      }
    });
    
    return response.text || "I didn't catch that, could you rephrase?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the server right now. Please try again later.";
  }
};