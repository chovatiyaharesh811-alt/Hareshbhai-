
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private static ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  static async editImage(base64Image: string, prompt: string): Promise<string | null> {
    try {
      // Remove data:image/png;base64, prefix if present
      const cleanBase64 = base64Image.split(',')[1] || base64Image;
      
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                data: cleanBase64,
                mimeType: 'image/png'
              }
            },
            {
              text: `Modify this vehicle image based on the following instruction: ${prompt}. Return only the edited image.`
            }
          ]
        }
      });

      if (!response.candidates?.[0]?.content?.parts) {
        return null;
      }

      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }

      return null;
    } catch (error) {
      console.error("Error editing image with Gemini:", error);
      throw error;
    }
  }
}
