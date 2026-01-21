import { groq } from '@ai-sdk/groq';
import { generateText } from 'ai';

export const maxDuration = 60;

export async function POST(req: Request) {
    try {
        const { subject, date, goal } = await req.json();

        // System prompt to enforce JSON structure
        const systemPrompt = `You are an expert curriculum designer.
        Generate a detailed learning path for the user in STRICT JSON format.
        Do not include any markdown formatting (like \`\`\`json). Return ONLY the raw JSON object.
        
        The JSON structure must match this schema:
        {
            "title": "string (Course Title)",
            "description": "string (Brief overview)",
            "modules": [
                {
                    "title": "string (Module Title)",
                    "topics": ["string", "string", "string"],
                    "estimatedHours": number
                }
            ]
        }`;

        const { text } = await generateText({
            model: groq('llama-3.3-70b-versatile'),
            system: systemPrompt,
            prompt: `Create a learning path for "${subject}".
            Goal: ${goal}.
            Target Date: ${date}.
            
            Break it down into logical modules.`,
        });

        // Clean up markdown code blocks if present (just in case)
        const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();

        let data;
        try {
            data = JSON.parse(cleanJson);
        } catch (e) {
            console.error("JSON Parse Error:", e, cleanJson);
            throw new Error("AI generated invalid JSON. Please try again.");
        }

        return Response.json(data);
    } catch (error) {
        console.error('Generation Error:', error);
        return Response.json({ error: error instanceof Error ? error.message : 'Failed to generate path' }, { status: 500 });
    }
}
