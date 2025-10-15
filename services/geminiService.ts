
import { GoogleGenAI, Type } from "@google/genai";
import type { RecognitionItem } from "../types";

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            // result is "data:image/jpeg;base64,..."
            // we need to remove the prefix
            const result = reader.result as string;
            resolve(result.split(',')[1]);
        };
        reader.onerror = (error) => reject(error);
    });
};

export const recognizeCargo = async (imageFile: File): Promise<RecognitionItem[]> => {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY is not configured. Please set the API_KEY environment variable.");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const base64Image = await fileToBase64(imageFile);

    const textPart = {
        text: `
        你是一个先进的货物识别系统，专门识别“三全”品牌的产品。
        请仔细分析提供的图片，识别出图片中所有的三全产品。
        对于每一种识别出的产品，请提供以下信息：
        1.  itemName: 产品的标准名称 (例如: “三全灌汤水饺”)。
        2.  description: 对产品的简短描述 (例如: “猪肉大葱馅，皮薄馅大”)。
        3.  quantity: 图片中该产品的估计数量 (必须是整数)。
        
        如果图片中没有三全产品，请返回一个空数组。
        严格按照下面定义的JSON Schema格式返回结果。
        `
    };

    const imagePart = {
        inlineData: {
            mimeType: imageFile.type,
            data: base64Image,
        },
    };

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [textPart, imagePart] },
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            itemName: {
                                type: Type.STRING,
                                description: '识别出的产品名称，例如：“三全灌汤水饺”',
                            },
                            description: {
                                type: Type.STRING,
                                description: '对产品的简短描述，例如：“猪肉大葱馅”',
                            },
                            quantity: {
                                type: Type.INTEGER,
                                description: '图片中该产品的估计数量',
                            },
                        },
                        required: ['itemName', 'description', 'quantity'],
                    },
                },
            },
        });
        
        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);
        return result as RecognitionItem[];

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("AI识别服务出现问题，请稍后再试。");
    }
};
