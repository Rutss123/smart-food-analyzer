
import { GoogleGenAI, Type } from "@google/genai";
import { FreshnessCategory, HealthCategory, PredictionResult } from "../types";

const API_KEY = process.env.API_KEY || '';

export const analyzeFreshness = async (base64Image: string): Promise<PredictionResult> => {
  if (!API_KEY) {
    throw new Error("API Key is missing. Please ensure your environment is configured correctly.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  // Define the schema for structured response
  const schema = {
    type: Type.OBJECT,
    properties: {
      category: {
        type: Type.STRING,
        description: "Freshness: Must be one of: 'Fresh', 'Semi-Spoiled', 'Spoiled', or 'Invalid Image'.",
      },
      confidence: {
        type: Type.NUMBER,
        description: "Freshness detection confidence (0-100).",
      },
      item: {
        type: Type.STRING,
        description: "The name of the food item detected.",
      },
      safetyTip: {
        type: Type.STRING,
        description: "A specific storage or safety tip.",
      },
      analysisDetails: {
        type: Type.STRING,
        description: "Brief technical explanation of freshness observation.",
      },
      healthScore: {
        type: Type.NUMBER,
        description: "A nutritional health score from 0 to 100 based on standard dietary guidelines.",
      },
      healthCategory: {
        type: Type.STRING,
        description: "Must be one of: 'Healthy', 'Moderate', 'Unhealthy'.",
      },
      healthDetails: {
        type: Type.STRING,
        description: "Brief nutritional analysis of why it received this score.",
      },
      alternatives: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "A list of 2-3 healthier alternatives if the score is low.",
      }
    },
    required: ["category", "confidence", "item", "safetyTip", "analysisDetails", "healthScore", "healthCategory", "healthDetails", "alternatives"],
  };

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: base64Image.split(',')[1],
          },
        },
        {
          text: `Analyze this food image. 
          1. Identify the specific food item.
          2. Freshness: Classify as Fresh, Semi-Spoiled, or Spoiled.
          3. Health: Provide a health score (0-100), a category (Healthy, Moderate, Unhealthy), and nutritional reasoning.
          4. Safety: Provide a specific storage or consumption tip.
          5. Alternatives: If not 'Healthy', suggest 2-3 better alternatives.
          If the image is not food, set category to 'Invalid Image'.`
        },
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: schema,
    },
  });

  const result = JSON.parse(response.text);
  
  return {
    category: result.category as FreshnessCategory,
    confidence: result.confidence,
    item: result.item,
    safetyTip: result.safetyTip,
    analysisDetails: result.analysisDetails,
    healthScore: result.healthScore,
    healthCategory: result.healthCategory as HealthCategory,
    healthDetails: result.healthDetails,
    alternatives: result.alternatives,
  };
};
