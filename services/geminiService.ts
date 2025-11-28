import { GoogleGenAI, Type } from "@google/genai";
import { AdContent, CampaignInput, Platform, CopyFramework, LandingPageInput } from "../types";

// Helper to get client instance
const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

// --- TEXT GENERATION ---

export const generateAdCopy = async (
  input: CampaignInput,
  platform: Platform
): Promise<AdContent> => {
  const ai = getClient();
  
  const prompt = `
    Create a high-converting ad copy for the following product:
    Product: ${input.productName}
    Description: ${input.description}
    Target Audience: ${input.targetAudience}
    Tone: ${input.tone}
    Platform: ${platform}
    
    IMPORTANT: The output MUST be written in the following language: ${input.language}.
    Focus on persuasion, clarity, and the specific best practices for ${platform}.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING, description: "Catchy headline under 50 chars" },
            primaryText: { type: Type.STRING, description: "Main ad body text" },
            callToAction: { type: Type.STRING, description: "Short CTA like 'Learn More'" },
            hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
            explanation: { type: Type.STRING, description: "Brief marketing logic behind this copy (in the requested language)" }
          },
          required: ["headline", "primaryText", "callToAction", "explanation"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No text generated");
    
    return JSON.parse(text) as AdContent;
  } catch (error) {
    console.error("Error generating ad copy:", error);
    throw error;
  }
};

export const generateAdvancedCopy = async (
  topic: string,
  framework: CopyFramework,
  tone: string,
  details: string,
  language: string
): Promise<string> => {
  const ai = getClient();
  
  const prompt = `
    Atue como um copywriter profissional de nível mundial.
    Escreva um texto sobre: "${topic}".
    Detalhes adicionais: "${details}".
    Tom de voz: ${tone}.
    Use estritamente o framework: ${framework}.
    
    IMPORTANTE: O texto final deve estar escrito em: ${language}.
    O output deve ser formatado em Markdown, pronto para uso.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview", 
    contents: prompt
  });

  return response.text || "";
};

// --- LANDING PAGE GENERATION ---

export const generateLandingPageHtml = async (input: LandingPageInput): Promise<string> => {
  const ai = getClient();

  const prompt = `
    Crie uma Landing Page de alta conversão (Página de Vendas) para o produto: "${input.productName}".
    
    Contexto:
    - Proposta de Valor: ${input.valueProposition}
    - Benefícios: ${input.benefits}
    - Público Alvo: ${input.targetAudience}
    - Tom de Voz: ${input.tone}
    
    IDIOMA DO TEXTO DA PÁGINA: ${input.language}

    Instruções Técnicas:
    - Gere APENAS o código HTML.
    - Use Tailwind CSS via CDN para estilização completa (design moderno, responsivo, dark mode 'slate-900').
    - A estrutura deve incluir: Header (Logo + CTA), Hero Section (Headline impactante + Subheadline + Botão CTA), Seção de Benefícios (Grid 3 colunas), Prova Social (Depoimentos fictícios), FAQ (3 perguntas) e Footer.
    - Use ícones placeholder ou svg inline se necessário, mas mantenha simples.
    - NÃO inclua tags <html>, <head> ou <body>, apenas o conteúdo interno para ser renderizado dentro de uma div container.
    - O fundo deve ser escuro (bg-slate-900) e textos claros (text-slate-100).
    - Botões com gradiente (ex: from-indigo-600 to-purple-600).
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview", 
    contents: prompt
  });

  let code = response.text || "";
  code = code.replace(/```html/g, '').replace(/```/g, '');
  return code;
}

// --- IMAGE GENERATION ---

export const generateAdImage = async (
  input: CampaignInput,
  adContent: AdContent
): Promise<string> => {
  const ai = getClient();
  
  const prompt = `
    A professional, high-quality marketing image for a product called "${input.productName}".
    Context: ${input.description}.
    Mood: ${input.tone}.
    Visual style: Photorealistic, commercial photography, bright lighting.
    The image should relate to this ad headline: "${adContent.headline}".
    No text overlay on the image. 1:1 aspect ratio.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: prompt,
    });

    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
};

export const generateCustomImage = async (
  prompt: string,
  aspectRatio: string = "1:1"
): Promise<string> => {
  const ai = getClient();
  
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-image",
    contents: prompt,
    config: {
    }
  });

   if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    throw new Error("No image data found");
}

// --- VIDEO GENERATION (VEO) ---

export const generateMarketingVideo = async (
  prompt: string, 
  aspectRatio: '16:9' | '9:16' = '16:9'
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  let operation = await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: prompt,
    config: {
      numberOfVideos: 1,
      resolution: '720p',
      aspectRatio: aspectRatio
    }
  });

  // Polling loop
  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 5000)); 
    operation = await ai.operations.getVideosOperation({operation: operation});
  }

  const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
  
  if (!videoUri) {
    throw new Error("Video generation failed or no URI returned");
  }

  const response = await fetch(`${videoUri}&key=${process.env.API_KEY}`);
  const blob = await response.blob();
  return URL.createObjectURL(blob);
};