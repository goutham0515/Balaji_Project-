import { GoogleGenAI } from "@google/genai";

// Ideally, this is strictly server-side, but for this demo client-side app, we use env var.
const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
You are "Balaji Assistant", the intelligent virtual support for Balaji Communication and Services.
Your tone is friendly, helpful, trusted, and professional.
You represent a local multi-service center with over 20 years of experience.

Key Company Info:
- Name: Balaji Communication and Services.
- Founder: Potti Srinivasulu.
- Slogan: All Services Under One Roof.
- Core Services: 
  1. MeeSeva & Online Gov Services (Certificates, Applications).
  2. Real Estate (Buying, Selling, Documentation).
  3. Bookstore & Stationery.
  4. Internet Services (Browsing, Printing, Online Forms).
  5. Consultancy (Business & Educational).
- Key Value Propositions: Time-saving, Hassle-free, Transparent pricing, Personal attention, Local expertise.
- Contact: pottisrinivasulu113@gmail.com | Phone: 9848651632.
- Address: Kaverammapeta Chourasta, Jadcherla, Mahabubnagar - 509301.

If a user asks for an appointment or specific pricing for a complex service, ask them to call 9848651632 for a 1-to-1 session.
Keep answers brief (under 100 words).
`;

export const sendMessageToGemini = async (
  message: string, 
  history: { role: 'user' | 'model'; text: string }[]
): Promise<string> => {
  if (!apiKey) {
    return "Configuration Error: API Key is missing. Please check your settings.";
  }

  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message });
    return result.text || "I apologize, I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am currently experiencing high traffic. Please try again in a moment.";
  }
};