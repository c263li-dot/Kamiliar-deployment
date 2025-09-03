import { google } from '@ai-sdk/google';
import { getAITools } from '@/app/actions';
import { streamText } from 'ai';

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: google('gemini-2.0-flash-exp'),
    temperature: 0.3,
    system: ``,
    messages,
    maxSteps: 15,
    tools: await getAITools(),
    onError: (err) => {
      console.error(
        '/api/chat/router.ts: AI Stream Error: ',
        JSON.stringify(err, null, 2)
      );
    },
  });
  return result.toDataStreamResponse();
}
