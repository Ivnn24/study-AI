
import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion, Flashcard } from "./types";

// Always initialize GoogleGenAI with process.env.API_KEY directly as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-3-flash-preview';

export const summarizeText = async (text: string): Promise<string> => {
  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: `Summarize the following study notes. 
    FORMATTING RULES:
    1. DO NOT use markdown bold syntax like '**text**'.
    2. Use clear, uppercase headers for sections.
    3. Use bullet points (-) for lists.
    4. Ensure double spacing between sections for readability.
    5. Provide a high-level overview followed by key takeaways.
    
    NOTES:
    ${text}`,
    config: {
      temperature: 0.7,
    },
  });
  return response.text || "Failed to generate summary.";
};

export const explainSimply = async (text: string): Promise<string> => {
  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: `Explain the following concepts like I'm five years old (ELI5). 
    FORMATTING RULES:
    1. DO NOT use markdown bold syntax like '**text**'.
    2. Use simple, everyday analogies.
    3. Use numbered lists (1, 2, 3) for steps or processes.
    4. Use plain, friendly language.
    
    CONCEPTS:
    ${text}`,
    config: {
      temperature: 0.8,
    },
  });
  return response.text || "Failed to generate explanation.";
};

export const generateQuiz = async (text: string): Promise<QuizQuestion[]> => {
  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: `Based on the following text, generate a comprehensive multiple-choice quiz with 5-10 questions. 
    DO NOT use markdown bold syntax in the strings.
    
    TEXT:
    ${text}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            correctAnswerIndex: { type: Type.INTEGER },
            explanation: { type: Type.STRING }
          },
          required: ["question", "options", "correctAnswerIndex", "explanation"]
        }
      }
    }
  });
  
  try {
    const jsonStr = response.text?.trim() || "[]";
    return JSON.parse(jsonStr);
  } catch (e) {
    console.error("Error parsing quiz JSON:", e);
    return [];
  }
};

export const generateFlashcards = async (text: string): Promise<Flashcard[]> => {
  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: `Create 10 effective study flashcards from the following text. 
    DO NOT use markdown bold syntax in the strings.
    
    TEXT:
    ${text}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            front: { type: Type.STRING },
            back: { type: Type.STRING }
          },
          required: ["front", "back"]
        }
      }
    }
  });

  try {
    const jsonStr = response.text?.trim() || "[]";
    return JSON.parse(jsonStr);
  } catch (e) {
    console.error("Error parsing flashcards JSON:", e);
    return [];
  }
};
