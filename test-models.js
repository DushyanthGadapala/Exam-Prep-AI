
const { GoogleGenerativeAI } = require("@google/generative-ai");

// Hack: Read .env.local manually since we are running a standalone script
const fs = require('fs');
const path = require('path');
const dotenvPath = path.resolve(__dirname, '.env.local');

let apiKey = '';
if (fs.existsSync(dotenvPath)) {
    const content = fs.readFileSync(dotenvPath, 'utf8');
    const match = content.match(/GOOGLE_GENERATIVE_AI_API_KEY=(.*)/);
    if (match) {
        apiKey = match[1].trim();
    }
}

if (!apiKey || apiKey === 'YOUR_API_KEY_HERE') {
    console.error("Please add your API key to .env.local first!");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);

async function listModels() {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        // There isn't a direct listModels method in the high-level SDK easily accessible without setup,
        // but we can try to run a simple generation on a few common names to see which works.

        const candidates = [
            "gemini-1.5-flash",
            "gemini-1.5-flash-001",
            "gemini-1.5-pro",
            "gemini-pro",
            "gemini-1.0-pro"
        ];

        console.log("Testing models...");

        for (const modelName of candidates) {
            process.stdout.write(`Testing ${modelName}... `);
            try {
                const m = genAI.getGenerativeModel({ model: modelName });
                const result = await m.generateContent("Hi");
                console.log("✅ WORKS");
            } catch (e) {
                console.log("❌ FAILED: " + e.message.split(' ')[0]); // Log brief error
            }
        }

    } catch (error) {
        console.error("Error:", error);
    }
}

listModels();
