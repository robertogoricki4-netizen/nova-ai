
# NOVA AI

NOVA AI is a personal AI workspace built with Next.js and TypeScript.

## Features

- NOVA Chat
- AI image generation
- Motion Studio foundation
- Character workspace
- Gallery foundation
- Settings dashboard
- Server-side API key handling

## Requirements

- Node.js 20+
- OpenAI API key
- GitHub account
- Vercel account (for deployment)

## Installation

1. Clone the repository.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add your API key to `.env.local`.
5. Run `npm run dev`.
6. Open http://localhost:3000.

## Environment variables

OPENAI_API_KEY=your_api_key
OPENAI_CHAT_MODEL=gpt-4.1-mini
OPENAI_IMAGE_MODEL=gpt-image-1

Never commit `.env.local` or expose API keys in client-side code.

## Deployment

Import the repository into Vercel.

Add the environment variables in:
Project Settings → Environment Variables.

Deploy the project.

## Future modules

- User authentication
- Admin dashboard
- Persistent gallery
- Video generation provider
- Character database
- Usage limits and billing
- Rate limiting

## Security

Follow the terms and safety requirements of every connected AI provider.
