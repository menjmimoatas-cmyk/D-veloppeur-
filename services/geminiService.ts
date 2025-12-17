import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize the API client
// Note: In a real production app, ensure your API keys are secured via a backend proxy if possible,
// or use strict strict referrer restrictions on the key.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-2.5-flash';

export const generateBlogPost = async (topic: string): Promise<string> => {
  try {
    const prompt = `
      اكتب مقالاً تقنياً احترافياً ومفصلاً باللغة العربية حول الموضوع التالي: "${topic}".
      المقال يجب أن يكون موجهاً للمطورين والمبرمجين.
      استخدم تنسيق Markdown.
      قم بتقسيم المقال إلى مقدمة، نقاط رئيسية، وأمثلة كود (إذا لزم الأمر)، وخاتمة.
      النبرة يجب أن تكون تعليمية ومشجعة.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });

    return response.text || "عذراً، لم أتمكن من إنشاء المحتوى. حاول مرة أخرى.";
  } catch (error) {
    console.error("Error generating blog post:", error);
    throw error;
  }
};

export const chatWithAI = async (history: {role: 'user' | 'model', text: string}[], message: string): Promise<string> => {
  try {
    // Construct chat history for the prompt
    // We are simulating a chat session here for simplicity in this demo context
    // Usually we would use ai.chats.create for stateful chats, but for simple request/response with context:
    
    const systemInstruction = `
      أنت مساعد ذكي شخصي في موقع "المبرمج المحترف".
      أنت تتحدث بالنيابة عن المبرمج صاحب الموقع.
      صاحب الموقع مبرمج Full Stack ماهر في: React, Node.js, TypeScript, JavaScript, HTML, CSS, APIs.
      أجب عن أسئلة الزوار بخصوص البرمجة أو بخصوص مهارات صاحب الموقع.
      تحدث باللغة العربية وبلهجة ودودة واحترافية.
      إذا سُئلت عن شيء خارج اختصاص البرمجة، اعتذر بلباقة وعد للموضوع التقني.
    `;

    const chat = ai.chats.create({
      model: MODEL_NAME,
      config: {
        systemInstruction: systemInstruction,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message });
    return result.text || "عذراً، حدث خطأ ما.";

  } catch (error) {
    console.error("Error in AI chat:", error);
    return "عذراً، واجهت مشكلة في الاتصال بالخادم.";
  }
};
