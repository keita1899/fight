import { GoogleGenAI } from '@google/genai'

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! })

export async function chat(systemPrompt: string, messages: { role: string; content: string }[]) {
  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: messages.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    })),
    config: {
      systemInstruction: systemPrompt,
    },
  })

  return response.text ?? ''
}

export async function evaluate(conversationLog: string) {
  const systemPrompt = `あなたは会話シミュレーションの評価者です。
ユーザーが厄介な相手にどう対応したかを分析し、以下の観点で評価してください。

1. 冷静さ（相手のペースに巻き込まれなかったか）
2. 切り返し（効果的な返しができたか）
3. 対処法（うまく話を終わらせたり、距離を取れたか）

各項目を10点満点で採点し、総合スコアとアドバイスを返してください。
JSON形式で返してください:
{
  "composure": { "score": 0, "comment": "" },
  "comeback": { "score": 0, "comment": "" },
  "handling": { "score": 0, "comment": "" },
  "totalScore": 0,
  "advice": ""
}`

  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: [
      {
        role: 'user',
        parts: [{ text: conversationLog }],
      },
    ],
    config: {
      systemInstruction: systemPrompt,
      responseMimeType: 'application/json',
    },
  })

  return response.text ?? ''
}
