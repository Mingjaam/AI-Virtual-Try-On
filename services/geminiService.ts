
import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generateVirtualTryOn(
  personImageBase64: string,
  personMimeType: string,
  clothingImageBase64: string,
  clothingMimeType: string,
  prompt: string
): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: personImageBase64,
              mimeType: personMimeType,
            },
          },
          {
            inlineData: {
                data: clothingImageBase64,
                mimeType: clothingMimeType,
            }
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
          responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData?.data) {
         const base64ImageBytes: string = part.inlineData.data;
         const mimeType = part.inlineData.mimeType;
         return `data:${mimeType};base64,${base64ImageBytes}`;
      }
    }
    
    // Check if there's a text response that could explain the failure
    let textualResponse = response.text?.trim();
    if(textualResponse) {
        throw new Error(`The model returned a text response instead of an image: "${textualResponse}"`);
    }

    throw new Error("The AI model did not return an image. Please try again with different images or a clearer prompt.");

  } catch (error) {
    console.error("Gemini API call failed:", error);
    if (error instanceof Error) {
        throw new Error(error.message);
    }
    throw new Error("An unexpected error occurred while communicating with the Gemini API.");
  }
}
