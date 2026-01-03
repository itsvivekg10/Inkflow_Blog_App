import OpenAI from "openai";

const client = new OpenAI({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
  dangerouslyAllowBrowser: true
});

export const refineContent = async (title, content) => {
  try {
    const completion = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: "You are a professional content writer."
        },
        {
          role: "user",
          content: `
Title: ${title}

Rewrite the content to be clear, concise, and simple.
Do not change the meaning.

Content:
${content}
`
        }
      ]
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error("AI Error:", error);
    throw new Error("AI refinement failed");
  }
};
