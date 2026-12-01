import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const prompt = typeof body?.prompt === "string" ? body.prompt.trim() : "";

  if (!prompt) {
    return NextResponse.json({ error: "An image prompt is required." }, { status: 400 });
  }

  // TODO: Connect this route to an image-generation provider.
  return NextResponse.json(
    { error: "Image generation is not configured yet." },
    { status: 501 },
  );
}
