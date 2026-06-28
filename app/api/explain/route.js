 import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req) {
  const { error, language } = await req.json();

  if (!error) {
    return Response.json({ error: "No error provided" }, { status: 400 });
  }

  const completion = await groq.chat.completions.create({
    model: "openai/gpt-oss-120b",
    messages: [
      {
        role: "system",
        content: `You are a helpful developer assistant. When given an error message, you:
1. Explain what the error means in simple, plain English (2-3 sentences max)
2. Give the most likely cause
3. Give a concrete code fix or solution

Be concise and beginner-friendly. Format your response exactly like this:
**What it means:** ...
**Likely cause:** ...
**How to fix it:** ...`,
      },
      {
        role: "user",
        content: `Language/Framework: ${language || "Not specified"}\n\nError:\n${error}`,
      },
    ],
  });

  const explanation = completion.choices[0]?.message?.content;
  return Response.json({ explanation });
}
