import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from "ai";
import { buildChatSystemPrompt } from "@/lib/lp-knowledge";

export const maxDuration = 30;

export async function POST(req: Request) {
  if (!process.env.AI_GATEWAY_API_KEY) {
    return Response.json(
      {
        error:
          "Chat ainda sem token. Defina AI_GATEWAY_API_KEY no arquivo .env.local (veja .env.example).",
      },
      { status: 503 },
    );
  }

  const { messages }: { messages: UIMessage[] } = await req.json();
  const model = process.env.AI_MODEL ?? "openai/gpt-4.1-mini";

  const result = streamText({
    model,
    instructions: buildChatSystemPrompt(),
    messages: await convertToModelMessages(messages),
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
