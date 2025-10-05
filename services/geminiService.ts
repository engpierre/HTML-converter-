
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. OCR functionality will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

// Function to convert data URL to base64 and mimeType
function dataUrlToInlineData(dataUrl: string) {
  const parts = dataUrl.split(',');
  const mimeTypePart = parts[0].match(/:(.*?);/);
  if (!mimeTypePart || mimeTypePart.length < 2) {
    throw new Error("Invalid data URL format");
  }
  const mimeType = mimeTypePart[1];
  const base64Data = parts[1];
  return { mimeType, data: base64Data };
}

export const extractTextFromImage = async (imageDataUrl: string): Promise<string> => {
  if (!API_KEY) {
    return "OCR is disabled. Please set your API_KEY.";
  }
  
  try {
    const { mimeType, data } = dataUrlToInlineData(imageDataUrl);

    const imagePart = {
      inlineData: {
        mimeType,
        data,
      },
    };
    
    const textPart = {
        text: "Perform OCR on this image and extract all text. If no text is found, respond with 'No text detected.'"
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, textPart] },
    });
    
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to extract text from image.");
  }
};
