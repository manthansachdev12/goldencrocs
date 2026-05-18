import axios from "axios";

export async function askGrok(message: string, history: any[]) {

  const API_KEY = import.meta.env.VITE_GROQ_API_KEY;

  const messages = [

    {
      role: "system",
      content: `
You are an AI ecommerce support assistant.

You help customers with:
- order tracking
- product queries
- returns
- cancellations

You may use the store database if information is provided,
but you can also answer using general product knowledge.

Always be helpful, concise, and professional.
`
    },

    ...history.map((m) => ({
      role: m.role,
      content: m.content
    })),

    {
      role: "user",
      content: message
    }

  ];

  try {

    const res = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",
        messages,
        temperature: 0.4
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    return res.data.choices[0].message.content;

  } catch (err: any) {

    console.error("Groq API error:", err.response?.data || err);

    return "Sorry, I couldn't process your request right now.";
  }
}