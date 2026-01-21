
const fs = require('fs');
const path = require('path');

async function run() {
    console.log("Analyzing package exports...");
    try {
        const ai = require('ai');
        console.log("AI Exports:", Object.keys(ai));

        const reactAi = require('@ai-sdk/react');
        console.log("@ai-sdk/react Exports:", Object.keys(reactAi));

    } catch (e) {
        console.error("Error:", e);
    }
}

run();
