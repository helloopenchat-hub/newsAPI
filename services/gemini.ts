import { GoogleGenAI, Type } from "@google/genai";
import { NewsItem, GroundingSource } from "../types";

// Initialize the API client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface NewsResponse {
  items: NewsItem[];
  groundingSources: GroundingSource[];
}

export async function fetchLatestNews(): Promise<NewsResponse> {
  try {
    // Step 1: Search for the news
    // We use gemini-3-flash-preview for text/search tasks
    const searchResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: 'Find the top 10 most critical and trending global news stories right now (today). Cover diverse topics like Politics, Technology, Sports, World Conflicts, and Culture. For each story, I need the headline, a concise summary, the source, and a detailed visual description that could be used to generate a photorealistic image of the event.',
      config: {
        tools: [{ googleSearch: {} }],
      }
    });

    const searchContext = searchResponse.text;
    const groundingChunks = searchResponse.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const groundingSources = groundingChunks
        .filter((chunk: any) => chunk.web)
        .map((chunk: any) => chunk.web as GroundingSource);

    // Step 2: Extract/Format into JSON
    // We pass the context from the search to a structured generation call
    const formattingResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Based on the provided news context, format the top 10 stories into a JSON array in ENGLISH.
      
      CONTEXT:
      ${searchContext}
      
      REQUIREMENTS:
      - The output must be in English.
      - Return exactly 10 items.
      - First item should be the most important ('hero' priority).
      - Next 3 items should be 'featured' priority.
      - Remaining 6 items should be 'standard' priority.
      - 'imageSeed' should be a single English keyword related to the story (for fallback).
      - 'imagePrompt' should be a highly descriptive visual prompt for an image generator (e.g. "A wide shot of the UN assembly hall...", "Close up of a tennis racket on a clay court...").
      - 'readTime' should be estimated (e.g. "4 min").
      - 'category' should be one of: 'Culture', 'Sports', 'Geopolitics', 'Politics', 'Conflict', 'Economy', 'Technology', 'World', 'Health', 'Science'.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.NUMBER },
              title: { type: Type.STRING },
              summary: { type: Type.STRING },
              source: { type: Type.STRING },
              category: { type: Type.STRING },
              priority: { type: Type.STRING },
              imageSeed: { type: Type.STRING },
              imagePrompt: { type: Type.STRING },
              readTime: { type: Type.STRING },
            }
          }
        }
      }
    });

    const items = JSON.parse(formattingResponse.text || "[]");
    return { items, groundingSources };

  } catch (error) {
    console.error("Failed to fetch news:", error);
    // Return empty array to handle gracefully in UI
    return { items: [], groundingSources: [] };
  }
}

export async function generateNewsImage(prompt: string): Promise<string | null> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      },
      // No config needed for basic generation, responseMimeType not supported for image model
    });

    // Iterate through parts to find the inline image data
    if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
            }
        }
    }
    return null;
  } catch (error) {
    console.error("Failed to generate image:", error);
    return null;
  }
}