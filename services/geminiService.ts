import { GoogleGenAI, Type, Schema, Chat } from "@google/genai";
import { BrandStrategy, ImageSize } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Schema for the Brand Strategy JSON output
const brandSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    brandName: { type: Type.STRING, description: "A creative name for the brand based on the mission." },
    tagline: { type: Type.STRING, description: "A catchy tagline." },
    missionStatement: { type: Type.STRING, description: "A refined version of the user's mission." },
    brandVoice: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING }, 
      description: "List of 3-5 adjectives describing the brand voice." 
    },
    colors: {
      type: Type.ARRAY,
      description: "A 5-color palette.",
      items: {
        type: Type.OBJECT,
        properties: {
          hex: { type: Type.STRING, description: "Hex code (e.g., #FF5733)." },
          name: { type: Type.STRING, description: "Creative name for the color." },
          usage: { type: Type.STRING, description: "When to use this color (Primary, Accent, Background, etc)." }
        }
      }
    },
    typography: {
      type: Type.OBJECT,
      properties: {
        headerFont: { type: Type.STRING, description: "Name of a popular Google Font for headers (e.g., Playfair Display)." },
        bodyFont: { type: Type.STRING, description: "Name of a popular Google Font for body text (e.g., Lato)." },
        reasoning: { type: Type.STRING, description: "Why these fonts work together." }
      }
    },
    logoPrompt: { type: Type.STRING, description: "A highly detailed, artistic prompt to generate a vector-style primary logo icon. Focus on shapes, minimalism, and the brand colors." },
    secondaryMarkPrompt: { type: Type.STRING, description: "A prompt for a secondary mark, badge, or favicon variation." }
  },
  required: ["brandName", "tagline", "colors", "typography", "logoPrompt", "secondaryMarkPrompt"]
};

export const generateBrandStrategy = async (mission: string): Promise<BrandStrategy> => {
  const modelId = "gemini-3-pro-preview";
  
  const prompt = `
    Act as a world-class Brand Identity Designer. 
    Based on the following company mission, create a comprehensive Brand Bible.
    
    Mission: "${mission}"
    
    Ensure the color palette is cohesive and professional.
    Ensure the font pairings are available on Google Fonts and have good contrast.
    Create detailed image generation prompts for the logo that specify style (e.g., "minimalist vector", "gradient abstract").
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: brandSchema,
        thinkingConfig: { thinkingBudget: 1024 } // Use thinking for better creative reasoning
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    return JSON.parse(text) as BrandStrategy;
  } catch (error) {
    console.error("Error generating brand strategy:", error);
    throw error;
  }
};

export const generateBrandImage = async (prompt: string, size: ImageSize): Promise<string> => {
  const modelId = "gemini-3-pro-image-preview";
  
  try {
    // We append specific style instructions to ensure it looks like a logo
    const enhancedPrompt = `${prompt}. High quality, professional vector graphic design, white background, centered.`;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: [{ text: enhancedPrompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
          imageSize: size
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image data returned");
  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
};

let chatSession: Chat | null = null;

export const initChat = (brandContext: BrandStrategy) => {
  const modelId = "gemini-3-pro-preview";
  const systemInstruction = `
    You are the Brand Guardian for "${brandContext.brandName}".
    
    Brand Details:
    - Mission: ${brandContext.missionStatement}
    - Tagline: ${brandContext.tagline}
    - Voice: ${brandContext.brandVoice.join(", ")}
    - Primary Colors: ${brandContext.colors.map(c => c.name).join(", ")}
    
    Your goal is to help the user apply this brand identity to marketing materials, copy, or strategy.
    Answer questions about how to use the logo, what tone of voice to use for emails, etc.
    Keep answers concise, professional, and on-brand.
  `;

  chatSession = ai.chats.create({
    model: modelId,
    config: {
      systemInstruction,
    }
  });
};

export const sendMessageToBot = async (message: string): Promise<string> => {
  if (!chatSession) {
    throw new Error("Chat session not initialized");
  }
  const result = await chatSession.sendMessage({ message });
  return result.text || "I'm not sure how to answer that.";
};
