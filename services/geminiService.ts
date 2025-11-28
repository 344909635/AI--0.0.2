import { GoogleGenAI, Type, Schema } from "@google/genai";
import { VisionRecord, AIAnalysisResult } from "../types";

// Schema for structured output
const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    status: {
      type: Type.STRING,
      description: "A short status title, e.g., 'Vision Declining' or 'Stable'",
    },
    severity: {
      type: Type.STRING,
      enum: ["Normal", "Warning", "Critical"],
      description: "The severity level of the vision condition.",
    },
    summary: {
      type: Type.STRING,
      description: "A 2-sentence summary of the trend for parents.",
    },
    advice: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of 3 specific, actionable tips for eye health.",
    },
  },
  required: ["status", "severity", "summary", "advice"],
};

export const analyzeVisionData = async (
  records: VisionRecord[]
): Promise<AIAnalysisResult> => {
  const apiKey = process.env.API_KEY;

  // Fallback mock data if no key is present (to prevent app crash in demo)
  if (!apiKey) {
    console.warn("No API_KEY found. Returning mock AI analysis.");
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return {
      status: "视力略有下降",
      severity: "Warning",
      summary: "与上次筛查相比，左眼近视度数略有加深，右眼保持稳定。建议家长关注孩子的用眼习惯。",
      advice: [
        "每天户外活动时间应达到至少2小时。",
        "学习时遵循'20-20-20'法则（每20分钟远眺20英尺外20秒）。",
        "建议近期前往医院安排一次全面的散瞳验光检查。"
      ]
    };
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    You are an expert pediatric ophthalmologist. Analyze the following vision screening history for a student.
    Data: ${JSON.stringify(records)}
    
    Provide a health assessment for the parents in Simplified Chinese (简体中文).
    Note: Diopter (negative values indicate myopia). 
    Logarithmic visual acuity (5.0 is standard).
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.4, // Lower temperature for more consistent medical advice
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as AIAnalysisResult;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    // Fallback error state
    return {
      status: "暂时无法分析",
      severity: "Normal",
      summary: "暂时无法生成AI分析报告，请稍后再试或咨询医生。",
      advice: ["定期检查视力很重要。"]
    };
  }
};