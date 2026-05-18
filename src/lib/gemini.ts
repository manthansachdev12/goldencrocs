import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export enum Intent {
  PRODUCT_QUERY = "product_query",
  TRACK_ORDER = "track_order",
  RETURN_REQUEST = "return_request",
  CANCEL_ORDER = "cancel_order",
  GENERAL_SUPPORT = "general_support",
  HUMAN_HANDOFF = "human_handoff",
  UNKNOWN = "unknown"
}

export interface IntentResult {
  intent: Intent;
  entities: {
    order_id?: string;
    product_name?: string;
    query?: string;
    reason?: string;
  };
  confidence: number;
  explanation: string;
}

const INTENT_SYSTEM_PROMPT = `
You are an intent detection engine for an e-commerce support chatbot.
Analyze the user's message and categorize it into one of the following intents:
- product_query: Asking about product details, price, or availability.
- track_order: Asking about the status or location of an order.
- return_request: Wanting to return a product or get a refund.
- cancel_order: Wanting to cancel an existing order.
- general_support: General questions about the store, shipping, or other non-specific issues.
- human_handoff: Explicitly asking for a human agent or expressing extreme frustration.

Extract entities like 'order_id' (usually a 5-digit number), 'product_name', or 'reason'.

Return ONLY a JSON object.
`;

export async function detectIntent(message: string, history: any[]): Promise<IntentResult> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        { role: "user", parts: [{ text: `User message: "${message}"\nContext: ${JSON.stringify(history.slice(-3))}` }] }
      ],
      config: {
        systemInstruction: INTENT_SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            intent: { type: Type.STRING, enum: Object.values(Intent) },
            entities: {
              type: Type.OBJECT,
              properties: {
                order_id: { type: Type.STRING },
                product_name: { type: Type.STRING },
                query: { type: Type.STRING },
                reason: { type: Type.STRING }
              }
            },
            confidence: { type: Type.NUMBER },
            explanation: { type: Type.STRING }
          },
          required: ["intent", "confidence"]
        }
      }
    });

    return JSON.parse(response.text || "{}") as IntentResult;
  } catch (error) {
    console.error("Intent detection failed:", error);
    return { intent: Intent.UNKNOWN, entities: {}, confidence: 0, explanation: "Error detecting intent" };
  }
}

export async function generateResponse(
  message: string, 
  intent: IntentResult, 
  data: any, 
  history: any[]
): Promise<string> {
  const systemInstruction = `
    You are a helpful e-commerce support assistant.
    Current Intent: ${intent.intent}
    Retrieved Data: ${JSON.stringify(data)}
    
    Guidelines:
    - Be polite and professional.
    - Use the retrieved data to provide specific answers.
    - If an order ID is missing for tracking/returns, ask for it.
    - If the user is frustrated or asks for a human, confirm that you are escalating to a human agent.
    - Keep responses concise.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: [{ text: h.content }] })),
      { role: "user", parts: [{ text: message }] }
    ],
    config: {
      systemInstruction,
    }
  });

  return response.text || "I'm sorry, I couldn't process that request.";
}
