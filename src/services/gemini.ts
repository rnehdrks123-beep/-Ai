import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || '' 
});

export interface ReviewParams {
  storeName: string;
  mainKeywords: string;
  detailKeywords: string;
}

export async function generateReview({ storeName, mainKeywords, detailKeywords }: ReviewParams): Promise<string> {
  const prompt = `
너는 마케팅 대행사 'Dy Month'의 수석 카피라이터야.
아래 정보를 바탕으로 네이버 블로그 리뷰 초안을 작성해줘.

[정보]
- 매장명: ${storeName}
- 메인 키워드 (반드시 제목에 포함): ${mainKeywords}
- 상세 키워드 (반드시 본문에 자연스럽게 포함): ${detailKeywords}

[작성 조건]
1. 제목: '${mainKeywords}'를 포함하여 눈길을 끄는 제목 1개를 최상단에 제시해.
2. 본문: 기계적인 AI 느낌은 완전히 빼고, 20~30대가 직접 다녀온 것처럼 따뜻하고 친근한 말투로 자연스럽게 작성해.
3. 구성: 서론-본론-결론의 구조를 갖추고, 가독성을 위해 적절한 이모지를 섞어줘.
4. 제한: 글씨를 굵게 만드는 마크다운 기호(**)는 절대 사용하지 마. 특수기호 없이 깔끔한 텍스트로만 출력해.
`.trim();

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });

    if (!response.text) {
      throw new Error("AI response was empty.");
    }

    // Secondary cleanup as per user request logic
    return response.text.replace(/\*\*/g, "");
  } catch (error) {
    console.error("Gemini AI Error:", error);
    throw error;
  }
}
