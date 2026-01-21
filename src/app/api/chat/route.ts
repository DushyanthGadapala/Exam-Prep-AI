import { groq } from '@ai-sdk/groq';
import { generateText, convertToModelMessages } from 'ai';

export const maxDuration = 30;

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();

        const { text } = await generateText({
            model: groq('llama-3.3-70b-versatile'),
            // Manual mapping to ensure clean data for the model
            messages: messages.map((m: any) => ({
                role: m.role,
                content: m.content
            })),
        });

        return Response.json({ role: 'assistant', content: text });
    } catch (error) {
        console.error("API Error:", error);
        return Response.json(
            { error: "Failed to generate response", details: error instanceof Error ? error.message : String(error) },
            { status: 500 }
        );
    }
}
