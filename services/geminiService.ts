
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getWildlifeInsight = async (animalName: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Provide a detailed, professional, and engaging profile for the ${animalName} in Kenya. Include its role in the ecosystem, current conservation status in Kenya, and one amazing fun fact.`,
    config: {
      temperature: 0.7,
      topP: 0.9,
    },
  });
  return response.text;
};

export const chatWithExpert = async (message: string, history: {role: 'user' | 'model', parts: [{text: string}]}[] ) => {
  const ai = getAI();
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: 'You are an expert Kenya Wildlife Service (KWS) ranger and conservationist. You are friendly, knowledgeable about Kenya\'s specific national parks, wildlife (Big Five), and KWS policies. Help visitors plan their trips and answer wildlife questions with authority.',
    },
  });

  // Since chat history needs to be passed to create the chat or handled via sendMessage
  // We'll use a simple sendMessage for this implementation
  const response = await chat.sendMessage({ message });
  return response.text;
};
