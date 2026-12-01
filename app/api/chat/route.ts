import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const message = typeof body?.message === "string" ? body.message.trim() : "";

  if (!message) {
    return NextResponse.json({ error: "A message is required." }, { status: 400 });
  }

  // TODO: Connect this route to your preferred AI provider.
  return NextResponse.json({
    reply: `NOVA received: ${message}`,
    note: "Connect an AI provider in app/api/chat/route.ts to generate real responses.",
  });
}
