 
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Dodaj poruku prije slanja." },
        { status: 400 }
      );
    }

    const key = process.env.OPENAI_API_KEY;

    if (!key) {
      return NextResponse.json(
        { error: "Nedostaje OPENAI_API_KEY." },
        { status: 503 }
      );
    }

    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: process.env.OPENAI_CHAT_MODEL || "gpt-4.1-mini",
          messages: [
            {
              role: "system",
              content:
                "You are NOVA, a helpful, clear and safe creative assistant. Reply in the language used by the user. Do not assist with harmful or illegal activity or explicit sexual content."
            },
            ...messages.slice(-20)
          ],
          temperature: 0.7
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.error?.message || "AI provider request failed." },
        { status: response.status }
      );
    }

    return NextResponse.json({
      reply: data.choices?.[0]?.message?.content || "Nisam dobio odgovor."
    });
  } catch {
    return NextResponse.json(
      { error: "Greška pri obradi zahtjeva." },
      { status: 500 }
    );
  }
}
