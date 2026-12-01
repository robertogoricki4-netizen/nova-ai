 
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    if (typeof prompt !== "string" || prompt.trim().length < 3) {
      return NextResponse.json(
        { error: "Upiši opis slike." },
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
      "https://api.openai.com/v1/images/generations",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: process.env.OPENAI_IMAGE_MODEL || "gpt-image-1",
          prompt: prompt.trim(),
          size: "1024x1024",
          n: 1
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.error?.message || "Image generation failed." },
        { status: response.status }
      );
    }

    const item = data.data?.[0];

    const image =
      item?.url ||
      (item?.b64_json
        ? `data:image/png;base64,${item.b64_json}`
        : null);

    if (!image) {
      return NextResponse.json(
        { error: "Provider nije vratio sliku." },
        { status: 502 }
      );
    }

    return NextResponse.json({ image });
  } catch {
    return NextResponse.json(
      { error: "Greška pri generiranju slike." },
      { status: 500 }
    );
  }
}
